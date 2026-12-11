// gpt-pipe：先生のパソコンで動かす「GPT → BC」の道。画面は持たない。結果は BC の上で見る。
//
//   node run.mjs                 ずっと動く（パソコンを立ち上げたら自動で起きるよう setup.ps1 が登録する）
//   node run.mjs --once          一本だけ作って終わる（試すとき。当番の AI 編集者が、自分の選び方で組を選ぶ）
//   node run.mjs --once --a 細野晴臣 --b 銀河鉄道の夜 [--editor ai-gen]
//   node run.mjs --picks         いまの AI 編集者が、次に何を選ぶかを見るだけ（GPT は使わない。--editor ai-gen で一人だけ）
//   node run.mjs --check         動かせる形かを確かめるだけ（新しい版に切り替える前に、自分で走らせる）
//
// 動き方
//   ・AI 編集者は 10 人から（editors.json）。一週間ごとに、控えから一人ずつ自動で加わる（lib/roster.mjs）。
//   ・決まった時間帯（既定 6〜24 時）に、一時間に一本、いちばん長く書いていない人の番。
//   ・書くのは先生の ChatGPT。利用枠に達したら、その場で Claude（このパソコンの持ち主の契約。claude.ps1 でログイン）が代わりに書き、
//     ChatGPT は一時間ごとに試し直す（lib/writers.mjs）。Claude も使えないときは休み、そのあと一日は間隔を倍にする。
//   ・何と何をつなぐかは、AI 編集者それぞれの選び方（lib/pickers.mjs・lib/scout.mjs。AI を使わない計算）で決まる。AI は書くだけ。
//     「つながりは確かめられない」という答えなら、同じ人が次の組でもう一度だけ試す。一度試した組は二度と選ばない。
//   ・inbox に先生の一覧（.txt。＜…つながり＞ の見出しと項目）を置くと、そちらを先に作る。読んだ一覧は inbox/done へ。
//   ・BC の人の編集者が editor.html から頼んだ初稿（Supabase の connection_requests）は、何より先に、時間帯を問わず書く。
//     BC には出さず、頼んだ人のところへ初稿を返す（config.json の requests.token が要る。setup.ps1 が作る）。
//   ・AI が書き、機械チェックを通ったものだけを BC に出す（seed.js に足して push）。通らなければ出さずに記録だけ残す。
//   ・一日の本数に上限（既定 20。人の編集者の依頼は数えない）。
//   ・このプログラム自身も、BC のリポジトリの tools が変われば自分で新しくなる（lib/guard.mjs）。動かしているのは見張り役で、
//     中身が落ちても、新しくなっても、見張り役がもう一度起こす。二つ動き出しても、書くのは一つだけ（札：state/lock.json）。
//   ・一分ごとに、いまの様子を BC（Supabase の pipe_status）に知らせ、運営からの指示を受け取る（lib/control.mjs。manage.html の
//     「AI の書き手」から：この組を書く・止める・本数・休み・新しい版）。合言葉は人の編集者の依頼と同じもの。
//   ・記録：state/log/年-月.txt（一行ずつ）と state/jobs/<id>/（GPT の答えそのもの）。
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import { runJob, loadEditors, choosePair } from './lib/pipe.mjs';
import { openWriters, LABEL } from './lib/writers.mjs';
import { parseList } from './lib/list.mjs';
import { loadSite } from './lib/site.mjs';
import { pickPair, ALGORITHMS, analyze, PICKERS } from './lib/pickers.mjs';
import { roster, rosterErrors } from './lib/roster.mjs';
import { lock, selfUpdate } from './lib/guard.mjs';
import { openControl, scrub } from './lib/control.mjs';

const HERE = import.meta.dirname;
const APP = path.resolve(HERE, '..', '..');            // このプログラムが入っている、BC のリポジトリの写し
const CONFIG = process.env.BC_GPT_CONFIG || path.join(HERE, 'config.json');
const DEFAULTS = {
  siteUrl: 'https://beautifulcontext.com',
  repoUrl: 'https://github.com/ks235278/beautiful-context-demo.git',
  branch: 'main',
  publish: true,
  maxPerDay: 20,
  fixRounds: 1,
  verify: false,
  schedule: { everyMinutes: 60, fromHour: 6, toHour: 24 },
  /* 控えの AI 編集者が一人ずつ加わる間隔。everyDays を 0 にすると、自動では増えない */
  hire: { everyDays: 7, minEach: 3, max: 20 },
  autoUpdate: true,
  codex: { model: 'gpt-6-luna', effort: 'low', webSearch: 'cached', fastMode: false, timeoutMin: 15 },
  /* ChatGPT の利用枠が尽きたときの代わり。maxPerDay は、機械の当番で Claude に書かせる一日の本数（人が頼んだものは数えない。0 なら当番には使わない） */
  claude: { enabled: true, model: 'sonnet', effort: 'low', timeoutMin: 15, maxPerDay: 10 },
  /* 人の編集者の依頼。supabaseUrl・anonKey が空なら、BC の写しの docs/js/config.js から読む */
  requests: { enabled: true, token: '', supabaseUrl: '', anonKey: '', everySec: 60 }
};
/* PowerShell 5.1 が書いた config.json は先頭に BOM が付くので、{ より前は捨てて読む */
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[^{[]*/, '')); } catch { return d; } };
const merge = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b || {})) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' ? merge(a[k], v) : v; return o; };
const mine = readJson(CONFIG, {});
const cfg = merge(DEFAULTS, mine);
/* 前の書き方（everyHours）で決めてあれば、それに従う */
if (mine.schedule?.everyHours && !mine.schedule.everyMinutes) cfg.schedule.everyMinutes = mine.schedule.everyHours * 60;
const STATE = path.resolve(HERE, cfg.stateDir || 'state');
const INBOX = path.resolve(HERE, cfg.inboxDir || 'inbox');
const SITE = cfg.siteDir ? path.resolve(cfg.siteDir) : path.join(STATE, 'site');
for (const d of [STATE, path.join(STATE, 'log'), INBOX, path.join(INBOX, 'done')]) fs.mkdirSync(d, { recursive: true });
const HISTORY = path.join(STATE, 'history.json');      // 終わった仕事（新しいものが先）
const QUEUE = path.join(STATE, 'queue.json');          // 一覧から来た、まだの組

const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : undefined; };
const ONCE = process.argv.includes('--once');
const CHECK = process.argv.includes('--check'), PICKS = process.argv.includes('--picks');

function log(line) {
  const now = new Date();
  const s = `${now.toLocaleString('sv')} ${line}`;
  console.log(s);
  fs.appendFileSync(path.join(STATE, 'log', `${now.toLocaleDateString('sv').slice(0, 7)}.txt`), s + '\n');
}
/* 運営からの指示で決まったこと（止めている・本数・休んでいる人・頼まれた組） */
const ctl = openControl(path.join(STATE, 'control.json'), { cfg, editors: loadEditors, isTeam: (id) => teamNow().team.some((e) => e.id === id) || ctl.resting().includes(id) });
const today = () => new Date().toLocaleDateString('sv');
const history = () => readJson(HISTORY, []);
const doneToday = () => history().filter((j) => ['published', 'committed'].includes(j.status) && j.finishedAt && new Date(j.finishedAt).toLocaleDateString('sv') === today()).length;
/* 一度試した組（利用枠・ログインで止まったものは除く）と、最近使った作品 */
const SOFT = ['LIMIT', 'LOGIN', 'TIMEOUT'];
const triedPairs = () => history().filter((j) => j.pairKey && !SOFT.includes(j.code)).map((j) => j.pairKey);
const recentWorks = () => history().slice(0, 30).flatMap((j) => [j.aSlug, j.bSlug]).filter(Boolean);

/* だれが書くか（ChatGPT → Claude） */
const byHand = (j) => !!j.requestId || /^(運営の指示|手で)/.test(j.from || '');
const writers = openWriters(cfg, { claudePerDay: () => ctl.rules().claudePerDay,
  claudeToday: () => history().filter((j) => j.writer === 'claude' && !byHand(j) && new Date(j.startedAt).toLocaleDateString('sv') === today()).length });

/* いまの顔ぶれ。BC の写しの中の区間から数える（写しがまだ無ければ、このプログラムの入っている写しで） */
const siteRoot = () => (fs.existsSync(path.join(SITE, 'docs', 'js', 'seed.js')) ? SITE : APP);
const hireOpt = () => ({ ...cfg.hire, everyDays: cfg.hire.everyDays > 0 ? cfg.hire.everyDays : Infinity });
function teamNow() {
  const all = loadEditors().map((e) => (ctl.resting().includes(e.id) ? { ...e, active: false } : e));
  try { return roster(loadSite(siteRoot()), all, hireOpt()); }
  catch (e) { log(`顔ぶれを数えられない（${e.message}）。はじめの人たちだけで続ける`); return { team: all.filter((x) => x.active !== false && !x.bench), join: null, count: () => 0 }; }
}
let welcomed = '';
/* 次の当番の AI 編集者：いちばん長く書いていない人 */
function nextEditor() {
  const { team: eds, join } = teamNow();
  if (join && welcomed !== join.id) { welcomed = join.id; log(`★ AI 編集者が一人加わる：${join.name}（${join.themeLabel || ALGORITHMS[join.algorithm]}）。これで ${eds.length} 人`); }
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

let doing = null;                                      // いま書いているもの { editor, pair, since }
/* 一本。req：{ a, b, route, note, editor（id / 'auto' / ''）, from } と、人の編集者の依頼なら { mode: 'draft', … } */
async function one(req, { mode = 'publish' } = {}) {
  const editor = req.editor === undefined || req.editor === 'auto' ? nextEditor() : req.editor;
  const job = { id: randomUUID(), a: req.a || '', b: req.b || '', route: req.route || '', note: req.note || '', noteLabel: req.noteLabel, persona: req.persona,
    editor, editorName: req.editorName, requestId: req.requestId, from: req.from || '自動', startedAt: new Date().toISOString() };
  /* AI 編集者の当番で、組がまだ決まっていない：その人の選び方で選ぶ */
  if (mode === 'publish' && editor && !job.a && !job.b) Object.assign(job, { auto: true, tried: triedPairs(), recent: recentWorks(), seed: `${editor}|${today()}|${history().length}` });
  const who = mode === 'draft' ? `編集者 ${req.editorName || '（運営）'} の依頼` : loadEditors().find((e) => e.id === job.editor)?.name || 'BC 編集部';
  doing = { editor: who, pair: [job.a, job.b].filter(Boolean).join(' × '), since: job.startedAt };
  log(`▶ ${who}：${job.a || job.b ? `${job.a || '？'} × ${job.b || '？'}` : '（選び方で選ぶ）'}`);
  const events = [];
  const emit = (step, text) => { events.push({ at: new Date().toISOString(), step, text }); doing = { ...doing, pair: [job.a, job.b].filter(Boolean).join(' × '), by: LABEL[job.writer] || '' }; if (['done', 'error', 'apply', 'gpt', 'pick'].includes(step) || /^×/.test(text)) log(`  ${text}`); };
  let r;
  try {
    r = await runJob(job, { cfg, stateDir: STATE, emit, mode, writers, auto: !byHand(job) });
  } catch (e) {
    r = { status: 'failed', error: e.message, code: e.code };
    log(`  × 止まった：${e.message}`);
  }
  doing = null;
  const { tried, recent, persona, ...keep } = job;   // 記録には要らないもの（長い）
  const { draft, ...rest } = r;
  const done = { ...keep, ...rest, finishedAt: new Date().toISOString() };
  fs.mkdirSync(path.join(STATE, 'jobs', job.id), { recursive: true });
  fs.writeFileSync(path.join(STATE, 'jobs', job.id, 'events.json'), JSON.stringify(events, null, 1));
  fs.writeFileSync(HISTORY, JSON.stringify([done, ...history()].slice(0, 6000), null, 1));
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
  if (!R.enabled || !R.token || !writers.usable()) return false;   // いま書ける人がいなければ、依頼は待たせておく
  let req;
  try {
    req = await rpc('pipe_claim', { p_token: R.token });
    if (lastRpcError) log('編集者の依頼：また BC につながった（上のエラーは直った）');
    else if (!rpcOk) log('編集者の依頼：BC につながった（合言葉が通った）');
    lastRpcError = ''; rpcOk = true;
  }
  catch (e) { if (e.message !== lastRpcError) log(`編集者の依頼を見られません：${e.message}`); lastRpcError = e.message; return false; }
  if (!req) return false;
  const r = await one({ a: req.a, b: req.b, note: req.note, noteLabel: '依頼した編集者のメモ', editor: '', editorName: req.editorName, requestId: req.id,
    persona: req.editorName ? `BC の編集者「${req.editorName}」に頼まれた初稿として書く（その人が確かめ、手を入れてから公開する）。` : 'BC の運営に頼まれた初稿として書く（人が確かめてから公開する）。',
    from: `編集者の依頼 ${req.id}` }, { mode: 'draft' });
  try {
    if (r.status === 'drafted') await finish(req.id, 'done', r.draft, '');
    else if (r.status === 'no-connection') await finish(req.id, 'no_connection', null, r.reason || '');
    else if (r.status === 'held') await finish(req.id, 'held', null, (r.errors || []).join('\n'));
    else if (SOFT.includes(r.code)) {
      await finish(req.id, 'queued', null, r.code === 'LIMIT' ? 'AI の利用枠に達しました。空いたら書きます' : 'AI がいま使えません。あとで書きます');
    } else await finish(req.id, 'failed', null, r.error || '書けませんでした');
    log(`  依頼 ${req.id}：${r.status}${r.code ? `（${r.code}）` : ''} を返した`);
  } catch (e) { log(`  × 依頼 ${req.id} の結果を返せませんでした：${e.message}（60 分たつと待ちに戻る）`); }
  return true;
}

/* ---------- 動かせる形かを確かめるだけ（GPT も外の通信も使わない） ---------- */
if (CHECK) {
  const bad = rosterErrors(loadEditors());
  for (const f of ['schema.json', 'prompts/example.json']) try { JSON.parse(fs.readFileSync(path.join(HERE, f), 'utf8')); } catch (e) { bad.push(`${f}：${e.message}`); }
  for (const f of ['prompts/write.md', 'prompts/fix.md', 'prompts/verify.md', 'fit-image.py']) if (!fs.existsSync(path.join(HERE, f))) bad.push(`${f} がない`);
  try {
    const site = loadSite(APP), g = analyze(site);
    if (!site.seed.length || !site.works.size) bad.push('BC の作品を読めない');
    for (const k of Object.keys(PICKERS)) pickPair({ site, g, algorithm: k, seed: 'check' });
    const r = roster(site, loadEditors(), hireOpt());
    console.log(`AI 編集者 ${r.team.length} 人（${r.team.map((e) => e.name).join('・')}）、控え ${loadEditors().filter((e) => e.bench && !r.team.includes(e)).length} 人`);
  } catch (e) { bad.push(e.message); }
  for (const b of bad) console.error(`× ${b}`);
  console.log(bad.length ? '× 動かせない' : '○ 動かせる');
  process.exit(bad.length ? 1 : 0);
}

/* ---------- 次に何を選ぶかを見るだけ ---------- */
if (PICKS) {
  const site = loadSite(siteRoot());
  const { team, next, days } = teamNow();
  for (const ed of team.filter((e) => !arg('editor') || e.id === arg('editor'))) {
    const p = await choosePair({ site, editor: ed, tried: triedPairs(), recent: recentWorks(), seed: `${ed.id}|${today()}|${history().length}`, stateDir: STATE });
    console.log(`${ed.name}（${ed.themeLabel || ALGORITHMS[ed.algorithm] || ed.algorithm}）：${p ? `${p.a.title} × ${p.b.title}${p.fresh ? `［新しい駅：${p.fresh.type} ${p.fresh.year || ''}］` : ''}\n    ${p.why}` : '選べる組がない'}`);
  }
  if (next) console.log(`控えの次の人：${next.name}（いちばん新しい人が加わってから ${days.toFixed(1)} 日）`);
  process.exit(0);
}

/* ---------- 一本だけ ---------- */
let busy = false;
if (ONCE) {
  for (const w of writers.state()) log(`${w.name}：${w.text}`);
  if (!writers.usable()) process.exit(2);
  const r = await one({ a: arg('a'), b: arg('b'), route: arg('route'), editor: arg('editor') ?? 'auto', from: '手で' });
  log(`結果：${r.status}${r.url ? ' ' + r.url : ''}${r.error ? ' ' + r.error : ''}${r.reason ? ' ' + r.reason : ''}`);
  process.exit(r.status === 'published' || r.status === 'committed' ? 0 : 1);
}

/* ---------- ずっと：見張り役（親）と、書く役（子） ---------- */
const RESTART = 75;   // 子がこの番号で終わったら、新しくなったので、すぐ起こし直す
if (!process.env.BC_GPT_CHILD) {
  let quick = 0;
  const start = () => {
    const t0 = Date.now();
    const c = spawn(process.execPath, [path.join(HERE, 'run.mjs'), ...process.argv.slice(2)], { cwd: HERE, env: { ...process.env, BC_GPT_CHILD: '1' }, stdio: ['ignore', 'inherit', 'inherit', 'ipc'], windowsHide: true });
    c.on('error', (e) => log(`動かせない：${e.message}`));
    c.on('exit', (code) => {
      if (code === RESTART) { quick = 0; setTimeout(start, 1000); return; }
      quick = Date.now() - t0 < 5 * 60000 ? quick + 1 : 0;                         // すぐ落ちるのが続くときは、間をのばす
      const wait = Math.min(60 * 2 ** quick, 1800);
      log(`止まった（終了コード ${code}）。${wait} 秒後にもう一度動かす`);
      setTimeout(start, wait * 1000);
    });
  };
  start();
  await new Promise(() => {});   // 見張り役は、ここから先へ進まない
}
process.on('disconnect', () => process.exit(0));   // 見張り役がいなくなったら、子も終わる

/* この 24 時間に利用枠に達していれば、間隔を倍に。続けて失敗しているとき（GitHub に入れないなど）は、GPT の枠をむだにしないよう 6 時間あける */
function gapMinutes() {
  const h = history().filter((j) => !j.requestId);
  const day = h.filter((j) => Date.now() - new Date(j.startedAt).getTime() < 86400000);
  const base = ctl.rules().everyMinutes * (day.some((j) => j.code === 'LIMIT') ? 2 : 1);
  const broken = h.length >= 3 && h.slice(0, 3).every((j) => j.status === 'failed' && !SOFT.includes(j.code));
  return broken ? Math.max(base, 360) : base;
}

const held = lock(path.join(STATE, 'lock.json'));
const FRESH = path.join(STATE, 'update.json');
/* ---------- 運営とのやりとり（Supabase の pipe_report / pipe_command_done。backend/migrations/18） ---------- */
const startedAt = new Date().toISOString();
const version = (() => { const r = spawnSync('git', ['log', '-1', '--format=%h %cI', '--', 'tools'], { cwd: APP, encoding: 'utf8', windowsHide: true }); return (r.stdout || '').trim().split(' '); })();
const logTail = () => {
  try {
    const f = path.join(STATE, 'log', `${today().slice(0, 7)}.txt`), size = fs.statSync(f).size, n = Math.min(size, 24000), buf = Buffer.alloc(n);
    const h = fs.openSync(f, 'r'); fs.readSync(h, buf, 0, n, size - n); fs.closeSync(h);
    return buf.toString('utf8').split('\n').slice(n < size ? 1 : 0).filter(Boolean).slice(-40).map((l) => scrub(l).slice(0, 220));
  } catch { return []; }
};
let roll = { at: 0 };   // 顔ぶれは seed.js をまるごと読むので、五分に一度だけ数え直す
function report() {
  if (Date.now() - roll.at > 5 * 60000 || roll.rest !== ctl.resting().join()) {
    const { team, next, days, count } = teamNow();
    const all = loadEditors();
    roll = { at: Date.now(), rest: ctl.resting().join(), next: next ? { name: next.name, how: next.themeLabel || '', days: Math.round(days * 10) / 10, everyDays: cfg.hire.everyDays } : null,
      team: all.filter((e) => team.some((t) => t.id === e.id) || ctl.resting().includes(e.id)).map((e) => ({ id: e.id, name: e.name, how: e.themeLabel || ALGORITHMS[e.algorithm] || '', active: !ctl.resting().includes(e.id), count: count(e) })) };
  }
  const h = history(), R = ctl.rules(), day = h.filter((j) => j.finishedAt && new Date(j.finishedAt).toLocaleDateString('sv') === today());
  const n = (...st) => day.filter((j) => !j.requestId && st.includes(j.status)).length;
  const names = new Map(loadEditors().map((e) => [e.id, e.name]));
  const last = h.find((j) => !j.requestId), ws = writers.state(), stuck = writers.stuck(true);
  const s = {
    startedAt, version: version[0] || '', versionAt: version[1] || '', doing, paused: ctl.paused(), rules: R,
    rest: stuck ? { until: new Date(stuck.until).toISOString(), why: scrub(stuck.why).slice(0, 200) } : null,
    writers: ws.map((w) => ({ ...w, text: scrub(w.text).slice(0, 120), rest: w.rest && { ...w.rest, why: scrub(w.rest.why).slice(0, 160) } })), now: writers.usable(true),
    today: { published: n('published', 'committed'), noConnection: n('no-connection'), held: n('held'), failed: n('failed') },
    limits24h: h.filter((j) => (j.code === 'LIMIT' || j.limited) && Date.now() - new Date(j.startedAt).getTime() < 86400000).length,
    nextAt: last ? new Date(new Date(last.startedAt).getTime() + gapMinutes() * 60000).toISOString() : null,
    team: roll.team, next: roll.next,
    todo: ctl.todo().map((t) => ({ id: t.id, kind: t.kind, a: t.a || '', b: t.b || '', editor: names.get(t.editor) || '' })),
    recent: h.slice(0, 10).map((j) => ({ editor: j.requestId ? '編集者の依頼' : names.get(j.editor) || 'BC 編集部', a: String(j.a || '').slice(0, 80), b: String(j.b || '').slice(0, 80), status: j.status, code: j.code || '', url: j.url || '', by: LABEL[j.writer] || '',
      why: scrub(j.reason || j.error || (j.errors || []).join('／')).slice(0, 220), at: j.finishedAt })),
    update: (() => { const u = readJson(FRESH, null); return u ? { at: u.at, why: scrub(u.why).slice(0, 220) } : null; })(),
    log: logTail()
  };
  while (s.log.length && Buffer.byteLength(JSON.stringify(s)) > 34000) s.log.shift();
  return s;
}
let talking = null, talkError = '', quietUntil = 0;
const talk = () => (talking ||= speak().finally(() => { talking = null; }));
async function speak() {
  if (!cfg.requests?.token || cfg.control === false || Date.now() < quietUntil || !held.mine()) return;
  try {
    const p_token = cfg.requests.token;
    const answer = async () => { for (const a of [...ctl.acks()]) { await rpc('pipe_command_done', { p_token, p_id: a.id, p_ok: a.ok, p_message: a.message }); ctl.acked(a.id); } };
    for (let i = 0; i < 3; i++) {                      // 指示を受け取ったら、変わった様子をすぐ返す
      await answer();
      const r = await rpc('pipe_report', { p_token, p_state: report(), p_open: ctl.open() });
      if (talkError) log('運営とのやりとり：またつながった');
      talkError = '';
      if (r.canceled?.length && ctl.drop(r.canceled)) log('運営が、頼んだ一本を取り消した');
      for (const c of r.commands || []) { const t = ctl.take(c); if (t) log(`運営の指示：${t}`); }
      if (!r.commands?.length) break;
    }
  } catch (e) {
    /* まだ BC の側に受け口が無い（migration 18 の前）なら、一時間に一度だけ見る */
    if (e.status === 404) quietUntil = Date.now() + 3600000;
    const t = e.status === 404 ? '運営とやりとりする受け口が、BC にまだ無い' : `運営に様子を知らせられない：${e.message}`;
    if (t !== talkError) log(t);
    talkError = t;
  }
}
/* 運営が頼んだ一本（時間帯・一日の本数・止めているかは問わない） */
async function serveOrder() {
  if (!ctl.todo().length || !writers.usable()) return false;
  await talk();                                        // 書き始める前に、取り消されていないかを聞く（前の一本の書き出し中は聞けていない）
  const t = ctl.begin();
  if (!t) return false;
  const editor = t.editor || nextEditor();
  if (!editor && t.kind === 'now') { ctl.end(t.id, false, 'AI 編集者が全員休んでいます'); return true; }
  let r;
  for (let attempt = 0; attempt < (t.kind === 'now' ? 2 : 1); attempt++) {
    r = await one({ a: t.a, b: t.b, note: t.note, noteLabel: '運営のメモ', editor, from: `運営の指示 ${t.id}` });
    if (r.status !== 'no-connection') break;
  }
  if (SOFT.includes(r.code)) { ctl.later(t.id); return true; }
  const ok = ['published', 'committed'].includes(r.status);
  ctl.end(t.id, ok, ok ? `${r.a} × ${r.b}\n${r.url || ''}`.trim() : scrub(r.status === 'no-connection' ? `つながりを確かめられなかった：${r.reason || ''}` : r.status === 'held' ? `直しきれず、出さなかった：${(r.errors || []).join('／')}` : r.error || '書けなかった'));
  return true;
}

let lookedAt = 0, waiting = false, stuckWhy = '';
async function tick() {
  if (busy) return;
  busy = true;
  try {
    /* 札。もう一つ動いていれば、こちらは待つ */
    if (!held.mine()) {
      const h = held.holder();
      if (h) { if (!waiting) log(`もう一つ動いているので（${h.pid}）、こちらは待つ`); waiting = true; return; }
      if (!await held.take()) return;
      if (waiting) log('もう一つが止まったので、こちらが引き継ぐ');
      waiting = false;
    }
    /* 新しい版があれば取り込んで、動かし直す */
    const want = ctl.want();
    if (want?.what === 'restart') { ctl.wanted(true, '動かし直しました'); log('運営の指示で、動かし直す'); held.release(); process.exit(RESTART); }
    if (want || (cfg.autoUpdate && Date.now() - lookedAt > 20 * 60000)) {
      lookedAt = Date.now();
      const r = selfUpdate({ app: APP, branch: cfg.branch, skipFile: FRESH, entry: path.join(HERE, 'run.mjs') });
      if (want) ctl.wanted(['updated', 'same'].includes(r), r === 'updated' ? '新しい版にして、動かし直しました' : r === 'same' ? 'もう、いちばん新しい版です' : scrub(r));
      if (r === 'updated') { log('プログラムが新しくなった。動かし直す'); held.release(); process.exit(RESTART); }
      else if (r !== 'same') log(r);
    }
    /* 人の編集者の依頼が先。時間帯・一日の本数は問わない（数は DB が一人 24 時間 10 本までに抑える） */
    if (await serveRequest()) return;
    if (await serveOrder()) return;
    if (ctl.paused()) return;
    const s = ctl.rules();
    const h = new Date().getHours();
    if (h < s.fromHour || h >= s.toHour) return;
    if (doneToday() >= s.maxPerDay) return;
    const q = takeInbox();
    const last = history().find((j) => !j.requestId);
    const fromList = q.length > 0;
    if (!fromList && last && Date.now() - new Date(last.startedAt).getTime() < gapMinutes() * 60000) return;
    /* ChatGPT も Claude も書けない：わけが変わったときだけ、一行書く */
    const st = writers.stuck(true);
    if ((st?.why || '') !== stuckWhy) { stuckWhy = st?.why || ''; log(st ? `休む：${st.why}。${new Date(st.until).toLocaleTimeString('sv').slice(0, 5)} ごろにまた見る` : `また書ける（${LABEL[writers.usable(true)]}）`); }
    if (st) return;
    const soft = (r) => SOFT.includes(r.code);
    if (fromList) {
      const r = await one({ ...q[0], editor: q[0].editor ?? 'auto' });
      if (soft(r)) return;
      fs.writeFileSync(QUEUE, JSON.stringify(readJson(QUEUE, []).slice(1), null, 1));
      return;
    }
    /* AI 編集者の当番。つながりが確かめられなければ、同じ人が次の組でもう一度だけ */
    const editor = nextEditor();
    if (!editor) return;                               // 全員が休み
    for (let attempt = 0; attempt < 2; attempt++) {
      const r = await one({ editor, from: '自動' });
      if (soft(r)) return;
      if (r.status !== 'no-connection') return;
    }
  } catch (e) { log(`思わぬところで止まった：${e.stack || e.message}`); }
  finally { busy = false; }
}
const R0 = ctl.rules();
log(`gpt-pipe を始めた（${R0.fromHour}〜${R0.toHour}時、${R0.everyMinutes}分ごと、一日 ${R0.maxPerDay} 本まで${ctl.paused() ? '、いまは止めている' : ''}、AI 編集者 ${teamNow().team.length} 人、公開 ${cfg.publish && !cfg.dryRun ? 'する' : 'しない'}、ChatGPT ${cfg.codex.model}、代わりの Claude ${cfg.claude.enabled === false ? 'なし' : `${cfg.claude.model}（当番は一日 ${R0.claudePerDay} 本まで）`}、編集者の依頼 ${cfg.requests?.enabled && cfg.requests.token ? '受ける' : '受けない'}）`);
const EVERY = Math.max(30, Number(cfg.requests?.everySec) || 60) * 1000;
/* 様子を知らせるのは、書いているあいだも続ける（静的ページの書き出し中だけは止まる）。指示を受け取ったら、次の当番を待たずに動く */
const talkThenTick = async () => { await talk(); if (ctl.todo().length || ctl.want()) tick(); };
setInterval(talkThenTick, EVERY);
setInterval(tick, EVERY);
tick().then(talk);
setTimeout(talkThenTick, 3000);
