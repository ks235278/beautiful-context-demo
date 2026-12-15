/* アプリの殻（App Shell）を手元に持ち、開くたびにネットを待たない。

   ホーム画面から開くと、端末は最初の一コマを描くまで何も見せられない。そのあいだが点滅になる。
   そこで、ページも CSS も JS も絵も、いつも手元の控えからすぐ返す（ネットは一切待たない）。
   新しい版は裏で取りに行く：
   ・index.html などが変わっていたら、その版が使う CSS・JS（?v= 付き）をすべて先に取り揃えてから
     控えを入れ替える。次に開いたときも、ネットを待たずに新しい版がそのまま描ける。
   ・入れ替えたことはページに知らせる。ページは、利用者が画面を離れたとき（裏に回ったとき）に
     見えないところで読み直し、いまの画面とスクロール位置のまま戻す（app.js）。
   つながりの一覧と中身（data/、tools/build-data.mjs）：
   ・?h= は中身の印。印が同じなら中身も同じなので、控えのまま（ネットへ確かめに行かない）。
   ・一覧（data/*.js）は、頭のコメントにも同じ印がある。印の合わない中身（配る側の入れ替えの途中など）は控えない。
   ・つながりが増えただけ（ページの違いが一覧の読み込みだけ）なら、ページに data: true と知らせる。
   ・使われなくなった一覧と、同じ中身の古い版は捨てる。読んだつながりの中身は、新しいほうから KEEP 本まで。 */
const CACHE = 'bc-shell';
const KEEP = 300;
const PAGES = ['./index.html', './editor.html', './manage.html'];
/* 背景は墨の山（炭）と和紙（白）の絵。携帯の縦の絵と、タブレット・パソコンの横の絵。白の表紙・紙の上の紺のロゴも */
const STATIC = ['./img/ink-navy.jpg', './img/ink-paper.jpg', './img/ink-navy-wide.jpg', './img/ink-paper-wide.jpg',
  './img/logo.png', './img/logo-mark.png', './img/logo-layer-mark.png', './img/logo-layer-words.png',
  './img/logo-navy.png', './img/logo-words-navy.png', './img/logo-layer-mark-navy.png', './icon-512.png',
  './icon-180.png', './icon-192.png', './manifest.webmanifest'];

/* ページが使う同じサイトの CSS・JS（?v= 付き）と、表紙の絵 */
function assetsOf(html, base){
  const out = new Set();
  html.replace(/(?:src|href)="([^"]+)"/g, (_, u) => {
    if (/^(https?:)?\/\//.test(u) || u.startsWith('#') || u.startsWith('data:')) return;
    if (/\.(css|js)(\?|$)/.test(u) || /img\/(ink-|logo)/.test(u)) out.add(new URL(u, base).href);
  });
  return [...out];
}
/* base.js が読み込む一覧（list-*.js）。ページには base.js しか書いていない */
const listsOf = (text) => [...text.matchAll(/data\/list-\d+\.js\?h=[0-9a-z]+/g)].map((m) => new URL(m[0], self.location).href);
async function withLists(c, urls){
  const out = urls.slice();
  for (const u of urls) if (/\/data\/base\.js/.test(u)){ const r = await c.match(u); if (r) out.push(...listsOf(await r.text())); }
  return out;
}
async function fill(c, urls){
  const need = [];
  for (const u of urls) if (!(await c.match(u))) need.push(u);
  await Promise.all(need.map((u) => fetch(u, { cache: 'no-store' }).then((r) => r.ok && store(c, u, r))));
}
/* 一覧の頭の印が、アドレスの ?h= と同じか（data/*.js のほかは、いつも同じとみなす） */
async function sound(url, res){
  const u = new URL(url), h = u.searchParams.get('h');
  if (!h || !/\/data\/[^/]+\.js$/.test(u.pathname)) return true;
  return (await res.clone().text()).startsWith('/*' + h + '*/');
}
async function store(c, url, res){
  if (await sound(url, res)) await c.put(url, res);
}
/* 一覧の読み込み（<!--bc-list-->）と中身の印を除いたページ。これが同じなら、つながりが増えただけ */
const frame = (html) => html.replace(/<!--bc-list-->[\s\S]*?<!--\/bc-list-->/g, '').replace(/\?h=[0-9a-z]+/g, '');
/* 入れ替えたら 'data'（つながりが増えただけ）か 'app'。変わっていない・はじめて控えたときは '' */
async function take(page){
  const c = await caches.open(CACHE);
  const res = await fetch(page, { cache: 'no-store' });
  if (!res.ok) return '';
  const html = await res.clone().text();
  const before = await c.match(page);
  const old = before ? await before.text() : null;
  if (old === html) return '';
  /* 新しい版の部品をすべて揃えてから、ページを入れ替える（揃わないうちは古い版のまま）。base.js が読み込む一覧も */
  const parts = assetsOf(html, res.url);
  await fill(c, parts);
  await fill(c, await withLists(c, parts));
  await c.put(page, res);
  return old == null ? '' : frame(old) === frame(html) ? 'data' : 'app';
}
/* 使われなくなった一覧、同じ中身の古い版、多すぎる中身を捨てる */
async function tidy(){
  const c = await caches.open(CACHE), want = new Set();
  for (const p of PAGES){
    const href = new URL(p, self.location).href, r = await c.match(href);
    if (r) (await withLists(c, assetsOf(await r.text(), href))).forEach((u) => want.add(u));
  }
  const last = new Map(), have = new Set(), stale = new Map();
  for (const k of await c.keys()){
    const u = new URL(k.url);
    if (!/\/data\//.test(u.pathname)) continue;
    if (u.pathname.endsWith('.js')){
      if (want.has(k.url)) have.add(u.pathname);
      else { if (!stale.has(u.pathname)) stale.set(u.pathname, []); stale.get(u.pathname).push(k); }
      continue;
    }
    if (last.has(u.pathname)) await c.delete(last.get(u.pathname));
    last.set(u.pathname, k);
  }
  /* 使う版がまだ手元に無い一覧は、つながらないときのために前の版を一つだけ残す */
  for (const [p, ks] of stale) for (const k of have.has(p) ? ks : ks.slice(0, -1)) await c.delete(k);
  const posts = [...last].filter(([p]) => /\/data\/c\//.test(p));
  for (const [, k] of posts.slice(0, Math.max(0, posts.length - KEEP))) await c.delete(k);
}

self.addEventListener('install', (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(STATIC.map((u) => fetch(u).then((r) => r.ok && c.put(u, r)).catch(() => {})));
    await Promise.all(PAGES.map((p) => take(new URL(p, self.location).href).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

/* 裏で新しい版を確かめる。変わっていたら、開いているページに知らせる */
let checking = null;
function refresh(){
  if (checking) return checking;
  checking = (async () => {
    const got = [];
    for (const p of PAGES) got.push(await take(new URL(p, self.location).href).catch(() => ''));
    await tidy().catch(() => {});
    if (got.some(Boolean)) for (const cl of await self.clients.matchAll()) cl.postMessage({ type: 'bc-updated', data: !got.includes('app') });
  })().finally(() => { setTimeout(() => { checking = null; }, 15000); });
  return checking;
}
self.addEventListener('message', (ev) => { if (ev.data === 'bc-check') ev.waitUntil(refresh()); });

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const mine = url.origin === self.location.origin;
  const fonts = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!mine && !fonts) return;
  if (mine && url.pathname.endsWith('/sw.js')) return;

  if (req.mode === 'navigate'){
    /* ページは控えからすぐ。新しい版は裏で */
    ev.waitUntil(refresh());
    ev.respondWith((async () => {
      const page = new URL(url.pathname.endsWith('/') ? 'index.html' : url.pathname, url).href;
      return (await caches.match(page)) || fetch(req);
    })());
    return;
  }
  const keep = (res) => {
    if (res && res.ok && (res.type === 'basic' || res.type === 'cors')){
      const copy = res.clone();
      caches.open(CACHE).then((c) => store(c, req.url, copy)).catch(() => {});
    }
    return res;
  };
  /* ?v= の付いた CSS・JS、?h= の付いた一覧・中身は、版ごとに変わらないので控えのまま。
     それ以外（作品の絵・フォントなど）は控えをすぐ返し、裏で新しいものと入れ替える */
  const versioned = /[?&][vh]=/.test(url.search);
  const data = mine && /\/data\//.test(url.pathname);
  ev.respondWith((async () => {
    const hit = await caches.match(req);
    if (hit){
      if (!versioned) ev.waitUntil(fetch(req).then(keep).catch(() => {}));
      return hit;
    }
    try { return await fetch(req).then(keep); }
    catch (err){
      /* つながっていない：一覧・中身は、前の版の控えでも返す（何も出ないよりよい） */
      const old = data && await caches.match(req, { ignoreSearch: true });
      if (old) return old;
      throw err;
    }
  })());
});
