// GPT を呼ぶ。先生の ChatGPT アカウントでログインした Codex CLI（codex exec）を、画面なしで走らせる。
// ChatGPT の Web 画面を機械で操作するのは OpenAI の利用規約で禁じられているので、使わない。
// Codex は ChatGPT の契約の中で使える公式の入口で、トークンごとの料金はかからない（契約の利用枠から引かれる）。
// 枠を長くもたせるため、既定は一番小さいモデル（gpt-6-luna）・考える量 low・高速モード（枠を多く使う）なし。
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export class GptError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}

/* codex をどう起動するか（npm で入れたなら node で bin/codex.js を、ほかは codex.exe を） */
export function resolveCodex(cfg) {
  const want = cfg.codex?.command;
  if (want) return want.endsWith('.js') ? { cmd: process.execPath, pre: [want] } : { cmd: want, pre: [] };
  const npm = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['root', '-g'], { encoding: 'utf8', shell: process.platform === 'win32' });
  const js = npm.stdout && path.join(npm.stdout.trim(), '@openai', 'codex', 'bin', 'codex.js');
  if (js && fs.existsSync(js)) return { cmd: process.execPath, pre: [js] };
  const where = spawnSync(process.platform === 'win32' ? 'where' : 'which', ['codex'], { encoding: 'utf8' });
  const exe = (where.stdout || '').split(/\r?\n/).find((l) => /codex(\.exe)?$/i.test(l.trim()));
  if (exe) return { cmd: exe.trim(), pre: [] };
  return null;
}

/* ChatGPT にログインしているか */
export function loginStatus(cfg) {
  if (cfg.codex?.mock) return { ok: true, text: '（試験用の偽 GPT）' };
  const c = resolveCodex(cfg);
  if (!c) return { ok: false, text: 'Codex CLI が見つかりません（npm install -g @openai/codex）' };
  const r = spawnSync(c.cmd, [...c.pre, 'login', 'status'], { encoding: 'utf8', timeout: 60000 });
  const text = `${r.stdout || ''}${r.stderr || ''}`.split(/\r?\n/).filter((l) => l && !/^WARNING/.test(l)).join(' ').trim();
  return { ok: r.status === 0, text: text || (r.status === 0 ? 'ログイン済み' : 'ログインしていません') };
}

export const killTree = (child) => {
  if (!child.pid) return;
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F']);
  else child.kill('SIGKILL');
};

/* JSONL の出来事を、先生が読める一行に */
function describe(ev) {
  const it = ev.item || {};
  if (ev.type === 'item.started' && it.type === 'web_search') {
    const q = it.query || it.action?.query || it.action?.url || '';
    return q ? { step: 'search', text: `検索：${q}` } : { step: 'search', text: '検索中…' };
  }
  if (ev.type === 'item.completed' && it.type === 'web_search') {
    const q = it.query || it.action?.query || it.action?.url;
    return q && !ev._seenStart ? { step: 'search', text: `検索：${q}` } : null;
  }
  if (ev.type === 'item.completed' && it.type === 'reasoning') {
    const t = String(it.text || it.summary || '').replace(/\*\*/g, '').split(/\n+/).map((s) => s.trim()).filter(Boolean);
    return t.length ? { step: 'think', text: `考え：${t.slice(0, 2).join(' ').slice(0, 160)}` } : null;
  }
  if (ev.type === 'item.started' && it.type === 'command_execution') return { step: 'tool', text: `作業：${String(it.command || '').slice(0, 120)}` };
  if (ev.type === 'item.completed' && it.type === 'agent_message') return { step: 'write', text: '書き上げた' };
  if (ev.type === 'turn.completed' && ev.usage) {
    const u = ev.usage;
    return { step: 'usage', text: `使った量：入力 ${u.input_tokens ?? '?'}（うち再利用 ${u.cached_input_tokens ?? 0}）／出力 ${u.output_tokens ?? '?'}`, usage: u };
  }
  if (ev.type === 'error' && ev.message && !/^Reconnecting/.test(ev.message)) return { step: 'error', text: `GPT のエラー：${ev.message}` };
  if (ev.type === 'turn.failed') return { step: 'error', text: `GPT のエラー：${ev.error?.message || '不明'}` };
  return null;
}

/* ChatGPT と Claude の、断りの文を見分ける */
export const classify = (msg) => {
  if (/usage limit|rate.?limit|too many requests|\b429\b|quota|limit reached|(?:hit|reached) your [\w\s-]*limit|(?:session|weekly|monthly|spend) limit|out of (?:extra )?usage|上限/i.test(msg)) return 'LIMIT';
  if (/401|unauthori[sz]ed|authenticat|not logged in|log ?in|sign ?in|token.*expired|session expired/i.test(msg)) return 'LOGIN';
  return 'FAIL';
};

export function parseAnswer(text) {
  const t = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  try { return JSON.parse(t); } catch {}
  const i = t.indexOf('{'), j = t.lastIndexOf('}');
  if (i >= 0 && j > i) try { return JSON.parse(t.slice(i, j + 1)); } catch {}
  throw new GptError('FAIL', '答えを JSON として読めませんでした');
}

/* 一回呼ぶ。onEvent(step, text) で途中経過を流す。答え（オブジェクト）と使った量を返す */
export async function runGpt({ cfg, prompt, schemaPath, onEvent = () => {}, signal }) {
  if (cfg.codex?.mock) return runMock({ k: cfg.codex, onEvent, prompt });
  const c = resolveCodex(cfg);
  if (!c) throw new GptError('SETUP', 'Codex CLI が見つかりません（npm install -g @openai/codex）');
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'bc-gpt-'));
  const out = path.join(work, 'answer.json');
  const k = cfg.codex || {};
  const args = [...c.pre, 'exec',
    '-m', k.model || 'gpt-6-luna',
    '-c', `model_reasoning_effort=${k.effort || 'low'}`,
    '-c', `web_search=${k.webSearch || 'cached'}`,
    ...(k.fastMode ? [] : ['--disable', 'fast_mode', '--disable', 'ultrafast_mode']),
    '--sandbox', 'read-only', '--skip-git-repo-check', '--ephemeral', '--json',
    '--output-schema', schemaPath, '-o', out, '-C', work, '-'];
  const timeoutMs = (k.timeoutMin || 15) * 60000;
  return await new Promise((resolve, reject) => {
    const child = spawn(c.cmd, args, { cwd: work, windowsHide: true });
    let buf = '', errText = '', lastErr = '', usage = null, done = false;
    const started = new Set();
    const finish = (fn) => { if (done) return; done = true; clearTimeout(timer); fn(); setTimeout(() => fs.rmSync(work, { recursive: true, force: true }), 2000); };
    const timer = setTimeout(() => { killTree(child); finish(() => reject(new GptError('TIMEOUT', `GPT が ${k.timeoutMin || 15} 分で終わりませんでした`))); }, timeoutMs);
    signal?.addEventListener('abort', () => { killTree(child); finish(() => reject(new GptError('CANCEL', '止めました'))); });
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (d) => {
      buf += d;
      let n;
      while ((n = buf.indexOf('\n')) >= 0) {
        const line = buf.slice(0, n).trim();
        buf = buf.slice(n + 1);
        if (!line.startsWith('{')) continue;
        let ev; try { ev = JSON.parse(line); } catch { continue; }
        if (ev.item?.id) { if (ev.type === 'item.started') started.add(ev.item.id); else ev._seenStart = started.has(ev.item.id); }
        if (ev.type === 'error' || ev.type === 'turn.failed') lastErr = ev.message || ev.error?.message || lastErr;
        const d2 = describe(ev);
        if (d2) { if (d2.usage) usage = d2.usage; onEvent(d2.step, d2.text); }
      }
    });
    child.stderr.setEncoding('utf8');
    child.stderr.on('data', (d) => { errText = (errText + d).slice(-4000); });
    child.stdin.end(prompt, 'utf8');
    child.on('error', (e) => finish(() => reject(new GptError('SETUP', `Codex を起動できません：${e.message}`))));
    child.on('close', (code) => finish(() => {
      if (code === 0 && fs.existsSync(out)) {
        try { resolve({ answer: parseAnswer(fs.readFileSync(out, 'utf8')), usage }); } catch (e) { reject(e); }
        return;
      }
      const msg = lastErr || errText.split(/\r?\n/).filter((l) => l && !/^WARNING/.test(l)).slice(-3).join(' ') || `終了コード ${code}`;
      reject(new GptError(classify(msg), msg));
    }));
  });
}

/* 試験用：本物を呼ばず、決まった答えを返す（config の codex.mock・claude.mock にファイルを指定。.mjs なら、頼んだ文を渡して答えを作らせる） */
export async function runMock({ k, onEvent, prompt }) {
  if (k.mockSavePrompt) fs.appendFileSync(k.mockSavePrompt, `\n===== prompt =====\n${prompt}`);   // 試験：GPT に渡した文を見る
  const files = [].concat(k.mock);
  k._mockIndex = (k._mockIndex || 0);
  const f = files[Math.min(k._mockIndex++, files.length - 1)];
  for (const [s, t] of [['search', '検索：（試験）'], ['think', '考え：（試験）'], ['write', '書き上げた']]) { onEvent(s, t); await new Promise((r) => setTimeout(r, 150)); }
  if (/\.mjs$/.test(f)) return { answer: (await import(pathToFileURL(f).href)).default(prompt), usage: null };
  return { answer: JSON.parse(fs.readFileSync(f, 'utf8')), usage: null };
}
