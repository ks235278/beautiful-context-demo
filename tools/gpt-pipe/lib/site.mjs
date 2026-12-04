// BC のデータ（docs/js/seed.js と docs/js/sources.js）を読み、GPT の下書きを一本足す。
// seed.js は手で書かれた JS なので、作品（W）と区間（BC_SEED）の閉じ括弧の直前に、同じ書き方で差し込む。
// 書いたあとはもう一度読み直して、壊れていないこと・足した区間が見えることを確かめる。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const KINDS = ['事実', 'ハブ', '似ている', '作者と作品'];
const PALETTE = ['#f2cf12', '#2f8f5b', '#c43f9a', '#3447c9', '#d2691e', '#d42b2b', '#b8792c'];
const AUTHOR_MARK = '\n  const AUTHOR = ';

export const pairKey = (a, b) => [a, b].sort().join('|');
export const normTitle = (s) => String(s || '').normalize('NFKC').toLowerCase()
  .replace(/[『』「」【】（）()［］\[\]〈〉《》"'“”‘’・･、。,.!?！？:：\s　-]/g, '');

function evalSeed(src) {
  const win = {};
  vm.runInNewContext(src.replace(AUTHOR_MARK, '\n  window.__W = W;' + AUTHOR_MARK), { window: win }, { timeout: 5000 });
  if (!win.__W || !Array.isArray(win.BC_SEED)) throw new Error('seed.js を読めませんでした（W と BC_SEED が見つからない）');
  return win;
}
function evalSources(src) {
  const win = {};
  vm.runInNewContext(src, { window: win }, { timeout: 5000 });
  if (!win.BC_SOURCES) throw new Error('sources.js を読めませんでした');
  return win.BC_SOURCES;
}

/* いまの BC を読む */
export function loadSite(repo) {
  const seedPath = path.join(repo, 'docs', 'js', 'seed.js');
  const sourcesPath = path.join(repo, 'docs', 'js', 'sources.js');
  const src = fs.readFileSync(seedPath, 'utf8');
  const srcSources = fs.readFileSync(sourcesPath, 'utf8');
  if (!src.includes(AUTHOR_MARK)) throw new Error('seed.js の形が想定と違います（const AUTHOR が見つからない）');
  const win = evalSeed(src);
  // 作品 → seed.js の中での呼び名（W.xxx か、先頭の定数 H2L など）
  const ref = new Map();
  for (const [k, w] of Object.entries(win.__W)) ref.set(w.slug, `W.${k}`);
  for (const m of src.matchAll(/^  const ([A-Z0-9_]+) = \{[\s\S]*?slug: '([^']+)'/gm)) if (!ref.has(m[2])) ref.set(m[2], m[1]);
  const works = new Map();
  for (const w of Object.values(win.__W)) works.set(w.slug, w);
  for (const e of win.BC_SEED) for (const w of [e.a, e.b]) if (!works.has(w.slug)) works.set(w.slug, w);
  const pairs = new Set();
  const slugs = new Set(Object.keys(win.BC_MOVED || {}));
  const routes = new Map();
  const lineUse = new Map();
  for (const e of win.BC_SEED) {
    pairs.add(pairKey(e.a.slug, e.b.slug));
    slugs.add(e.context.slug);
    const ln = e.context.line;
    if (ln) {
      if (e.context.routeName) routes.set(e.context.routeName, ln);
      const k = `${ln.shape}|${ln.color}`;
      lineUse.set(k, (lineUse.get(k) || 0) + 1);
    }
  }
  return {
    repo, src, srcSources, works, ref, pairs, slugs, routes, lineUse,
    seed: win.BC_SEED, sources: evalSources(srcSources),
    wkeys: new Set(Object.keys(win.__W)),
    maxOrder: Math.max(0, ...[...works.values()].map((w) => Number(w.order) || 0))
  };
}

/* 名前から、すでにある作品を探す（完全一致 → 片方がもう片方を含む、の順） */
/* 題の『』「」の中身（作品名そのもの）。無ければ題のまま。「宮沢賢治『銀河鉄道の夜』」→「銀河鉄道の夜」 */
const innerTitle = (t) => (String(t || '').match(/[『「]([^』」]+)[』」]/) || [])[1] || String(t || '');
export function findWork(site, name) {
  const n = normTitle(name);
  if (!n) return null;
  if (site.works.has(name)) return site.works.get(name);
  for (const w of site.works.values()) if (normTitle(w.title) === n) return w;
  /* 作品名どうしで比べる（題の頭の作者名では当てない：「宮沢賢治」で「宮沢賢治『銀河鉄道の夜』」を拾わない）。二つ以上当たれば決めない */
  const one = (test) => { let hit = null; for (const w of site.works.values()) if (test(normTitle(innerTitle(w.title)))) { if (hit) return undefined; hit = w; } return hit; };
  const exact = one((t) => t === n);
  if (exact !== null) return exact || null;
  return one((t) => t.length >= 2 && n.length >= 2 && (t.includes(n) || n.includes(t))) || null;
}

/* ---------- 書き足す ---------- */
const BS = String.fromCharCode(92), LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);   // 行区切りの文字は JS の文字列に生で入れられない
const q = (s) => "'" + String(s ?? '').replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, '\\n')
  .split(LS).join(BS + 'u2028').split(PS).join(BS + 'u2029') + "'";
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function workKey(site, slug, taken) {
  const camel = slug.split('-').filter(Boolean).map((p, i) => (i ? p[0].toUpperCase() + p.slice(1) : p)).join('');
  let k = 'g' + camel[0].toUpperCase() + camel.slice(1);
  k = k.replace(/[^A-Za-z0-9_$]/g, '');
  let n = 2, key = k;
  while (site.wkeys.has(key) || taken.has(key)) key = k + n++;
  taken.add(key);
  return key;
}

function workLiteral(key, w) {
  const lines = [
    `    ${key}: {`,
    `      title: ${q(w.title)}, type: ${q(w.type)}, year: ${q(w.year)}, creator: ${q(w.creator)},`,
    `      slug: ${q(w.slug)}, order: ${w.order}, image: ${q(w.image || '')},`
  ];
  if (w.credit) lines.push(`      credit: ${q(w.credit)},`, `      creditUrl: ${q(w.creditUrl || '')},`);
  lines.push(`      summary: ${q(w.summary)}`, '    }');
  return lines.join('\n');
}

function pickLine(site, routeName) {
  if (routeName && site.routes.has(routeName)) return site.routes.get(routeName);
  let best = null;
  for (const color of PALETTE) for (let shape = 0; shape < 4; shape++) {
    const n = site.lineUse.get(`${shape}|${color}`) || 0;
    if (!best || n < best.n) best = { shape, color, n };
  }
  return { shape: best.shape, color: best.color };
}

/* AI 編集者を BC_EDITORS に載せる（まだ無ければ）。サイトの /e/id/ に編集者のページができる */
function addEditor(src, win, ed) {
  if (!ed || (win.BC_EDITORS || []).some((x) => x.id === ed.id)) return src;
  const start = src.indexOf('window.BC_EDITORS = [');
  const end = src.indexOf('\n  ];', start);
  if (start < 0 || end < 0) throw new Error('seed.js：編集者の一覧（BC_EDITORS）の終わりが見つかりません');
  const lit = '    /* AI 編集者（gpt-pipe の editors.json）。書いた区間は context.author で結びつく */\n'
    + `    { id: ${q(ed.id)}, authors: [${q(ed.author)}], name: ${q(ed.name)}, mark: ${q(ed.mark)}, role: ${q(ed.role)},\n`
    + `      bio: ${q(ed.bio)} }`;
  return src.slice(0, end) + ',\n' + lit + src.slice(end);
}

/* d：check.mjs の normalizeDraft が返した形。{ a, b, context, sources }（a/b は { existing: slug } か新しい作品）
   editor：editors.json の一人（無ければ BC 編集部の「生成AI（初稿）」として書く） */
export function applyDraft(site, d, { now = new Date(), editor = null } = {}) {
  const taken = new Set();
  const newWorks = [];
  let order = site.maxOrder;
  const refOf = (w) => {
    if (w.existing) {
      const r = site.ref.get(w.existing);
      if (!r) throw new Error(`作品 ${w.existing} の呼び名が seed.js に見つかりません`);
      return r;
    }
    const key = workKey(site, w.slug, taken);
    newWorks.push(workLiteral(key, { ...w, order: ++order }));
    return `W.${key}`;
  };
  const aRef = refOf(d.a);
  const bRef = refOf(d.b);
  const c = d.context;
  const iso = now.toISOString();
  const line = pickLine(site, c.routeName);
  const bodyParts = [`<p><strong>${esc(c.lead)}</strong></p>`, ...c.paragraphs.map((p) => `<p>${esc(p)}</p>`)];
  const entry = [
    '    {',
    `      id: ${q('seed-' + c.slug)},`,
    `      createdAt: ${q(iso)},`,
    `      updatedAt: ${q(iso)},`,
    `      a: ${aRef},`,
    `      b: ${bRef},`,
    '      context: {',
    `        routeName: ${q(c.routeName)},`,
    "        label: 'CONTEXT',",
    `        kind: ${q(c.kind)},`,
    `        hub: ${q(c.hub)},`,
    `        score: [${c.score.join(', ')}],`,
    `        headline: ${q(c.headline)},`,
    `        slug: ${q(c.slug)},`,
    `        relation: ${q(c.relation)},`,
    `        leftStation: ${q(c.leftStation)},`,
    `        rightStation: ${q(c.rightStation)},`,
    `        author: ${editor ? q(editor.author) : 'AI'},`,
    "        review: 'ai',",
    "        aiUrl: '',",
    `        line: { shape: ${line.shape}, color: ${q(line.color)} },`,
    '        body:',
    bodyParts.map((p) => `          ${q(p)}`).join(' +\n'),
    '      }',
    '    }'
  ].join('\n');

  // 作品：W の閉じ括弧の直前
  let src = site.src;
  if (newWorks.length) {
    const wEnd = '\n    }\n  };\n' + AUTHOR_MARK;
    const i = src.indexOf(wEnd);
    if (i < 0 || src.indexOf(wEnd, i + 1) >= 0) throw new Error('seed.js：作品一覧（W）の終わりが見つかりません');
    src = src.slice(0, i) + '\n    },\n' + newWorks.join(',\n') + '\n  };\n' + AUTHOR_MARK + src.slice(i + wEnd.length);
  }
  // 編集者：BC_EDITORS の最後
  src = addEditor(src, evalSeed(src), editor);
  // 区間：BC_SEED の閉じ括弧の直前
  const start = src.indexOf('window.BC_SEED = [');
  const endMark = '\n    }\n  ];\n';
  const j = src.indexOf(endMark, start);
  if (start < 0 || j < 0) throw new Error('seed.js：区間の一覧（BC_SEED）の終わりが見つかりません');
  src = src.slice(0, j) + '\n    },\n\n' + entry + '\n  ];\n' + src.slice(j + endMark.length);

  // 出典：sources.js の最後
  let ss = site.srcSources;
  const sEnd = ss.lastIndexOf('\n ]\n};');
  if (sEnd < 0) throw new Error('sources.js の終わりが見つかりません');
  const arr = d.sources.map(({ title, site: where, url, primary }) => ({ title, site: where, url, primary: !!primary }));
  ss = ss.slice(0, sEnd) + '\n ],\n ' + JSON.stringify(c.slug) + ': ' + JSON.stringify(arr, null, 1).replace(/\n/g, '\n ') + '\n};' + ss.slice(sEnd + '\n ]\n};'.length);

  // 書いたものを読み直して確かめる
  const win = evalSeed(src);
  const got = win.BC_SEED.find((e) => e.context.slug === c.slug);
  if (!got || got.a.slug !== d.aSlug || got.b.slug !== d.bSlug) throw new Error('書き足した区間を読み直せませんでした');
  if (win.BC_SEED.length !== site.seed.length + 1) throw new Error('区間の数が合いません');
  if (editor && !(win.BC_EDITORS || []).some((x) => x.id === editor.id && x.authors.includes(got.context.author))) throw new Error('AI 編集者を結びつけられませんでした');
  const srcs = evalSources(ss);
  if (!Array.isArray(srcs[c.slug]) || srcs[c.slug].length !== arr.length) throw new Error('出典を読み直せませんでした');

  fs.writeFileSync(path.join(site.repo, 'docs', 'js', 'seed.js'), src);
  fs.writeFileSync(path.join(site.repo, 'docs', 'js', 'sources.js'), ss);
  return { slug: c.slug, newWorks: newWorks.length, line };
}

/* index / editor / manage の ?v= を一つ上げる（同じ版の CSS・JS を取り直させる） */
export function bumpVersion(repo) {
  // preview.html も（editor.html の中の見本。上げ忘れると、手元に残った古い seed.js を読み続ける）
  const files = ['index.html', 'editor.html', 'manage.html', 'preview.html'].map((f) => path.join(repo, 'docs', f));
  let v = 0;
  for (const f of files) for (const m of fs.readFileSync(f, 'utf8').matchAll(/\?v=(\d+)/g)) v = Math.max(v, Number(m[1]));
  if (!v) throw new Error('?v= が見つかりません');
  for (const f of files) fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/\?v=\d+/g, `?v=${v + 1}`));
  return v + 1;
}
