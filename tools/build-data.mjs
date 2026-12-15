// つながりの「一覧」と「一本ずつの中身」を、見本（docs/js/seed.js・sources.js）から docs/data/ に書き出す。
//
//   node tools/build-data.mjs      … 書き出して、index / editor / manage / preview.html の読み込みを合わせる
//
// prerender.mjs がはじめに必ず走らせるので、ふだんは手で動かさない。元になるのは seed.js と sources.js のまま
// （gpt-pipe・sync-seed・import-sources は、これまでどおりそちらを読み書きする）。
//
// なぜ分けるか：seed.js は全部のつながりの本文まで入った一つのファイルで、開いた人が毎回それを丸ごと読み、端末にも写していた。
// 一日 50 本ずつ増えると、二か月ほどで端末の保存の上限（約 5MB）に当たる（2026-12-11）。
// そこで、開くときは札と路線に要るものだけの一覧、読むときはその一本だけを読む（受け取る側は js/store.js）。
//   data/base.js          編集者・広告・名前の変わった区間と、下のファイルの置き場。一覧（list-*.js）も、ここから読み込む
//                         （ページに書くのは base.js 一つ。一覧が一つ増えても、書き出した何千枚のページを書き直さなくてよい）
//   data/list-0.js …      一覧。250 本ずつ。前の分は変わらないので、前に来た人が読み直すのは最後の一つだけ
//   data/c/<slug>.json    一本分の中身（本文・出典・二つの作品）。開いたとき・次に読みそうなときに読む
//   data/text-0.json …    本文の字だけ。「言葉で辿る」で本文の中まで探すときに読む
//   data/credits.json     絵の出典。「画像の出典」のページだけが読む
// ?h= は中身から決まる印。中身が変わったファイルだけ印が変わり、読み直される（一本足すたびに ?v= を上げなくてよい）。
// base.js と list-*.js の頭には同じ印を書いておく。sw.js が、印と中身の合わないもの（配り始めの一瞬）を控えに入れないため。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const PER_LIST = 250;

const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);

/* ブラウザ用の seed.js・sources.js を、そのまま読む */
function readSeed(docs) {
  const window = {};
  const ctx = vm.createContext({ window, location: { search: '' } });
  const src = {};
  for (const f of ['seed.js', 'sources.js']) {
    src[f] = fs.readFileSync(path.join(docs, 'js', f), 'utf8').replace(/\r\n/g, '\n');
    vm.runInContext(src[f], ctx, { filename: f });
  }
  if (!Array.isArray(window.BC_SEED) || !window.BC_SEED.length) throw new Error('seed.js に BC_SEED がありません');
  return { seed: window.BC_SEED, sources: window.BC_SOURCES || {}, editors: window.BC_EDITORS || [], moved: window.BC_MOVED || {},
    ads: window.BC_SEED_ADS || [], src };
}

/* 本文の字だけ（store.js の plain と同じ数え方。読む時間はこの長さから出す） */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
export const plain = (html) => String(html || '').replace(/<[^>]*>/g, '')
  .replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (m, d, x, n) => (d ? String.fromCodePoint(+d) : x ? String.fromCodePoint(parseInt(x, 16)) : ENT[n] ?? m))
  .replace(/\s+/g, ' ').trim();
/* 『』の中（「黒澤明『天国と地獄』」→「天国と地獄」）。路線図の駅の名はこれと同じことが多いので、印だけにして軽くする */
const inner = (t) => (String(t || '').match(/『(.+?)』/) || [])[1] || null;

/* 一覧の一行。順番を変えたら、store.js の unpack も合わせる */
const workRow = (w) => [w.slug, w.title, w.type || '', w.year == null ? '' : String(w.year), w.creator || '', w.order ?? 0,
  w.image === `img/works/${w.slug}.jpg` ? 0 : w.image || '', w.summary || ''];
const station = (s, w) => (!s || s === w.title ? 0 : s === inner(w.title) ? 1 : s);
function row(e, h) {
  const c = e.context, two = c.slug.split('--');
  const score = Array.isArray(c.score) ? (c.score.length === 4 && c.score.every((n) => Number.isInteger(n) && n >= 0 && n <= 9) ? c.score.join('') : c.score) : 0;
  const r = [c.slug, e.id === 'seed-' + c.slug ? 0 : e.id, two.length === 2 && two[0] === e.a.slug && two[1] === e.b.slug ? 0 : [e.a.slug, e.b.slug],
    Date.parse(e.createdAt), c.routeName || '', c.headline || '', c.relation || '', c.kind || '', c.hub || '', c.author || '',
    station(c.leftStation, e.a), station(c.rightStation, e.b), c.review || 0, score, plain(c.body).length, h];
  /* めったに違わないものは、違うときだけ */
  const more = {};
  if (e.updatedAt !== e.createdAt) more.updatedAt = e.updatedAt;
  if (e.status && e.status !== 'public') more.status = e.status;
  if (e.reactions) more.reactions = e.reactions;
  if (c.label && c.label !== 'CONTEXT') more.label = c.label;
  if (Object.keys(more).length) r.push(more);
  return r;
}

/* docs/data/ に置くものを組み立てる（まだ書かない） */
function compose(docs) {
  const S = readSeed(docs);
  const ids = new Set(), slugs = new Set();
  const full = S.seed.map((e) => {
    const c = e.context || {};
    for (const [k, v] of [['id', e.id], ['slug', c.slug], ['左の作品の slug', e.a?.slug], ['右の作品の slug', e.b?.slug]]) if (!v) throw new Error(`seed.js：${k} の無い区間があります（${c.slug || e.id || '?'}）`);
    if (ids.has(e.id) || slugs.has(c.slug)) throw new Error(`seed.js：同じ id か slug の区間が二つあります（${c.slug}）`);
    ids.add(e.id); slugs.add(c.slug);
    const at = e.createdAt ? new Date(e.createdAt).toISOString() : null;
    if (!at) throw new Error(`seed.js：createdAt の無い区間があります（${c.slug}）`);
    return Object.assign({}, e, { createdAt: at, updatedAt: e.updatedAt || at,
      context: Object.assign({}, c, { sources: Array.isArray(c.sources) && c.sources.length ? c.sources : S.sources[c.slug] || [] }) });
  });
  const files = new Map(), tag = {};
  const put = (name, text) => { files.set(name, text); tag[name] = `data/${name}?h=${hash(text)}`; };
  /* 頭に印を書く .js */
  const putJs = (name, text) => { const h = hash(text); files.set(name, `/*${h}*/${text}`); tag[name] = `data/${name}?h=${h}`; };

  const marks = new Map();
  for (const e of full) {
    const text = JSON.stringify(e);
    marks.set(e.context.slug, hash(text));
    files.set(`c/${e.context.slug}.json`, text);
  }
  const lists = [], texts = [], seen = new Set(), credits = [];
  for (let i = 0; i < full.length; i += PER_LIST) {
    const part = full.slice(i, i + PER_LIST), w = [], n = i / PER_LIST;
    for (const e of part) for (const x of [e.a, e.b]) {
      if (seen.has(x.slug)) continue;
      seen.add(x.slug);
      w.push(workRow(x));
      if (x.credit) credits.push([x.slug, x.title, x.credit, x.creditUrl || '']);
    }
    putJs(`list-${n}.js`, `(window.BC_LIST=window.BC_LIST||[]).push(${JSON.stringify({ w, c: part.map((e) => row(e, marks.get(e.context.slug))) })});\n`);
    lists.push(`list-${n}.js`);
    put(`text-${n}.json`, JSON.stringify(part.map((e) => [e.context.slug, plain(e.context.body)])));
    texts.push(`text-${n}.json`);
  }
  put('credits.json', JSON.stringify(credits));
  const where = { n: full.length, list: lists.map((f) => tag[f]), text: texts.map((f) => tag[f]), credits: tag['credits.json'],
    seed: [`js/seed.js?h=${hash(S.src['seed.js'])}`, `js/sources.js?h=${hash(S.src['sources.js'])}`] };
  /* 一覧は、ページを読んでいる途中に差し込む（このあとの store.js・app.js より先に、順に読まれる） */
  putJs('base.js', `window.BC_EDITORS=${JSON.stringify(S.editors)};window.BC_MOVED=${JSON.stringify(S.moved)};window.BC_SEED_ADS=${JSON.stringify(S.ads)};window.BC_DATA=${JSON.stringify(where)};\n` +
    `document.write(BC_DATA.list.map(function(s){return '<script src="'+s+'"><\\/script>';}).join(''));\n`);
  return { files, scripts: [tag['base.js']], full };
}

/* ページの中の、一覧を読み込む所（<!--bc-list-->〜<!--/bc-list-->）を書き直す。
   head で先読み（preload）はしない：一覧は増えていくので、最初の絵を描くのに要る CSS と取り合わせない */
const PAGES = ['index.html', 'editor.html', 'manage.html', 'preview.html'];
const BLOCK = /([ \t]*)<!--bc-list-->[\s\S]*?<!--\/bc-list-->/;
const link = (html, scripts) => html.replace(BLOCK, (_, pad) =>
  [`${pad}<!--bc-list-->`, ...scripts.map((u) => `${pad}<script src="${u}"></script>`), `${pad}<!--/bc-list-->`].join(html.includes('\r\n') ? '\r\n' : '\n'));

/* 変わったものだけ書き、要らなくなったものを消す。
   返り値：{ n, lists, wrote, removed, changed：中身の変わった（新しい）区間の slug, gone：消えた区間の二つの作品の slug }
   （prerender --light が、描き直すページを決めるのに使う） */
export function buildData(docs = path.join(ROOT, 'docs')) {
  const { files, scripts, full } = compose(docs);
  const dir = path.join(docs, 'data');
  fs.mkdirSync(path.join(dir, 'c'), { recursive: true });
  let wrote = 0, removed = 0;
  const changed = [], gone = [];
  for (const [name, text] of files) {
    const f = path.join(dir, name);
    if (fs.existsSync(f) && fs.readFileSync(f, 'utf8') === text) continue;
    fs.writeFileSync(f, text);
    wrote++;
    if (name.startsWith('c/')) changed.push(name.slice(2, -5));
  }
  for (const [d, pre] of [[dir, ''], [path.join(dir, 'c'), 'c/']]) for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    if (!f.isFile() || files.has(pre + f.name)) continue;
    if (pre) try { const j = JSON.parse(fs.readFileSync(path.join(d, f.name), 'utf8')); gone.push(j.a.slug, j.b.slug); } catch (e) {}
    fs.rmSync(path.join(d, f.name)); removed++;
  }
  for (const f of PAGES) {
    const p = path.join(docs, f), was = fs.readFileSync(p, 'utf8');
    if (!BLOCK.test(was)) throw new Error(`${f} に、一覧を読み込む所（<!--bc-list-->）がありません`);
    const now = link(was, scripts);
    if (now !== was) fs.writeFileSync(p, now);
  }
  return { n: full.length, lists: Math.ceil(full.length / PER_LIST), wrote, removed, changed, gone };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const r = buildData();
  console.log(`data/：区間 ${r.n} 本・一覧 ${r.lists} つ（書いた ${r.wrote}・消した ${r.removed}）`);
}
