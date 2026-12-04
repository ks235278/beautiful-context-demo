// gpt-pipe：先生のパソコンで動かす「GPT → BC」の道。画面は持たない。結果は BC の上で見る。
//
//   node run.mjs                 ずっと動く（パソコンを立ち上げたら自動で起きるよう setup.ps1 が登録する）
//   node run.mjs --once          一本だけ作って終わる（試すとき。当番の AI 編集者が、自分の選び方で組を選ぶ）
//   node run.mjs --once --a 細野晴臣 --b 銀河鉄道の夜 [--editor ai-gen]
//   node run.mjs --picks         5 人の選び方が、いま何を選ぶかを見るだけ（GPT は使わない）
//
// 動き方
//   ・AI 編集者 5 人（editors.json）。決まった時間帯（既定 9〜21 時）に、決まった間隔（既定 3 時間）で、順番に一本ずつ。
//     何と何をつなぐかは、その人の選び方（lib/pickers.mjs。GPT を使わない計算）で決まる。GPT は書くだけ。
//     GPT が「つながりは確かめられない」と言ったら、同じ人が次の組でもう一度だけ試す。一度試した組は二度と選ばない。
//   ・inbox に先生の一覧（.txt。＜…つながり＞ の見出しと項目）を置くと、そちらを先に作る。読んだ一覧は inbox/done へ。
//   ・BC の人の編集者が editor.html から頼んだ初稿（Supabase の connection_requests）は、何より先に、時間帯を問わず書く。
//     BC には出さず、頼んだ人のところへ初稿を返す（config.json の requests.token が要る。setup.ps1 が作る）。
//   ・GPT が書き、機械チェックを通ったものだけを BC に出す（seed.js に足して push）。通らなければ出さずに記録だけ残す。
//   ・一日の本数に上限（既定 10。人の編集者の依頼は数えない）。ChatGPT の利用枠に達したら 1 時間休む。
//   ・記録：state/log/年-月.txt（一行ずつ）と state/jobs/<id>/（GPT の答えそのもの）。
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { runJob, loadEditors } from './lib/pipe.mjs';
import { loginStatus } from './lib/gpt.mjs';
import { parseList } from './lib/list.mjs';
import { loadSite } from './lib/site.mjs';
import { pickPair, ALGORITHMS, analyze } from './lib/pickers.mjs';

const HERE = import.meta.dirname;
const CONFIG = process.env.BC_GPT_CONFIG || path.join(HERE, 'config.json');
const DEFAULTS = {
  siteUrl: 'https://beautifulcontext.com',
  repoUrl: 'https://github.com/ks235278/beautiful-context-demo.git',
  branch: 'main',
  publish: true,
  maxPerDay: 10,
  fixRounds: 1,
  verify: false,
  schedule: { everyHours: 3, fromHour: 9, toHour: 21 },
  codex: { model: 'gpt-6-luna', effort: 'low', webSearch: 'cached', fastMode: false, timeoutMin: 15 },
  /* 人の編集者の依頼。supabaseUrl・anonKey が空なら、BC の写しの docs/js/config.js から読む */
  requests: { enabled: true, token: '', supabaseUrl: '', anonKey: '', everySec: 60 }
};
/* PowerShell 5.1 が書いた config.json は先頭に BOM が付くので、{ より前は捨てて読む */
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[^{[]*/, '')); } catch { return d; } };
const merge = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b || {})) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' ? merge(a[k], v) : v; return o; };
const cfg = merge(DEFAULTS, readJson(CONFIG, {}));
const STATE = path.resolve(HERE, cfg.stateDir || 'state');
const INBOX = path.resolve(HERE, cfg.inboxDir || 'inbox');
const SITE = cfg.siteDir ? path.resolve(cfg.siteDir) : path.join(STATE, 'site');
for (const d of [STATE, path.join(STATE, 'log'), INBOX, path.join(INBOX, 'done')]) fs.mkdirSync(d, { recursive: true });
const HISTORY = path.join(STATE, 'history.json');      // 終わった仕事（新しいものが先）
const QUEUE = path.join(STATE, 'queue.json');          // 一覧から来た、まだの組

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const ONCE = process.argv.includes('--once');

function log(line) {
  const now = new Date();
  const s = `${now.toLocaleString('sv')} ${line}`;
  console.log(s);
  fs.appendFileSync(path.join(STATE, 'log', `${now.toLocaleDateString('sv').slice(0, 7)}.txt`), s + '\n');
}
const today = () => new Date().toLocaleDateString('sv');
const history = () => readJson(HISTORY, []);
const doneToday = () => history().filter((j) => ['published', 'committed'].includes(j.status) && j.finishedAt && new Date(j.finishedAt).toLocaleDateString('sv') === today()).length;
/* 一度試した組（利用枠・ログインで止まったものは除く）と、最近使った作品 */
const SOFT = ['LIMIT', 'LOGIN', 'TIMEOUT'];
const triedPairs = () => history().filter((j) => j.pairKey && !SOFT.includes(j.code)).map((j) => j.pairKey);
const recentWorks = () => history().slice(0, 10).flatMap((j) => [j.aSlug, j.bSlug]).filter(Boolean);

/* 次の当番の AI 編集者：いちばん長く書いていない人（active のものだけ） */
function nextEditor() {
  const eds = loadEditors().filter((e) => e.active !== false);
  if (!eds.length) return '';
  const h = history();
  const last = (id) => { const j = h.find((x) => x.editor === id); return j ? new Date(j.startedAt).getTime() : 0; };
  return eds.sort((x, y) => last(x.id) - last(y.id))[0].id;
}

/* inbox の一覧を、待ちの列に移す */
function takeInbox() {
  const q = readJson(QUEUE, []);
  const files = fs.readdirSync(INBOX).filter((f) => /\.txt$/i.test(f));
  for (const f of files) {
    const full = path.join(INBOX, f);
    const pairs = parseList(fs.readFileSync(full, 'utf8'));
    for (const p of pairs) q.push({ ...p, from: f });
    fs.renameSync(full, path.join(INBOX, 'done', `${today()}-${f}`));
    log(`一覧「${f}」から ${pairs.length} 組を受け取った`);
  }
  if (files.length) fs.writeFileSync(QUEUE, JSON.stringify(q, null, 1));
  return q;
}

/* 一本。req：{ a, b, route, note, editor（id / 'auto' / ''）, from } と、人の編集者の依頼なら { mode: 'draft', … } */
async function one(req, { mode = 'publish' } = {}) {
  const editor = req.editor === undefined || req.editor === 'auto' ? nextEditor() : req.editor;
  const job = { id: randomUUID(), a: req.a || '', b: req.b || '', route: req.route || '', note: req.note || '', noteLabel: req.noteLabel, persona: req.persona,
    editor, editorName: req.editorName, requestId: req.requestId, from: req.from || '自動', startedAt: new Date().toISOString() };
  /* AI 編集者の当番で、組がまだ決まっていない：その人の選び方で選ぶ */
  if (mode === 'publish' && editor && !job.a && !job.b) Object.assign(job, { auto: true, tried: triedPairs(), recent: recentWorks(), seed: `${editor}|${today()}|${history().length}` });
  const who = mode === 'draft' ? `編集者 ${req.editorName || '（運営）'} の依頼` : loadEditors().find((e) => e.id === job.editor)?.name || 'BC 編集部';
  log(`▶ ${who}：${job.a || job.b ? `${job.a || '？'} × ${job.b || '？'}` : '（選び方で選ぶ）'}`);
  const events = [];
  const emit = (step, text) => { events.push({ at: new Date().toISOString(), step, text }); if (['done', 'error', 'apply', 'gpt', 'pick'].includes(step) || /^×/.test(text)) log(`  ${text}`); };
  let r;
  try {
    r = await runJob(job, { cfg, stateDir: STATE, emit, mode });
  } catch (e) {
    r = { status: 'failed', error: e.message, code: e.code };
    log(`  × 止まった：${e.message}`);
  }
  const { tried, recent, persona, ...keep } = job;   // 記録には要らないもの（長い）
  const { draft, ...rest } = r;
  const done = { ...keep, ...rest, finishedAt: new Date().toISOString() };
  fs.mkdirSync(path.join(STATE, 'jobs', job.id), { recursive: true });
  fs.writeFileSync(path.join(STATE, 'jobs', job.id, 'events.json'), JSON.stringify(events, null, 1));
  fs.writeFileSync(HISTORY, JSON.stringify([done, ...history()].slice(0, 1000), null, 1));
  return { ...done, draft };
}

/* ---------- 人の編集者の依頼（Supabase の pipe_claim / pipe_finish。合言葉は config.json の requests.token） ---------- */
function supabaseOf() {
  const R = cfg.requests || {};
  if (R.supabaseUrl && R.anonKey) return { url: R.supabaseUrl.replace(/\/$/, ''), key: R.anonKey };
  try {
    const src = fs.readFileSync(path.join(SITE, 'docs', 'js', 'config.js'), 'utf8');
    const url = src.match(/supabaseUrl:\s*'([^']+)'/)?.[1], key = src.match(/supabaseAnonKey:\s*'([^']+)'/)?.[1];
    if (url && key) return { url: url.replace(/\/$/, ''), key };
  } catch {}
  return null;
}
async function rpc(name, body) {
  const sb = supabaseOf();
  if (!sb) throw new Error('Supabase の URL と鍵が分かりません（BC の写しがまだ無い）');
  const r = await fetch(`${sb.url}/rest/v1/rpc/${name}`, {
    method: 'POST', headers: { apikey: sb.key, 'content-type': 'application/json' }, body: JSON.stringify(body), signal: AbortSignal.timeout(30000)
  });
  const text = await r.text();
  if (!r.ok) { const e = new Error(`${name}：${r.status} ${text.slice(0, 300)}`); e.status = r.status; throw e; }
  return text ? JSON.parse(text) : null;
}
const finish = (id, status, result, message) => rpc('pipe_finish', { p_token: cfg.requests.token, p_id: id, p_status: status, p_result: result ?? null, p_message: String(message || '').slice(0, 4000) });
/* エラーは同じものを一度だけ書く。つながったとき（動き始めて最初と、エラーのあと）も一行書く。
   書かないと、直ったあとも古いエラーの行が記録の最後に残り、まだ壊れていると読まれてしまう */
let lastRpcError = '', rpcOk = false;
async function serveRequest() {
  const R = cfg.requests || {};
  if (!R.enabled || !R.token) return false;
  let req;
  try {
    req = await rpc('pipe_claim', { p_token: R.token });
    if (lastRpcError) log('編集者の依頼：また BC につながった（上のエラーは直った）');
    else if (!rpcOk) log('編集者の依頼：BC につながった（合言葉が通った）');
    lastRpcError = ''; rpcOk = true;
  }
  catch (e) { if (e.message !== lastRpcError) log(`編集者の依頼を見られません：${e.message}`); lastRpcError = e.message; return false; }
  if (!req) return false;
  const lg = loginStatus(cfg);
  if (!lg.ok) {
    await finish(req.id, 'queued', null, 'GPT（先生のパソコン）がいま使えません。あとで書きます').catch(() => {});
    log(`ChatGPT にログインしていません（${lg.text}）。編集者の依頼は待ちに戻した`); restUntil = Date.now() + 30 * 60000;
    return true;
  }
  const r = await one({ a: req.a, b: req.b, note: req.note, noteLabel: '依頼した編集者のメモ', editor: '', editorName: req.editorName, requestId: req.id,
    persona: req.editorName ? `BC の編集者「${req.editorName}」に頼まれた初稿として書く（その人が確かめ、手を入れてから公開する）。` : 'BC の運営に頼まれた初稿として書く（人が確かめてから公開する）。',
    from: `編集者の依頼 ${req.id}` }, { mode: 'draft' });
  try {
    if (r.status === 'drafted') await finish(req.id, 'done', r.draft, '');
    else if (r.status === 'no-connection') await finish(req.id, 'no_connection', null, r.reason || '');
    else if (r.status === 'held') await finish(req.id, 'held', null, (r.errors || []).join('\n'));
    else if (SOFT.includes(r.code)) {
      await finish(req.id, 'queued', null, r.code === 'LIMIT' ? 'ChatGPT の利用枠に達しました。あとで書きます' : 'GPT がいま使えません。あとで書きます');
      restUntil = Date.now() + (r.code === 'LIMIT' ? 60 : 30) * 60000;
    } else await finish(req.id, 'failed', null, r.error || '書けませんでした');
    log(`  依頼 ${req.id}：${r.status}${r.code ? `（${r.code}）` : ''} を返した`);
  } catch (e) { log(`  × 依頼 ${req.id} の結果を返せませんでした：${e.message}（60 分たつと待ちに戻る）`); }
  return true;
}

/* ---------- 5 人の選び方を見るだけ ---------- */
if (process.argv.includes('--picks')) {
  const site = loadSite(fs.existsSync(path.join(SITE, 'docs')) ? SITE : path.resolve(HERE, '..', '..'));
  const g = analyze(site);
  const tried = new Set(triedPairs()), recent = new Set(recentWorks());
  for (const ed of loadEditors()) {
    const p = pickPair({ site, g, algorithm: ed.algorithm, tried, recent, seed: `${ed.id}|${today()}|${history().length}` });
    console.log(`${ed.name}（${ALGORITHMS[ed.algorithm] || ed.algorithm}）：${p ? `${p.a.title} × ${p.b.title}\n    ${p.why}` : '選べる組がない'}`);
  }
  process.exit(0);
}

/* ---------- 一本だけ ---------- */
let busy = false, restUntil = 0;
if (ONCE) {
  const lg = loginStatus(cfg);
  log(`ChatGPT：${lg.text}`);
  if (!lg.ok) process.exit(2);
  const r = await one({ a: arg('a'), b: arg('b'), route: arg('route'), editor: arg('editor') ?? 'auto', from: '手で' });
  log(`結果：${r.status}${r.url ? ' ' + r.url : ''}${r.error ? ' ' + r.error : ''}${r.reason ? ' ' + r.reason : ''}`);
  process.exit(r.status === 'published' || r.status === 'committed' ? 0 : 1);
}

/* ---------- ずっと ---------- */
async function tick() {
  if (busy || Date.now() < restUntil) return;
  busy = true;
  try {
    /* 人の編集者の依頼が先。時間帯・一日の本数は問わない（数は DB が一人 24 時間 10 本までに抑える） */
    if (await serveRequest()) return;
    const s = cfg.schedule;
    const h = new Date().getHours();
    if (h < s.fromHour || h >= s.toHour) return;
    if (doneToday() >= cfg.maxPerDay) return;
    const q = takeInbox();
    const last = history().find((j) => !j.requestId);
    const fromList = q.length > 0;
    if (!fromList && last && Date.now() - new Date(last.startedAt).getTime() < s.everyHours * 3600000) return;
    const lg = loginStatus(cfg);
    if (!lg.ok) { log(`ChatGPT にログインしていません（${lg.text}）。30分後にまた見る`); restUntil = Date.now() + 30 * 60000; return; }
    if (fromList) {
      const r = await one({ ...q[0], editor: q[0].editor ?? 'auto' });
      if (SOFT.includes(r.code)) { restUntil = Date.now() + (r.code === 'LIMIT' ? 60 : 30) * 60000; if (r.code === 'LIMIT') log('ChatGPT の利用枠に達した。1時間休む'); return; }
      fs.writeFileSync(QUEUE, JSON.stringify(readJson(QUEUE, []).slice(1), null, 1));
      return;
    }
    /* AI 編集者の当番。つながりが確かめられなければ、同じ人が次の組でもう一度だけ */
    const editor = nextEditor();
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await one({ editor, from: '自動' });
      if (SOFT.includes(r.code)) { restUntil = Date.now() + (r.code === 'LIMIT' ? 60 : 30) * 60000; if (r.code === 'LIMIT') log('ChatGPT の利用枠に達した。1時間休む'); return; }
      if (r.status !== 'no-connection') return;
    }
  } finally { busy = false; }
}
log(`gpt-pipe を始めた（${cfg.schedule.fromHour}〜${cfg.schedule.toHour}時、${cfg.schedule.everyHours}時間ごと、一日 ${cfg.maxPerDay} 本まで、公開 ${cfg.publish && !cfg.dryRun ? 'する' : 'しない'}、モデル ${cfg.codex.model}、編集者の依頼 ${cfg.requests?.enabled && cfg.requests?.token ? '受ける' : '受けない'}）`);
await tick();
setInterval(tick, Math.max(30, Number(cfg.requests?.everySec) || 60) * 1000);
