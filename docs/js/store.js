/* Beautiful Context — データストア（第3版）

   1件は、エディターが作る {a, b, context} に、運営のための情報を足したもの。

     status   : 'public'（公開） / 'private'（非公開・下書き） / 'hidden'（一時非表示）
                非公開は書き手が選ぶもの、一時非表示は運営が選ぶもの。
                どちらもストリーム・路線図・検索から消えるが、データは残る。
     reactions: 共感の数（初期値。この端末で押した分は liked に持つ）
     comments : [{ id, name, text, at, hidden }]

   サイトのつながり（見本）は、端末に写さない。開くときは一覧（data/list-*.js。札と路線に要るものだけ）を読み、
   本文・出典・絵の出典は、そのつながりを開くとき・次に読みそうなときに一本ずつ読む（load。data/c/<slug>.json）。
   元は seed.js と sources.js で、tools/build-data.mjs が書き出す。第2版までは全部を localStorage に写していて、
   つながりが増えるほど重くなり、三千本ほどで端末の上限（約 5MB）に当たるところだった（2026-12-11）。

   この端末の localStorage に入るのは、人ごとのものだけ：
     own      … ここで作ったもの・手を入れた見本（まるごと）
     patch    … 見本への書き込み（公開の状態・メモ・承認・この端末で書いたコメント）。id ごと
     removed  … 消した見本の id
     liked（共感）・authors（書き手ごとの表示状態）・ads（広告枠。手を入れるまでは null）・settings（標準から変えたものだけ）
   端末をまたいで持ち運ぶには、管理画面の書き出し／読み込みを使う。

   config.js の backend が 'supabase' のときは、人ごとのものだけを Supabase に送る（js/backend.js 経由）：
     共感 …… ログインしていれば reactions に。数は context_stats（サーバーの数に、まだ数に入っていない自分の分を足し引き）
     コメント …… ログインしていれば comments に（送ったらすぐ、だれにでも見える）
   ログインしていない・Supabase が止まっているときは、いままでどおりこの端末の中だけで動く（読むことはすべてできる）。 */
(() => {
  const KEY = 'beautiful-context-store-v3';
  /* 前の版の控え。見つけたら、人ごとのものだけを移す（adoptOld） */
  const V2 = 'beautiful-context-store-v2', V1 = 'beautiful-context-store-v1';
  /* Supabase の窓口（無い・'local' のときは null。いままでどおりの動き） */
  const B = window.BCBackend && window.BCBackend.enabled() ? window.BCBackend : null;

  const DEFAULT_SETTINGS = {
    brand: 'Beautiful Context',
    tagline: '言葉から、つながりを辿る',
    theme: 'charcoal',          /* 'charcoal' | 'white' */
    accent: '#ee8232',          /* 先生の構成図の橙 */
    adEvery: 2                  /* 何件ごとに広告枠を挟むか。0 で挟まない */
  };

  const slugify = (s) =>
    (s || '')
      .toString()
      .trim()
      .toLowerCase()
      .replace(/['’"『』「」]/g, '')
      .replace(/[^a-z0-9぀-ヿ一-龯]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60);

  const uid = (p) => (p || 'c') + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const clone = (v) => JSON.parse(JSON.stringify(v));

  function normalise(entry) {
    const e = clone(entry);
    e.id = e.id || uid();
    e.createdAt = e.createdAt || new Date().toISOString();
    e.updatedAt = e.updatedAt || e.createdAt;
    e.a = e.a || {};
    e.b = e.b || {};
    e.context = e.context || {};
    e.context.slug = e.context.slug || slugify(e.context.routeName) || e.id;
    e.context.author = e.context.author || '編集部';
    e.context.aiUrl = e.context.aiUrl || '';
    /* 参考・出典（コンテクストの末尾に出す） */
    if (!Array.isArray(e.context.sources)) e.context.sources = [];
    e.context.line = e.context.line || {};
    e.a.slug = e.a.slug || slugify(e.a.title);
    e.b.slug = e.b.slug || slugify(e.b.title);
    if (!['public', 'private', 'hidden'].includes(e.status)) e.status = 'public';
    e.note = e.note || '';
    e.reactions = +e.reactions || 0;
    e.comments = Array.isArray(e.comments) ? e.comments : [];
    return e;
  }

  /* ---------- 一度出した答えの控え ----------
     公開中の一覧・作品・路線は何度も聞かれる。顔ぶれか公開の状態が変わるまで、同じものを返す（何千本でも軽いまま） */
  const memo = new Map();
  const changed = () => memo.clear();
  const once = (k, make) => { posts(); if (!memo.has(k)) memo.set(k, make()); return memo.get(k); };

  /* ---------- サイトのつながり（見本） ----------
     一覧の一行から組み立てる。lite の印があるうちは本文・出典が無い：load() が同じ入れ物に足し、印を消す。
     作品は slug ごとに一つの入れ物を、みんなで使う */
  let site = null;          // { list, byId, works }
  const inner = (t) => (/『(.+?)』/.exec(t) || [])[1] || t;
  const put = (e) => { if (e && !site.byId.has(e.id)) { site.list.push(e); site.byId.set(e.id, e); } };
  function unpack(part) {
    part.w.forEach(([slug, title, type, year, creator, order, image, summary]) => {
      if (!site.works.has(slug)) site.works.set(slug, { slug, title, type, year, creator, order, image: image === 0 ? `img/works/${slug}.jpg` : image, summary });
    });
    part.c.forEach(([slug, id, two, at, routeName, headline, relation, kind, hub, author, left, right, review, score, chars, h, more = {}]) => {
      const [a, b] = (two || slug.split('--')).map((s) => site.works.get(s));
      if (!a || !b) return;          /* その作品の載った一覧が読めなかったとき */
      const when = new Date(at).toISOString(), station = (s, w) => (s === 0 ? w.title : s === 1 ? inner(w.title) : s);
      put({
        id: id || 'seed-' + slug, createdAt: when, updatedAt: more.updatedAt || when, status: more.status || 'public',
        note: '', reactions: more.reactions || 0, comments: [], a, b,
        context: {
          slug, routeName, label: more.label || 'CONTEXT', headline, relation, kind, hub, author: author || '編集部',
          leftStation: station(left, a), rightStation: station(right, b), review: review || undefined,
          score: typeof score === 'string' ? [...score].map(Number) : score || undefined, aiUrl: '', sources: [], line: {}
        },
        chars, h, lite: true
      });
    });
  }
  function base() {
    if (site) return site;
    site = { list: [], byId: new Map(), works: new Map() };
    (window.BC_LIST || []).forEach(unpack);
    if (window.BC_SEED) takeAll();                 /* 一覧を持たないページ（flow.html）・全部を読んだあと */
    /* 静的なページ（c/・w/）には、その一本の中身が入れてある（prerender）。開いた所で待たずに描ける */
    try {
      const j = JSON.parse(document.getElementById('bc-page').textContent);
      if (j.c) take(j.c);
      (j.w || []).forEach(([slug, credit, creditUrl]) => { const w = site.works.get(slug); if (w && w.credit === undefined) Object.assign(w, { credit, creditUrl }); });
    } catch (e) {}
    return site;
  }
  /* 一本分の中身を受け取る。一覧にあれば同じ入れ物に足し、無ければ（一覧より新しいつながり）一覧の最後に加える */
  function take(j) {
    if (!j || !j.id || !j.context || !j.a || !j.b) return;
    let e = site.byId.get(j.id);
    if (!e) {
      e = normalise(j);
      for (const k of ['a', 'b']) { if (!site.works.has(e[k].slug)) site.works.set(e[k].slug, e[k]); }
      put(e);
      changed();
      if (cache && cache.patch[e.id]) dress({ patch: { [e.id]: cache.patch[e.id] } });
    }
    for (const k of ['a', 'b']) {
      const w = site.works.get(j[k].slug);
      if (!w || (e.lite && e[k] !== w)) continue;
      for (const f of Object.keys(j[k])) if (w[f] === undefined) w[f] = j[k][f];
      if (w.credit === undefined) w.credit = '';
      e[k] = w;
    }
    if (!e.lite) return;
    const p = cache && cache.patch[e.id];
    Object.assign(e.context, clone(j.context), p && p.review ? { review: p.review, approvedAt: p.approvedAt } : null);
    delete e.lite;
  }
  const takeAll = () => (window.BC_SEED || []).forEach((s) => {
    const c = s.context || {}, src = Array.isArray(c.sources) && c.sources.length ? c.sources : (window.BC_SOURCES || {})[c.slug] || [];
    take(Object.assign({}, s, { context: Object.assign({}, c, { sources: src }) }));
  });

  /* ---------- この端末のもの ---------- */
  const empty = () => ({ version: 3, own: [], patch: {}, removed: [], liked: {}, authors: {}, ads: null, settings: {} });
  const obj = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});
  function tidy(v) {
    return {
      version: 3, own: (Array.isArray(v.own) ? v.own : []).map(normalise), patch: obj(v.patch), removed: Array.isArray(v.removed) ? v.removed : [],
      liked: obj(v.liked), authors: obj(v.authors), ads: Array.isArray(v.ads) ? v.ads : null, settings: obj(v.settings)
    };
  }
  function read(key, field) {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (v && Array.isArray(v[field])) return v;
    } catch (e) {}
    return null;
  }
  function write() {
    try {
      localStorage.setItem(KEY, JSON.stringify(ensure()));
      return true;
    } catch (e) {
      return false;
    }
  }
  /* 顔ぶれ・公開の状態が変わる書き込み（控えた答えも出し直す） */
  function commit() { changed(); return write(); }

  /* 見本への書き込み（patch）を、一覧のつながりに重ねる。別のタブで書き換えられたら、元に戻してから重ね直す */
  const before = new Map();
  function keep(e) {
    if (!before.has(e.id)) before.set(e.id, [e, { status: e.status, note: e.note, updatedAt: e.updatedAt, comments: [] }, { review: e.context.review, approvedAt: e.context.approvedAt }]);
  }
  function dress(data) {
    for (const [id, p] of Object.entries(data.patch)) {
      const e = base().byId.get(id);
      if (!e) continue;
      keep(e);
      for (const k of ['status', 'note', 'updatedAt', 'comments']) if (p[k] !== undefined) e[k] = p[k];
      for (const k of ['review', 'approvedAt']) if (p[k] !== undefined) e.context[k] = p[k];
    }
  }
  function undress() {
    before.forEach(([e, x, c]) => { Object.assign(e, x); Object.assign(e.context, c); });
    before.clear();
  }
  /* つながりに書き込んで残す。ここで作ったものはそのまま、見本と DB のものは patch に */
  function jot(e, fields, inContext) {
    const data = ensure(), mine = data.own.includes(e);
    if (!mine) keep(e);
    Object.assign(e, fields);
    Object.assign(e.context, inContext);
    if (!mine) data.patch[e.id] = Object.assign(data.patch[e.id] || {}, fields, inContext);
    return write();
  }

  let cache = null;
  function ensure() {
    if (cache) return cache;
    const now = read(KEY, 'own'), data = tidy(now || empty());
    cache = data;
    /* 前の版の控え。第1版は、第2版へ移していない端末のものだけ。一覧が一つも読めなかったときは、見分けがつかないので次に回す */
    const v2 = read(V2, 'entries'), old = v2 || (now ? null : read(V1, 'entries'));
    if (old && base().list.length) {
      adoptOld(data, old, !!now);
      if (write()) { if (v2) forget(V2); }
      else if (v2) {
        /* 前の版の控えで端末の置き場がいっぱいのとき：先に空けてから書く。それでも書けなければ戻す */
        const raw = localStorage.getItem(V2);
        forget(V2);
        if (!write()) try { localStorage.setItem(V2, raw); } catch (e) {}
      }
    }
    dress(data);
    return data;
  }
  function forget(key) { try { localStorage.removeItem(key); } catch (e) {} }

  /* 前の版の控えから移す。見本の写しは捨て、ここで作ったもの・手を入れたもの・書いたコメント・共感だけを受け取る。
     again：もう移したあと（前の版のまま開いていたタブが、控えを書き直したとき）。設定は二度目からは受け取らない */
  function adoptOld(data, old, again) {
    const known = base().byId, were = new Set(old.seedIds || []);
    const join = (to, from) => { const have = new Set(to.map((c) => c.id)); return to.concat(from.filter((c) => !have.has(c.id))); };
    old.entries.forEach((raw) => {
      const e = normalise(raw);
      /* 見本のまま（保存したことがない）。見本から外したもの（前の版の一覧にだけある）も、手を付けていなければここで消える */
      if (e.updatedAt === e.createdAt && (known.has(e.id) || were.has(e.id))) {
        if (e.comments.length) { const p = data.patch[e.id] || (data.patch[e.id] = {}); p.comments = join(p.comments || [], e.comments); }
        return;
      }
      const i = data.own.findIndex((x) => x.id === e.id);
      if (i < 0) data.own.push(e);
      else {
        const [newer, older] = data.own[i].updatedAt < e.updatedAt ? [e, data.own[i]] : [data.own[i], e];
        newer.comments = join(newer.comments, older.comments);
        data.own[i] = newer;
      }
    });
    (old.removedSeeds || []).forEach((id) => { if (!data.removed.includes(id)) data.removed.push(id); });
    Object.assign(data.liked, obj(old.liked));
    if (again) return data;
    data.authors = obj(old.authors);
    if (Array.isArray(old.ads) && JSON.stringify(old.ads) !== JSON.stringify(window.BC_SEED_ADS || [])) data.ads = old.ads;
    const s = obj(old.settings);
    /* 橙の前の既定値は、先生の構成図の色に合わせ直す */
    Object.keys(s).forEach((k) => { if (s[k] !== DEFAULT_SETTINGS[k] && !(k === 'accent' && s[k] === '#d9761f')) data.settings[k] = s[k]; });
    return data;
  }

  /* 編集者が DB に書いたもの（BCBackend.posts：公開中の、見本でないもの）を、見本・この端末のものに重ねる。
     id か slug が同じなら、見本・端末のほうが勝つ（DB のものは出さない）。端末には書かない（DB が持ち主）。
     ネットが無い・Supabase を使わない（?static=1）ときは、控えの分か、見本だけ */
  let remote = { ver: -1, src: null, list: [] };
  function posts() {
    if (!B || !B.posts) return remote.list;
    const ver = B.postsVer(), src = B.posts();
    if (remote.ver !== ver || remote.src !== src) {
      const patch = ensure().patch;
      remote = { ver, src, list: src.map(normalise) };
      remote.list.forEach((e) => { const p = patch[e.id]; if (p && p.comments) e.comments = p.comments; });
      changed();
    }
    return remote.list;
  }
  /* 見本とこの端末のもの。手を入れた見本は同じ位置に、ここで作ったものは後ろに */
  const local = () => once('local', () => {
    const data = ensure(), gone = new Set(data.removed), own = new Map(data.own.map((e) => [e.id, e])), out = [];
    base().list.forEach((s) => {
      const e = own.get(s.id);
      if (!e) { if (!gone.has(s.id)) out.push(s); return; }
      /* 手を入れた見本は本文を残し、型・ハブ・四軸だけを補う */
      ['kind', 'hub', 'score'].forEach((k) => { if (e.context[k] == null && s.context[k] != null) e.context[k] = s.context[k]; });
      out.push(e); own.delete(s.id);
    });
    own.forEach((e) => out.push(e));
    /* 先生のタイトル一覧の並び（UniverseIt! の並びと、つながりの路線の順） */
    data.own.forEach((e) => [e.a, e.b].forEach((w) => { const n = site.works.get(w.slug); if (n && w.order == null && n.order != null) w.order = n.order; }));
    return out;
  });
  const entries = () => once('entries', () => {
    const here = local(), there = posts();
    if (!there.length) return here;
    const ids = new Set(), slugs = new Set();
    here.forEach((e) => { ids.add(e.id); slugs.add(e.context.slug); });
    return here.concat(there.filter((e) => !ids.has(e.id) && !slugs.has(e.context.slug)));
  });
  const index = () => once('index', () => {
    const byId = new Map(), bySlug = new Map();
    entries().forEach((e) => { if (!byId.has(e.id)) byId.set(e.id, e); if (!bySlug.has(e.context.slug)) bySlug.set(e.context.slug, e); });
    return { byId, bySlug };
  });

  /* 別のタブ（エディターや管理画面）で書き換えられたら読み直す */
  window.addEventListener('storage', (ev) => {
    if (ev.key !== KEY && ev.key !== null) return;
    undress(); cache = null; remote.ver = -1; changed();
  });

  /* 本文の HTML から文字だけを取り出す。DOMParser の文書は画像も
     読み込まず script も走らせないので、読み込んだファイルに何が
     混ざっていても安全に数えられる。 */
  const parser = new DOMParser();
  const plain = (html) =>
    (parser.parseFromString(String(html || ''), 'text/html').body.textContent || '')
      .replace(/\s+/g, ' ').trim();

  function readingMinutes(html) {
    return Math.max(1, Math.ceil(plain(html).length / 500));
  }

  const byNewest = (x, y) => (x.createdAt < y.createdAt ? 1 : x.createdAt > y.createdAt ? -1 : 0);
  const all = () => once('all', () => entries().slice().sort(byNewest));
  const visible = () => once('visible', () => { const a = ensure().authors; return all().filter((e) => e.status === 'public' && a[e.context.author] !== 'hidden'); });
  function worksOf(list) {
    const map = new Map();
    list.forEach((e) => {
      ['a', 'b'].forEach((side) => {
        const w = e[side];
        if (!w || !w.title) return;
        const key = w.slug || slugify(w.title);
        if (!map.has(key)) map.set(key, { work: w, slug: key, contexts: [] });
        const hit = map.get(key);
        if (!hit.work.image && w.image) hit.work = w;
        hit.contexts.push({ entry: e, side });
      });
    });
    return map;
  }
  const works = () => once('works', () => worksOf(visible()));
  /* 先生のタイトル一覧（Excel）の並び。order を持たない作品は後ろへ */
  const byOrder = (a, b) => (+a.work.order || 9999) - (+b.work.order || 9999) || String(a.work.title).localeCompare(String(b.work.title), 'ja');
  /* 作品を駅、公開中のコンテクストを区間とする網。at：一覧の順での位置、next：隣の駅（新しい区間の順）、ways：隣の駅（一覧の順） */
  const net = () => once('net', () => {
    const list = [...works().values()].sort(byOrder), at = new Map(list.map((h, i) => [h.slug, i]));
    const next = new Map(), ways = new Map(list.map((h) => [h.slug, []]));
    const near = (s) => { if (!next.has(s)) next.set(s, []); return next.get(s); };
    visible().forEach((e) => {
      const a = e.a.slug, b = e.b.slug;
      near(a).push({ slug: b, work: e.b, entry: e });
      if (a === b) return;
      near(b).push({ slug: a, work: e.a, entry: e });
      if (!ways.has(a) || !ways.has(b)) return;
      ways.get(a).push({ slug: b, entry: e });
      ways.get(b).push({ slug: a, entry: e });
    });
    ways.forEach((l) => l.sort((x, y) => at.get(x.slug) - at.get(y.slug)));
    return { list, at, next, ways };
  });
  const trail = () => once('trail', () => {
    const order = new Map([...works().values()].map((h) => [h.slug, +h.work.order || 9999]));
    const rank = (e) => { const x = order.get(e.a.slug) || 9999, y = order.get(e.b.slug) || 9999; return x < y ? [x, y] : [y, x]; };
    const list = visible().map((e) => ({ e, r: rank(e) }))
      .sort((x, y) => x.r[0] - y.r[0] || x.r[1] - y.r[1] || (x.e.context.slug < y.e.context.slug ? -1 : 1))
      .map((x) => x.e);
    /* 駅ごとの、そこから延びる区間。前から順に使い、使った分は飛ばす（pos：次に見るところ） */
    const lines = new Map(), used = new Set(), out = [], path = [];
    const line = (s) => { if (!lines.has(s)) lines.set(s, { list: [], pos: 0 }); return lines.get(s); };
    list.forEach((e) => { line(e.a.slug).list.push(e); if (e.b.slug !== e.a.slug) line(e.b.slug).list.push(e); });
    const open = (l) => { while (l.pos < l.list.length && used.has(l.list[l.pos])) l.pos++; return l.list[l.pos] || null; };
    const whole = { list, pos: 0 };
    while (out.length < list.length) {
      let at = path[path.length - 1], e = at ? open(line(at)) : null, from = null, jump = false;
      /* 遡る。もう延びる区間の無い駅は、あとで増えることはないので、道から外していく */
      if (!e) {
        while (path.length && !open(line(path[path.length - 1]))) path.pop();
        if (path.length) { at = from = path[path.length - 1]; e = open(line(at)); }
      }
      if (!e) { e = open(whole); at = null; jump = out.length > 0; }
      used.add(e);
      const exit = e.b.slug === at && e.a.slug !== at ? 'a' : 'b';
      out.push({ entry: e, exit, from, jump, n: out.length + 1 });
      if (!at) path.push(e[exit === 'a' ? 'b' : 'a'].slug);
      path.push(e[exit].slug);
    }
    return out;
  });
  const editors = () => once('editors', () => {
    const map = new Map();
    visible().forEach((e) => {
      const ed = Store.editorOf(e);
      if (!map.has(ed.id)) map.set(ed.id, Object.assign({}, ed, { count: 0 }));
      map.get(ed.id).count++;
    });
    return [...map.values()].sort((a, b) => b.count - a.count);
  });
  /* 編集者ごとの、公開中の自分のつながり（新しい順） */
  const written = () => once('written', () => {
    const map = new Map();
    visible().forEach((e) => { const id = Store.editorOf(e).id; if (!map.has(id)) map.set(id, []); map.get(id).push(e); });
    return map;
  });

  /* ---------- 中身を読む ---------- */
  /* 無いもの（404）は null、つながらないときは例外 */
  const get = (url) => fetch(url).then((r) => {
    if (r.status === 404) return null;
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return r.json();
  });
  const script = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => no(new Error(src));
    document.head.appendChild(s);
  });
  const going = new Map();
  /* 同じものを二度取りに行かない。だめだったものは、次に聞かれたときにもう一度 */
  const single = (k, make, again) => {
    if (!going.has(k)) going.set(k, make().finally(() => { if (again) going.delete(k); }).catch((e) => { going.delete(k); throw e; }));
    return going.get(k);
  };
  const texts = new Map();       // 本文の字（「言葉で辿る」で本文の中まで探すとき。loadText）
  const hay = new WeakMap();     // 探すための文字：[題や説明, 本文（読めてから）]

  const Store = {
    KEY,
    slugify,
    uid,
    readingMinutes,
    plain,
    DEFAULT_SETTINGS,

    /* ---------- コンテクスト ---------- */
    all() {
      return all().slice();
    },

    /* 読者に見えるもの。公開中で、書き手も止められていないもの */
    visible() {
      return visible().slice();
    },

    isVisible(e) {
      return !!e && e.status === 'public' && ensure().authors[e.context.author] !== 'hidden';
    },

    byContextSlug(slug) {
      const { bySlug } = index();
      /* 組み直して名前の変わった区間は、古い名前でも新しい区間を返す（移った先がまた移っていたら、たどる。prerender と同じ） */
      let s = slug;
      for (let i = 0; i < 10 && !bySlug.has(s) && window.BC_MOVED && window.BC_MOVED[s]; i++) s = window.BC_MOVED[s];
      return bySlug.get(s) || null;
    },

    byId(id) {
      return index().byId.get(id) || null;
    },

    /* ---------- 中身を読む ----------
       一覧のつながり（e.lite）には本文・出典が無い。load が読んで同じオブジェクトに足す。
       一覧にない slug（この端末の一覧より新しいつながり）も、あれば読んで一覧に加える。無ければ null、つながらなければ例外 */
    load(slug) {
      const e = this.byContextSlug(slug);
      if (e && !e.lite) return Promise.resolve(e);
      const s = e ? e.context.slug : slug;
      return single('c/' + s, () => get(`data/c/${encodeURIComponent(s)}.json${e ? '?h=' + e.h : ''}`).then(take), true)
        .then(() => { const now = this.byContextSlug(slug); return now && !now.lite ? now : null; });
    },
    /* 作品ページの絵の出典（credit）も一覧に無い。その作品のつながりを一本読めば入る。読んだら true */
    loadWork(slug) {
      const hit = works().get(slug) || worksOf(all()).get(slug);
      if (!hit || hit.work.credit !== undefined) return Promise.resolve(false);
      const c = hit.contexts.find((x) => x.entry.lite && x.entry[x.side] === hit.work);
      return c ? this.load(c.entry.context.slug).then(() => true) : Promise.resolve(false);
    },
    /* 本文の字（「言葉で辿る」で、本文の中まで探すとき） */
    loadText() {
      return single('text', () => Promise.all(((window.BC_DATA || {}).text || []).map(get))
        .then((parts) => { parts.forEach((p) => (p || []).forEach(([s, t]) => texts.set(s, t))); }));
    },
    textReady() { return !!texts.size || !((window.BC_DATA || {}).text || []).length; },
    /* すべての作品の、絵の出典（「画像の出典」のページ） */
    loadCredits() {
      const url = (window.BC_DATA || {}).credits;
      return single('credits', () => (url ? get(url) : Promise.resolve([]))
        .then((rows) => { (rows || []).forEach(([s, , credit, creditUrl]) => { const w = base().works.get(s); if (w && !w.credit) Object.assign(w, { credit, creditUrl }); }); }));
    },
    /* 全部の中身（つながり一覧の書き出し・prerender） */
    loadAll() {
      return single('all', () => ((window.BC_DATA || {}).seed || []).reduce((p, src) => p.then(() => script(src)), Promise.resolve())
        .then(() => { base(); takeAll(); changed(); }));
    },
    /* 本文の字数（読む時間は、ここから出す）。一覧にも入れてあるので、本文を読む前も後も同じ */
    chars(e) {
      return e.lite ? e.chars : plain(e.context.body).length;
    },

    save(entry) {
      const data = ensure();
      const e = normalise(entry);
      e.updatedAt = new Date().toISOString();

      let slug = e.context.slug;
      if (local().some((x) => x.context.slug === slug && x.id !== e.id)) slug = slug + '-' + Math.random().toString(36).slice(2, 5);
      e.context.slug = slug;

      const prev = local().find((x) => x.id === e.id);
      if (prev) {
        /* 編集画面が持っていない運営の情報は引き継ぐ */
        e.comments = entry.comments ? e.comments : prev.comments;
        e.reactions = entry.reactions != null ? e.reactions : prev.reactions;
        e.createdAt = prev.createdAt;
      }
      const i = data.own.findIndex((x) => x.id === e.id);
      if (i >= 0) data.own[i] = e; else data.own.push(e);
      delete data.patch[e.id];
      return commit() ? e : null;
    },

    remove(id) {
      const data = ensure();
      data.own = data.own.filter((e) => e.id !== id);
      delete data.patch[id];
      /* 消した見本は、見本が増えたときにも戻さない */
      if (base().byId.has(id) && !data.removed.includes(id)) data.removed.push(id);
      commit();
    },

    /* 生成AIの初稿を、編集者が確かめて通す（AGM） */
    approve(id) {
      const e = this.byId(id);
      if (!e) return null;
      const now = new Date().toISOString();
      jot(e, { updatedAt: now }, { review: 'approved', approvedAt: now });
      changed();
      return e;
    },

    setStatus(id, status, note) {
      const e = this.byId(id);
      if (!e) return null;
      jot(e, Object.assign({ status, updatedAt: new Date().toISOString() }, note != null ? { note } : null));
      changed();
      return e;
    },

    /* 同じ作品をルーツに持つ、ほかのコンテクスト */
    related(e) {
      if (!e) return [];
      const mine = new Set([e.a.slug, e.b.slug]);
      return visible().filter((x) => x.id !== e.id && (mine.has(x.a.slug) || mine.has(x.b.slug)));
    },

    /* ---------- 作品（駅） ---------- */
    works(list) {
      return [...(list ? worksOf(list) : works()).values()];
    },

    workBySlug(slug) {
      return works().get(slug) || null;
    },

    byOrder,

    /* ---------- つながりの網 ----------
       作品を駅、公開中のコンテクストを区間とする網。 */
    neighbors(slug) {
      return (net().next.get(slug) || []).slice();
    },

    /* つながりの路線（フィード）。選んだ作品から、区間でつながる作品を
       枝分かれの順に辿る（深さ優先。同じ枝の中は先生の一覧の順）。
         A ─ B
         ├ C ─ D
         │ ├ E
         │ └ F
         └ G ─ H …
       路線が尽きたら、先生の一覧の順で次の、まだ通っていない作品から
       別の路線として続ける。すべての駅を一度ずつ通る。 */
    /* skipId：いま読んでいる区間。その先の路線を出すとき、来た道（同じ区間）は通らない */
    feed(startSlug, skipId) {
      const { list, at, ways } = net();
      const seen = new Set(), out = [];
      const walk = (root, line) => {
        const stack = [{ slug: root, parent: null, entry: null, depth: 0 }];
        while (stack.length) {
          const n = stack.pop();
          if (seen.has(n.slug)) continue;
          seen.add(n.slug);
          const prev = out[out.length - 1];
          out.push({ slug: n.slug, work: list[at.get(n.slug)].work, parent: n.parent, entry: n.entry, depth: n.depth,
                     line, branch: !!(n.parent && prev && prev.slug !== n.parent) });
          const kids = ways.get(n.slug).filter((k) => k.entry.id !== skipId && !seen.has(k.slug));
          for (let i = kids.length - 1; i >= 0; i--) stack.push({ slug: kids[i].slug, parent: n.slug, entry: kids[i].entry, depth: n.depth + 1 });
        }
      };
      if (!at.has(startSlug)) return out;
      let line = 0;
      walk(startSlug, line);
      const start = at.get(startSlug);
      for (let k = 1; k <= list.length; k++) {
        const h = list[(start + k) % list.length];
        if (!seen.has(h.slug)) walk(h.slug, ++line);
      }
      return out;
    },

    /* つながりを辿る順（BC修正要望 2026.10.22）。すべての区間を一本の道に並べる。
       区間を読んだら、その先の駅（片側のページ）に立ち、その駅から延びる、まだ通っていない区間へ。
       延びる区間がなければ、通ってきた駅を新しい順に遡り、まだ延びる区間のある駅から分かれる（from）。
       どの駅からも延びなければ、先生の一覧の順で、まだ通っていない次の区間へ乗り換える（jump）。
       「一覧」もこの順に並べるので、辿って読んだものを、一覧の同じ位置で見つけられる。
       exit：区間を読んだあとに立つ駅（'a' か 'b'）。来た駅と反対の側。n：道の上の番号（1 から） */
    trail() {
      return trail().slice();
    },

    /* ---------- 共感・コメント ---------- */
    liked(id) {
      return !!ensure().liked[id];
    },

    /* サーバーの数（context_stats）があれば、そこに入っていない自分の分だけを足し引きする（二重に足さない） */
    reactionCount(e) {
      const mine = !!(e && ensure().liked[e.id]);
      const srv = B && e ? B.reactions(e) : null;
      if (srv == null) return (e ? e.reactions : 0) + (mine ? 1 : 0);
      return Math.max(0, srv + (mine ? 1 : 0) - (B.likedOnServer(e) ? 1 : 0));
    },

    react(id) {
      const data = ensure();
      if (data.liked[id]) delete data.liked[id];
      else data.liked[id] = true;
      write();
      const e = this.byId(id);
      /* ログインしていれば裏で送る（送れなければ outbox に残る）。していなければ、ログインしたときに送る */
      if (B && B.me() && e) B.react(e, !!data.liked[id]);
      return { liked: !!data.liked[id], count: this.reactionCount(e) };
    },

    /* 読者に見えるコメント：隠されていないもの。
       Supabase では、サーバーの公開中のコメントを足す（控えを同期で返し、古ければ裏で読み直す） */
    visibleComments(e) {
      const here = (e && e.comments ? e.comments : []).filter((c) => !c.hidden);
      const srv = B && e ? B.comments(e) : null;
      const all = srv ? here.concat(srv.filter((c) => !c.hidden)) : here;
      /* 読者が「表示しない」にした人のコメントは外す（js/social.js。その人の画面だけ） */
      const So = window.BCSocial;
      return So && So.mutedCount && So.mutedCount() ? all.filter((c) => !So.isMuted(c.uid)) : all;
    },
    /* 「表示しない」にした人のコメントが、このつながりに何件あるか（コメント欄に一行で知らせ、戻せるようにする） */
    mutedComments(e) {
      const So = window.BCSocial;
      if (!So || !So.mutedCount || !So.mutedCount() || !e) return 0;
      const srv = B ? B.comments(e) || [] : [];
      return (e.comments || []).concat(srv).filter((c) => !c.hidden && So.isMuted(c.uid)).length;
    },

    /* 書いた本人にだけ見せる、まだサーバーに届いていないコメント（「送信中」） */
    myPendingComments(e, uid) {
      return B && uid && e ? B.outComments(e) : [];
    },

    /* この端末にあるコメントをすべて、新しい順に（運営者メニュー） */
    allComments() {
      const out = [];
      entries().forEach((e) => e.comments.forEach((c) => out.push({ entry: e, comment: c })));
      return out.sort((x, y) => (x.comment.at < y.comment.at ? 1 : -1));
    },

    /* 送ったら、すぐに表示する。問題のあるものは、あとから setCommentHidden で止める */
    addComment(id, c) {
      const e = this.byId(id);
      const text = (c.text || '').trim();
      if (!e || !text) return null;
      /* Supabase にログインしていれば、サーバーへ（表示名と書いた人はサーバーが入れる）。この端末には書かない */
      if (B && B.me()) return B.addComment(e, text);
      const item = {
        id: uid('m'),
        uid: c.uid || '',
        name: (c.name || '').trim().slice(0, 30) || '匿名',
        text: text.slice(0, 600),
        at: new Date().toISOString(),
        hidden: false
      };
      jot(e, { comments: e.comments.concat(item) });
      return item;
    },

    setCommentHidden(id, cid, hidden) {
      const e = this.byId(id);
      const c = e && e.comments.find((x) => x.id === cid);
      if (!c) return;
      c.hidden = !!hidden;
      jot(e, { comments: e.comments });
    },

    removeComment(id, cid) {
      const e = this.byId(id);
      if (!e) return;
      jot(e, { comments: e.comments.filter((x) => x.id !== cid) });
    },

    /* ---------- 編集者 ----------
       コンテクストの書き手（context.author）を、名前とプロフィールを持つ編集者に結びつける */
    editorOf(e) {
      const name = e && e.context ? e.context.author : '';
      /* DB に書いたもの：書いた編集者の id（editor_id）で結ぶ。名前が見本の書き手と同じでも取り違えない */
      const eid = e && e.context ? e.context.editorId : '';
      if (eid) {
        const hit = (window.BC_EDITORS || []).find((ed) => ed.id === eid) || (B && B.people ? B.people().find((p) => p.id === eid) : null);
        if (hit) return hit;
        return { id: eid, authors: [name], name: name || '編集部', role: 'EDITOR', bio: '' };
      }
      const known = (window.BC_EDITORS || []).find((ed) => ed.authors.includes(name));
      if (known) return known;
      let h = 0; for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) | 0;
      return { id: 'w' + Math.abs(h).toString(36), authors: [name], name: name || '編集部', role: 'EDITOR', bio: '' };
    },

    /* 公開中のコンテクストを持つ編集者。持っている本数の多い順 */
    editors() {
      return editors().slice();
    },

    editorById(id) {
      /* まだ何も公開していない編集者も、自分のページ（e/<id>/）を持つ：BC_EDITORS（seed.js）に名前のある編集者（AI 編集者など）と、
         DB で人に結びついた編集者 */
      const seedEd = (window.BC_EDITORS || []).find((ed) => ed.id === id);
      return editors().find((ed) => ed.id === id) ||
        (seedEd ? Object.assign({}, seedEd, { count: 0 }) : null) ||
        (B && B.people ? (B.people().filter((p) => p.id === id).map((p) => Object.assign({}, p, { count: 0 }))[0] || null) : null);
    },

    /* その編集者のつながり：自分が書いたもの（書き手）と、ほかの人の区間から選んだもの（picks：区間の slug） */
    byEditor(id) {
      return once('by/' + id, () => {
        const ed = (window.BC_EDITORS || []).find((x) => x.id === id);
        const picks = new Set((ed && ed.picks) || []);
        if (!picks.size) return written().get(id) || [];
        return visible().filter((e) => this.editorOf(e).id === id || picks.has(e.context.slug));
      }).slice();
    },

    /* 編集者の「今日の一本」。日付（day：'2026-12-11' の形、0 は付けない）で決まり、同じ日はどの端末でも同じものになる。
       今日のうちに増えたものは、明日から候補に入る（一日に何十本も増えるので、入れると開くたびに今日の一本が変わってしまう） */
    todayPick(id, day) {
      return once(`today/${id}/${day}`, () => {
        const [y, m, d] = day.split('-').map(Number), start = new Date(y, m - 1, d).getTime();
        const every = this.byEditor(id).sort((a, b) => (a.id < b.id ? -1 : 1)), old = every.filter((e) => Date.parse(e.createdAt) < start);
        const all = old.length ? old : every;
        /* 編集者に候補（seed.js の todayPool）があれば、その中から。公開中のものが一つも無ければ、これまでどおり全部から */
        const ed = this.editorById(id), pool = ed && ed.todayPool ? all.filter((e) => ed.todayPool.includes(e.id)) : [];
        const list = pool.length ? pool : all;
        if (!list.length) return null;
        let h = 0; for (const ch of id + '|' + day) h = (h * 31 + ch.charCodeAt(0)) | 0;
        return list[Math.abs(h) % list.length];
      });
    },

    /* ---------- 書き手 ---------- */
    authors() {
      const data = ensure();
      const map = new Map();
      local().forEach((e) => {
        const n = e.context.author;
        if (!map.has(n)) map.set(n, { name: n, count: 0, status: data.authors[n] || 'public' });
        map.get(n).count++;
      });
      return [...map.values()];
    },

    setAuthorStatus(name, status) {
      const data = ensure();
      if (status === 'public') delete data.authors[name];
      else data.authors[name] = status;
      commit();
    },

    /* ---------- 検索 ---------- */
    search(q) {
      const words = (q || '').toLowerCase().split(/[\s　#＃]+/).filter(Boolean);
      if (!words.length) return { contexts: [], works: [] };
      /* 題・見出し・関係・作品の説明で見つかったものを先に、本文の中だけで見つかったものを後に。
         本文の字は loadText を読むまで探せないが、あとから読めても、先に出したものの並びは変わらない */
      const of = (e) => {
        let h = hay.get(e);
        if (!h) hay.set(e, h = [[e.context.routeName, e.context.headline, e.context.relation, e.context.hub, e.context.kind,
          e.a.title, e.a.type, e.a.creator, e.a.summary, e.b.title, e.b.type, e.b.creator, e.b.summary].join(' ').toLowerCase(), null]);
        return h;
      };
      const inText = (e, h) => {
        if (h[1] == null && (!e.lite || texts.size)) h[1] = (e.lite ? texts.get(e.context.slug) || '' : plain(e.context.body)).toLowerCase();
        return h[1] || '';
      };
      const contexts = [], deep = [];
      visible().forEach((e) => {
        const h = of(e), rest = words.filter((w) => !h[0].includes(w));
        if (!rest.length) contexts.push(e);
        else { const t = inText(e, h); if (rest.every((w) => t.includes(w))) deep.push(e); }
      });
      contexts.push(...deep);
      const found = this.works().filter(({ work: w }) => {
        const h = [w.title, w.type, w.creator, w.summary, w.year].join(' ').toLowerCase();
        return words.every((x) => h.includes(x));
      });
      return { contexts, works: found };
    },

    /* ---------- 広告枠 ---------- */
    ads() {
      return ensure().ads || once('ads', () => clone(window.BC_SEED_ADS || []));
    },

    activeAds() {
      return this.ads().filter((a) => a.active);
    },

    saveAd(ad) {
      const data = ensure();
      data.ads = this.ads();
      const a = Object.assign({ id: uid('ad'), title: '', sub: '', image: '', url: '', active: true }, ad);
      const i = data.ads.findIndex((x) => x.id === a.id);
      if (i >= 0) data.ads[i] = a;
      else data.ads.push(a);
      return commit() ? a : null;
    },

    removeAd(id) {
      ensure().ads = this.ads().filter((a) => a.id !== id);
      commit();
    },

    /* ---------- 設定 ---------- */
    settings() {
      return Object.assign({}, DEFAULT_SETTINGS, ensure().settings);
    },

    saveSettings(patch) {
      const data = ensure();
      data.settings = Object.assign(data.settings, patch);
      return commit();
    },

    /* ---------- 持ち運び ----------
       サイトのつながりは入らない（どの端末でも、サイトから読む）。第2版までの書き出し（entries）も読める */
    exportJSON() {
      return JSON.stringify(ensure(), null, 2);
    },

    importJSON(text) {
      const v = JSON.parse(text);
      if (!v || !(Array.isArray(v.own) || Array.isArray(v.entries))) throw new Error('Beautiful Context の書き出しファイルではありません');
      const was = ensure();
      undress();
      cache = Array.isArray(v.own) ? tidy(v) : adoptOld(empty(), v);
      dress(cache);
      if (commit()) return true;
      undress(); cache = was; dress(was); changed();
      throw new Error('この端末に保存できませんでした（容量が足りません）');
    },

    reset() {
      undress();
      cache = empty();
      forget(V2); forget(V1);
      commit();
      return cache;
    },

    usage() {
      try { return (localStorage.getItem(KEY) || '').length * 2; } catch (e) { return 0; }
    }
  };

  window.BCStore = Store;

  if (B) {
    /* ログインの前にこの端末で押した共感（ログインしたときにサーバーへ送る） */
    B.provide('liked', () => Object.keys(ensure().liked).map((id) => Store.byId(id)).filter(Boolean));
    /* ログイン：サーバーにある自分の共感に揃える。ログアウト：共用の端末に残さない */
    B.on('auth', (ev) => {
      const data = ensure();
      if (ev.event === 'out') data.liked = {};
      else {
        const l = B.myLiked();
        if (!l) return;
        data.liked = {};
        l.forEach((id) => { data.liked[id] = true; });
      }
      commit();
    });
  }
})();
