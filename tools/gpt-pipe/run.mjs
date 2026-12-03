// gpt-pipe：先生のパソコンで動かす「GPT → BC」の道。画面は持たない。結果は BC の上で見る。
//
//   node run.mjs                 ずっと動く（パソコンを立ち上げたら自動で起きるよう setup.ps1 が登録する）
//   node run.mjs --once          一本だけ作って終わる（試すとき）
//   node run.mjs --once --a 細野晴臣 --b 銀河鉄道の夜 [--editor ai-gen]
//
// 動き方
//   ・決まった時間帯（既定 9〜21 時）に、決まった間隔（既定 3 時間）で、AI 編集者 5 人が順番に一本ずつ作る。
//     何と何をつなぐかは、その編集者の好み（editors.json）で GPT が選ぶ。
//   ・inbox に先生の一覧（.txt。＜…つながり＞ の見出しと項目）を置くと、そちらを先に作る。読んだ一覧は inbox/done へ。
//   ・GPT が書き、機械チェックを通ったものだけを BC に出す（seed.js に足して push）。通らなければ出さずに記録だけ残す。
//   ・一日の本数に上限（既定 10）。ChatGPT の利用枠に達したら 1 時間休む。
//   ・記録：state/log/年-月.txt（一行ずつ）と state/jobs/<id>/（GPT の答えそのもの）。
import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { runJob, loadEditors } from './lib/pipe.mjs';
import { loginStatus } from './lib/gpt.mjs';
import { parseList } from './lib/list.mjs';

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
  codex: { model: 'gpt-6-luna', effort: 'low', webSearch: 'cached', fastMode: false, timeoutMin: 15 }
};
/* PowerShell 5.1 が書いた config.json は先頭に BOM が付くので、{ より前は捨てて読む */
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8').replace(/^[^{[]*/, '')); } catch { return d; } };
const merge = (a, b) => { const o = { ...a }; for (const [k, v] of Object.entries(b || {})) o[k] = v && typeof v === 'object' && !Array.isArray(v) && a[k] && typeof a[k] === 'object' ? merge(a[k], v) : v; return o; };
const cfg = merge(DEFAULTS, readJson(CONFIG, {}));
const STATE = path.resolve(HERE, cfg.stateDir || 'state');
const INBOX = path.resolve(HERE, cfg.inboxDir || 'inbox');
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
  for (const f of fs.readdirSync(INBOX)) {
    if (!/\.txt$/i.test(f)) continue;
    const full = path.join(INBOX, f);
    const pairs = parseList(fs.readFileSync(full, 'utf8'));
    for (const p of pairs) q.push({ ...p, from: f });
    fs.renameSync(full, path.join(INBOX, 'done', `${today()}-${f}`));
    log(`一覧「${f}」から ${pairs.length} 組を受け取った`);
  }
  fs.writeFileSync(QUEUE, JSON.stringify(q, null, 1));
  return q;
}

async function one(req) {
  const job = { id: randomUUID(), a: req.a || '', b: req.b || '', route: req.route || '', note: req.note || '',
    editor: req.editor === undefined || req.editor === 'auto' ? nextEditor() : req.editor, from: req.from || '自動', startedAt: new Date().toISOString() };
  const who = loadEditors().find((e) => e.id === job.editor)?.name || 'BC 編集部';
  log(`▶ ${who}：${job.a || job.b ? `${job.a || '？'} × ${job.b || '？'}` : '（おまかせ）'}`);
  const events = [];
  const emit = (step, text) => { events.push({ at: new Date().toISOString(), step, text }); if (['done', 'error', 'apply', 'gpt'].includes(step) || /^×/.test(text)) log(`  ${text}`); };
  let r;
  try {
    r = await runJob(job, { cfg, stateDir: STATE, emit });
  } catch (e) {
    r = { status: 'failed', error: e.message, code: e.code };
    log(`  × 止まった：${e.message}`);
  }
  const done = { ...job, ...r, finishedAt: new Date().toISOString() };
  fs.mkdirSync(path.join(STATE, 'jobs', job.id), { recursive: true });
  fs.writeFileSync(path.join(STATE, 'jobs', job.id, 'events.json'), JSON.stringify(events, null, 1));
  fs.writeFileSync(HISTORY, JSON.stringify([done, ...history()].slice(0, 1000), null, 1));
  return done;
}

/* ---------- 一本だけ ---------- */
if (ONCE) {
  const lg = loginStatus(cfg);
  log(`ChatGPT：${lg.text}`);
  if (!lg.ok) process.exit(2);
  const r = await one({ a: arg('a'), b: arg('b'), route: arg('route'), editor: arg('editor') ?? 'auto', from: '手で' });
  log(`結果：${r.status}${r.url ? ' ' + r.url : ''}${r.error ? ' ' + r.error : ''}`);
  process.exit(r.status === 'published' || r.status === 'committed' ? 0 : 1);
}

/* ---------- ずっと ---------- */
let busy = false, restUntil = 0;
async function tick() {
  if (busy || Date.now() < restUntil) return;
  const s = cfg.schedule;
  const h = new Date().getHours();
  if (h < s.fromHour || h >= s.toHour) return;
  if (doneToday() >= cfg.maxPerDay) return;
  const q = takeInbox();
  const last = history()[0];
  const fromList = q.length > 0;
  if (!fromList && last && Date.now() - new Date(last.startedAt).getTime() < s.everyHours * 3600000) return;
  busy = true;
  try {
    const lg = loginStatus(cfg);
    if (!lg.ok) { log(`ChatGPT にログインしていません（${lg.text}）。30分後にまた見る`); restUntil = Date.now() + 30 * 60000; return; }
    const req = fromList ? q[0] : { editor: 'auto', from: '自動' };
    const r = await one({ ...req, editor: req.editor ?? 'auto' });
    if (r.code === 'LIMIT') { restUntil = Date.now() + 60 * 60000; log('ChatGPT の利用枠に達した。1時間休む'); return; }
    if (r.code === 'LOGIN') { restUntil = Date.now() + 30 * 60000; return; }
    if (fromList) fs.writeFileSync(QUEUE, JSON.stringify(readJson(QUEUE, []).slice(1), null, 1));
  } finally { busy = false; }
}
log(`gpt-pipe を始めた（${cfg.schedule.fromHour}〜${cfg.schedule.toHour}時、${cfg.schedule.everyHours}時間ごと、一日 ${cfg.maxPerDay} 本まで、公開 ${cfg.publish && !cfg.dryRun ? 'する' : 'しない'}、モデル ${cfg.codex.model}）`);
await tick();
setInterval(tick, 5 * 60000);
