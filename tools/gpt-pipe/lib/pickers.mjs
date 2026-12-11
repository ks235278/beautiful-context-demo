// AI 編集者 5 人の「選び方」。GPT を使わない、ただの計算。BC にある作品と、すでにある区間（線）だけを見る。
// どの選び方も「まだ線のない二つの作品」に点をつけて返す。GPT には、選ばれた二つと、選んだ手がかり（why）だけを渡す。
// （GPT に作品の一覧を丸ごと渡して選ばせるより、利用枠をずっと使わない）
//
//   now-and-then     ミナト  いま × むかし     2000 年より後の作品と、1950 年より前の作品。年が離れ、棚が違うほど高い
//   maker-trail      ソウ    作り手をたどる     よくつながっている作品の「作者」欄・解説に名前が出てくるのに、まだ線のない人
//   from-the-street  チトセ  街から             店・料理・酒・宿・土地を片方に。解説に出てくる人や作品、同じ相手につながるもの
//   books-and-people シオリ  本と人             本と人。受賞歴がありながら BC ではまだつながりの少ない人を高く
//   two-hops         ゲン    友だちの友だち     同じ相手につながっているのに、二つのあいだにはまだ線がない組
//
// 上の五つは BC の中だけを見る。BC の外（ウィキペディア）へ出る選び方は scout.mjs。どの編集者も、まず BC の中に手がかりのある組
// （名前が出てくる・共通の相手が二つ以上）があればそれを、無ければ外へ出る。
//
// 選んだ組は、点の高い五つから一つを、日付と編集者で決まる乱数で選ぶ（毎回同じにならず、あとから同じ結果を再現できる）。
// 一度試した組（書けた・書けなかった・保留）は、二度と選ばない。
import { pairKey } from './site.mjs';

export const ALGORITHMS = {
  'now-and-then': 'いま × むかし',
  'maker-trail': '作り手をたどる',
  'from-the-street': '街から',
  'books-and-people': '本と人',
  'two-hops': '友だちの友だち',
  trending: '話題',
  'on-this-day': 'きょうの日付',
  'from-the-sound': '音から',
  'across-the-sea': '海の向こう',
  'handed-down': '受け継ぐ',
  theme: '自分の分野',
  any: 'まだ線のない組'
};

/* 作品の種類を、大きな棚に分ける */
const SHELF = {
  人物: '人',
  映画: '映像', ドラマ: '映像', '映画・ドラマ': '映像', 広告: '映像', CM: '映像', アニメ: '映像',
  書籍: '本', 漫画: '本', 詩: '本', 戯曲: '本', 思想: '本', 小説: '本',
  音楽: '音', ミュージカル: '音',
  場所: '街', 料理: '街', 酒: '街', 店: '街', ワイナリー: '街', 宿: '街', 植物: '街', 船: '街'
};
export const shelfOf = (w) => SHELF[w.type] || 'ほか';
export const yearOf = (w) => { const m = String(w.year ?? '').match(/\d{3,4}/); return m ? Number(m[0]) : null; };

/* 作品の呼び名：『』「」の中身（なければ題そのもの）。括弧の外（作者名など）は、ありふれた言葉でなく 3 文字以上のときだけ。
   2 文字に満たないもの・ありふれた言葉は使わない（誤って当たる） */
const COMMON = new Set(['映画', 'ドラマ', 'テレビ映画', 'テレビドラマ', '小説', '漫画', '詩', '戯曲', 'アニメ', '舞台', 'ミュージカル', '曲', '歌', 'アルバム',
  '日本', '中国', 'ロシア', 'アメリカ', 'イギリス', 'フランス', 'ドイツ', 'イタリア', '名菜', '中国名菜', '原題', '主題歌', '監督', '原作']);
function namesOf(w) {
  const t = String(w.title || '').replace(/[（(][^）)]*[）)]/g, '');
  const inner = [...t.matchAll(/[『「《〈【]([^』」》〉】]+)[』」》〉】]/g)].map((m) => m[1]);
  const out = inner.length ? inner : [t];
  if (inner.length) {
    const outside = t.replace(/[『「《〈【][^』」》〉】]*[』」》〉】]/g, '').replace(/\s+/g, '');
    if ([...outside].length >= 3 && !COMMON.has(outside)) out.push(outside);
  }
  return [...new Set(out.map((s) => s.replace(/\s+/g, '')).filter((s) => [...s].length >= 2 && !COMMON.has(s)))];
}
const textOf = (w) => `${w.summary || ''} ${w.creator || ''}`.replace(/\s+/g, '');
/* text の中に name が出てくるか。『』「」の中に出てきたときは、その括弧の中身がちょうど name のときだけ
   （「地獄」が『天国と地獄』の中に出てきても数えない） */
function mentions(text, name) {
  for (let i = text.indexOf(name); i >= 0; i = text.indexOf(name, i + 1)) {
    const open = Math.max(text.lastIndexOf('『', i), text.lastIndexOf('「', i));
    const rel = open >= 0 ? text.slice(open).search(/[』」]/) : -1;
    const close = rel >= 0 ? open + rel : -1;
    if (open < 0 || close < i) return true;
    if (text.slice(open + 1, close) === name) return true;
  }
  return false;
}

/* BC 全体を一度だけ数える：作品・線の数・隣・名前の出どころ */
export function analyze(site) {
  const works = [...site.works.values()].filter((w) => w.slug && w.title);
  const adj = new Map(works.map((w) => [w.slug, new Set()]));
  for (const e of site.seed) {
    if (!adj.has(e.a.slug) || !adj.has(e.b.slug)) continue;
    adj.get(e.a.slug).add(e.b.slug);
    adj.get(e.b.slug).add(e.a.slug);
  }
  const bySlug = new Map(works.map((w) => [w.slug, w]));
  const names = new Map(works.map((w) => [w.slug, namesOf(w)]));
  const text = new Map(works.map((w) => [w.slug, textOf(w)]));
  const deg = (w) => adj.get(w.slug)?.size || 0;
  const linked = (a, b) => a.slug === b.slug || site.pairs.has(pairKey(a.slug, b.slug));
  /* b の解説・作者欄に a の名前が出てくる → その名前 */
  const mentionIn = (a, b) => names.get(a.slug).find((n) => mentions(text.get(b.slug), n)) || '';
  const common = (a, b) => [...adj.get(a.slug)].filter((s) => adj.get(b.slug).has(s)).map((s) => bySlug.get(s));
  /* GPT への手がかり。名前の出どころと、共通の相手 */
  function clues(a, b) {
    const out = [];
    const m1 = mentionIn(a, b), m2 = mentionIn(b, a);
    if (m1) out.push(`BC の「${b.title}」の解説に「${m1}」の名がある`);
    if (m2) out.push(`BC の「${a.title}」の解説に「${m2}」の名がある`);
    const c = common(a, b);
    if (c.length) out.push(`どちらも BC で「${c.slice(0, 3).map((w) => w.title).join('」「')}」とつながっている`);
    return out;
  }
  const signal = (a, b) => (mentionIn(a, b) || mentionIn(b, a) ? 1 : 0);
  return { works, adj, bySlug, deg, linked, mentionIn, common, clues, signal };
}

const span = (a, b) => { const x = yearOf(a), y = yearOf(b); return x != null && y != null ? Math.abs(x - y) : 0; };
const spanPt = (a, b, per) => Math.min(span(a, b), 200) / per;   // 年の差の点は 200 年で頭打ち（いちばん古い一つばかり選ばない）
const join = (...xs) => xs.filter(Boolean).join('。');

export const PICKERS = {
  /* ミナト：いま × むかし（トレンドワード）。新しい方を左に */
  'now-and-then'(g) {
    const out = [];
    const recent = g.works.filter((w) => yearOf(w) >= 2000);
    const old = g.works.filter((w) => yearOf(w) != null && yearOf(w) < 1950);
    for (const a of recent) for (const b of old) {
      if (g.linked(a, b)) continue;
      const score = spanPt(a, b, 100) + (shelfOf(a) !== shelfOf(b) ? 1 : 0) + g.signal(a, b) * 4 + g.common(a, b).length * 2 - g.deg(a) * 0.2;
      out.push({ a, b, score, why: join(`いまの「${a.title}」（${yearOf(a)}年）と、むかしの「${b.title}」（${yearOf(b)}年）。${span(a, b)}年離れている`, ...g.clues(a, b)) });
    }
    return out;
  },

  /* ソウ：作り手をたどる（アンバランスド・ポピュラリティ）。よく知られた作品を左に、知られていない作り手を右に */
  'maker-trail'(g) {
    const out = [];
    const people = g.works.filter((w) => shelfOf(w) === '人');
    for (const a of g.works) {
      if (shelfOf(a) === '人') continue;
      for (const b of people) {
        if (g.linked(a, b)) continue;
        const named = g.mentionIn(b, a);   // 作品の作者欄・解説に、その人の名前
        const gap = g.deg(a) - g.deg(b);
        const c = g.common(a, b).length;
        if (!named && !(g.deg(a) >= 3 && g.deg(b) <= 1 && c > 0)) continue;   // 予備の「有名 × 無名」は、共通の相手があるときだけ
        const score = (named ? 5 : 0) + Math.min(gap, 4) * 0.5 + c * 1.5;
        out.push({ a, b, score, why: join(named ? `「${a.title}」の作者欄・解説に「${named}」の名があるのに、BC ではまだ線がない`
          : `BC でよくつながっている「${a.title}」（${g.deg(a)}本）と、まだあまりつながっていない「${b.title}」（${g.deg(b)}本）`, ...g.clues(a, b).filter((c) => !named || !c.includes(named))) });
      }
    }
    return out;
  },

  /* チトセ：街から（ミニコミ誌）。店・料理・土地を左に */
  'from-the-street'(g) {
    const out = [];
    const street = g.works.filter((w) => shelfOf(w) === '街');
    for (const a of street) for (const b of g.works) {
      if (shelfOf(b) === '街' || g.linked(a, b)) continue;
      const score = g.signal(a, b) * 4 + g.common(a, b).length * 2 + (shelfOf(b) === '人' ? 0.5 : 0) - g.deg(b) * 0.2;
      out.push({ a, b, score, why: join(`街の「${a.title}」（${a.type}）から、「${b.title}」へ歩く`, ...g.clues(a, b)) });
    }
    return out;
  },

  /* シオリ：本と人（ハイコンテクストブックス／プライズド・ジェニュイン・パーソン）。本を左に、人を右に */
  'books-and-people'(g) {
    const out = [];
    const books = g.works.filter((w) => shelfOf(w) === '本');
    const people = g.works.filter((w) => shelfOf(w) === '人');
    for (const a of books) for (const b of people) {
      if (g.linked(a, b)) continue;
      const prized = /賞/.test(`${b.summary || ''}${b.creator || ''}`);
      const ya = yearOf(a), yb = yearOf(b);
      const born = /[（(]\d{3,4}\s*[–-]/.test(b.creator || '');   // 作者欄が「職業（生年–没年）」の人だけ（「ノーベル文学賞受賞者」のような集まりは除く）
      const sameTime = born && ya != null && yb != null && ya - yb >= 0 && ya - yb <= 70;   // 本が出たとき、その人は生きていた（生まれ年から 70 年以内）
      const score = g.signal(a, b) * 4 + g.common(a, b).length * 1.5 + (prized ? 2 : 0) + (g.deg(b) <= 1 ? 1 : 0) + (sameTime ? 1 : 0);
      out.push({ a, b, score, why: join(`本「${a.title}」と、${prized ? '受賞歴のある' : ''}「${b.title}」`, sameTime && `本が出た${ya}年に、${b.title}（${yb}年生まれ）は${ya - yb}歳`, ...g.clues(a, b)) });
    }
    return out;
  },

  /* ゲン：友だちの友だち（ハイ／リッチコンテクスト）。古い方を左に */
  'two-hops'(g) {
    const out = new Map();
    for (const x of g.works) {
      const ns = [...g.adj.get(x.slug)].map((s) => g.bySlug.get(s));
      for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) {
        let a = ns[i], b = ns[j];
        if (g.linked(a, b)) continue;
        if ((yearOf(b) ?? 9999) < (yearOf(a) ?? 9999)) [a, b] = [b, a];
        const k = pairKey(a.slug, b.slug);
        if (out.has(k)) continue;
        const c = g.common(a, b);
        const score = c.length * 2 + spanPt(a, b, 200) + (shelfOf(a) !== shelfOf(b) ? 0.5 : 0) + g.signal(a, b) * 2;
        out.set(k, { a, b, score, why: join(`「${a.title}」と「${b.title}」は、どちらも BC で「${c.map((w) => w.title).slice(0, 3).join('」「')}」とつながっているのに、二つのあいだにはまだ線がない`, ...g.clues(a, b).filter((s) => !s.startsWith('どちらも'))) });
      }
    }
    return [...out.values()];
  },

  /* 予備：まだ線のない組なら何でも（名前の出どころ・共通の相手があるものから） */
  any(g) {
    const out = [];
    for (let i = 0; i < g.works.length; i++) for (let j = i + 1; j < g.works.length; j++) {
      const a = g.works[i], b = g.works[j];
      if (g.linked(a, b)) continue;
      const score = g.signal(a, b) * 4 + g.common(a, b).length * 2 + (shelfOf(a) !== shelfOf(b) ? 0.5 : 0);
      if (score <= 0.5) continue;
      out.push({ a, b, score, why: join(...g.clues(a, b)) || `「${a.title}」と「${b.title}」` });
    }
    return out;
  }
};

/* 決まった種から決まった乱数（mulberry32） */
export function rng(seedText) {
  let h = 1779033703 ^ seedText.length;
  for (let i = 0; i < seedText.length; i++) { h = Math.imul(h ^ seedText.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
  let t = h >>> 0;
  return () => { t += 0x6d2b79f5; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
}

/* 一組を選ぶ。自分の選び方で無ければ、友だちの友だち → 何でも、の順に借りる。
   strong：手がかりのある組（名前が出てくる・共通の相手が二つ以上）だけ。ほかの選び方は借りない。
   返すのは { a, b（作品）, score, why, algorithm, key }、どれも無ければ null */
export function pickPair({ site, algorithm, tried = new Set(), recent = new Set(), seed = '', top = 5, strong = false, g = analyze(site) }) {
  for (const name of strong ? [algorithm] : [...new Set([algorithm, 'two-hops', 'any'])]) {
    const fn = PICKERS[name];
    if (!fn) continue;
    const seen = new Set();
    const list = fn(g).filter((c) => {
      const k = pairKey(c.a.slug, c.b.slug);
      if (tried.has(k) || seen.has(k)) return false;
      if (strong && !g.signal(c.a, c.b) && g.common(c.a, c.b).length < 2) return false;
      seen.add(k);
      return true;
    }).sort((x, y) => y.score - x.score || x.a.slug.localeCompare(y.a.slug) || x.b.slug.localeCompare(y.b.slug));
    if (!list.length) continue;
    /* 上から順に、同じ作品が二度入らないよう五つ。最近（ほかの編集者も）使った作品は、足りないときだけ */
    const best = [];
    for (const avoidRecent of [true, false]) {
      const used = new Set(best.flatMap((c) => [c.a.slug, c.b.slug]));
      for (const c of list) {
        if (best.length >= top) break;
        if (used.has(c.a.slug) || used.has(c.b.slug)) continue;
        if (avoidRecent && (recent.has(c.a.slug) || recent.has(c.b.slug))) continue;
        best.push(c); used.add(c.a.slug); used.add(c.b.slug);
      }
      if (best.length >= top) break;
    }
    const c = best[Math.floor(rng(`${seed}|${name}`)() * best.length)];
    return { ...c, algorithm: name, key: pairKey(c.a.slug, c.b.slug) };
  }
  return null;
}
