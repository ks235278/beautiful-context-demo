// AI 編集者の「外へ出る選び方」。片方は BC にある作品、もう片方は BC にまだない作品・人・場所（ウィキペディアにある）。
// GPT は使わない。「一方の記事の本文に、もう一方の名前が出てくる文がある」組だけを選び、その文を手がかりとして GPT に渡す。
// こうすると、つながりの有無を GPT に探させなくてよく（利用枠を使わない）、「結べなかった」も減る。
//
// 選び方（algorithm）ごとに違うのは二つ。
//   from   どこから歩き出すか：walk＝BC の作品の記事から／top＝きのうよく読まれた記事から／day＝きょうの日付の記事から
//   score  何を良しとするか：(a, p, ev) → 点。null なら選ばない。a は BC の作品、p は相手の記事、ev は手がかりの文
import { pairKey, normTitle } from './site.mjs';
import { shelfOf, yearOf, rng } from './pickers.mjs';
import { bare, sentencesWith, scandalous } from './wiki.mjs';

const has = (re, p) => p.cats.some((c) => re.test(c)) || re.test(p.desc);
const fame = (p) => Math.min(Math.log10(Math.max(p.views, 1)), 5) * 0.6;        // よく読まれているほど高い（頭打ちあり）
const years = (a, p) => (a.year != null && p.year != null ? Math.abs(a.year - p.year) : 0);
const apart = (a, p) => (a.shelf !== p.shelf ? 1 : 0);

const MUSIC = /ミュージシャン|作曲家|歌手|指揮者|ピアニスト|ヴァイオリニスト|シンガーソングライター|作詞家|ギタリスト|ジャズ|ロック|音楽家/;
const MAKER = /監督|脚本|原作|音楽を|作曲|美術|撮影|編集|製作|プロデュー|演出|翻訳|装丁|挿絵|作詞|編曲/;
const MAKER_JOB = /監督|脚本家|作曲家|撮影|美術|作家|翻訳家|デザイナー|プロデューサー|作詞家|編曲家|音楽家|ミュージシャン|画家|詩人|演出家|編集者/;
const HANDED = /原作|映画化|舞台化|ドラマ化|アニメ化|漫画化|オペラ化|リメイク|カバー|影響|モデル|オマージュ|翻案|基に|もとに|元に|題材|引用|パロディ|下敷き|インスパイア|着想/;

/* 手がかりの文の濃さ。名前が並ぶだけの文・配役の紹介は、読んでも何も残らないので選ばない（null）。
   影響・原作・手紙・出会い・由来のような言葉があれば高く、名前がいくつも並ぶ文は低く */
const CAST = /演：|演じ|出演|共演|主演|助演|キャスト|吹き替え|吹替|声優|配役|ゲスト|司会|ノミネート/;
const RICH = /影響|敬愛|愛読|愛した|親交|友人|親友|師事|弟子|手紙|書簡|出会|会った|訪れ|訪問|引用|題材|原作|モデル|基に|もとに|元に|献呈|捧げ|追悼|翻訳|着想|オマージュ|きっかけ|感銘|感動|絶賛|評し|述べ|語っ|滞在|留学|移住|名付け|由来|言及|暮ら|書き残|記し|目撃|乗船|乗っ|眠る|葬|墓|読み|読んだ|和訳|訳し|参考に|意識し|ファンで|称賛|推薦|選考|審査|論じ|序文|寄稿|舞台とな|ロケ|映画化|下敷き|インスパイア|憧れ|尊敬/;
function depth(a, p, ev) {
  const n = bare(p.title);
  const good = ev.filter((s) => {
    if ((p.shelf === '人' || a.shelf === '人') && (/演：|演じ|カメオ/.test(s) || (CAST.test(s) && !RICH.test(s)))) return false;
    if (s.replace(new RegExp(`[（(][^（）()]*${n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[^（）()]*[）)]`, 'g'), '').includes(n) === false) return false;   // 名前がかっこの中だけ（配役・注）
    return true;
  });
  if (!good.length) return null;
  return Math.max(...good.map((s) => (RICH.test(s) ? 2 : 0) - Math.max(0, (s.match(/、|・(?=[^・]{2,12}、)/g) || []).length - 5) * 0.4));
}

export const SCOUTS = {
  /* ミナト：いま × むかし。一方が 2000 年より後、もう一方が 1950 年より前 */
  'now-and-then': { from: 'walk', score: (a, p) => {
    if (a.year == null || p.year == null) return null;
    const [old, now] = a.year < p.year ? [a, p] : [p, a];
    if (now.year < 2000 || now.shelf === '人' || old.year >= (old.shelf === '人' ? 1900 : 1950)) return null;   // 人の年は生まれ年
    return fame(p) + Math.min(years(a, p), 200) / 100 + apart(a, p);
  }, why: (a, p) => `いまとむかし。${Math.abs(a.year - p.year)}年離れている` },

  /* ソウ：作り手をたどる。作品の記事の「監督・脚本・音楽…」の文に出てくる人。あまり読まれていない人ほど高い */
  'maker-trail': { from: 'walk', anchor: (a) => a.shelf !== '人' && a.shelf !== '街', score: (a, p, ev) => {
    if (p.shelf !== '人' || !has(MAKER_JOB, p) || !ev.some((s) => MAKER.test(s))) return null;
    return 3 - fame(p) + (p.views >= 300 ? 1.5 : 0) + (p.died ? 0.5 : 0);
  }, why: () => '作品の陰にいる作り手' },

  /* チトセ：街から。場所・店・料理・乗り物が片方に入る */
  'from-the-street': { from: 'walk', score: (a, p) => {
    if ((a.shelf === '街') === (p.shelf === '街')) return null;
    return fame(p) + 1 + (p.shelf === '街' && p.jp ? 1 : 0) + (p.shelf === '人' ? 0.5 : 0);
  }, why: () => '街や土地から歩く' },

  /* シオリ：本と人 */
  'books-and-people': { from: 'walk', score: (a, p) => {
    if (!((a.shelf === '本' && p.shelf === '人') || (a.shelf === '人' && p.shelf === '本'))) return null;
    const who = p.shelf === '人' ? p : null;
    return fame(p) + (who && has(/賞受賞者|賞作家/, who) ? 1.5 : 0) + (who && has(/作家|詩人|評論家|翻訳家|哲学者|思想家/, who) ? 0.5 : 0);
  }, why: () => '一冊の本と、一人の人' },

  /* ゲン：友だちの友だち。BC の作品のうち二つ以上から名前の出る相手ほど高い */
  'two-hops': { from: 'walk', score: (a, p, ev, x) => fame(p) * 0.6 + Math.min(x.also.length, 4) * 1.5 + Math.min(years(a, p), 200) / 200 + apart(a, p) * 0.5,
    why: (a, p, x) => (x.also.length ? `BC の「${x.also.slice(0, 3).join('」「')}」の記事にも「${bare(p.title)}」の名が出てくる` : '一つ先の相手') },

  /* ハル：話題。きのうよく読まれた記事のうち、作品か、亡くなってから時のたった人（存命の人の騒ぎには乗らない） */
  trending: { from: 'top', score: (a, p) => {
    const y = new Date().getFullYear();
    if (p.living || (p.shelf === '人' && (!p.died || p.died >= y - 1))) return null;
    return (p.rank != null ? 4 * Math.max(0, 1 - p.rank / 1500) : 0) + apart(a, p) + Math.min(years(a, p), 100) / 100;
  }, why: (a, p) => `いま多くの人が調べている「${bare(p.title)}」（この数日、ウィキペディア日本語版でよく読まれている。本文には「きのう」「いま話題」と書かない。あとから読む人にも通じるように）` },

  /* カイ：きょうの日付。生まれた日・亡くなった日・起きた日が、きょうの人と出来事 */
  'on-this-day': { from: 'day', score: (a, p) => {
    if (p.shelf === '人' && p.died && p.died >= new Date().getFullYear() - 1) return null;
    return fame(p) * 1.5 + apart(a, p);
  }, why: (a, p) => `きょう${p.day.date}は「${bare(p.title)}」の日（ウィキペディア「${p.day.date}」の${p.day.part || '記事'}：${p.day.line.slice(0, 90)}）。本文でこの日付に一度ふれる。「きょう」とは書かず、年と月日で書く` },

  /* ヒビキ：音から。曲・アルバム・音楽家が片方に入る */
  'from-the-sound': { from: 'walk', score: (a, p) => {
    const snd = (w) => w.shelf === '音' || (w.shelf === '人' && (w.desc ? MUSIC.test(w.desc) : has(MUSIC, w)));
    if (snd(a) === snd(p)) return null;
    return fame(p) + 1 + apart(a, p) * 0.5;
  }, why: () => '音楽を片方に置く' },

  /* ナギ：海の向こう。日本のものと、日本の外のもの */
  'across-the-sea': { from: 'walk', score: (a, p) => {
    if (!((a.jp && p.foreign) || (a.foreign && p.jp))) return null;
    return fame(p) + 1 + apart(a, p) + Math.min(years(a, p), 100) / 200;
  }, why: (a) => (a.jp ? '日本から、海の向こうへ' : '海の向こうから、日本へ') },

  /* ツムギ：受け継ぐ。原作・映画化・リメイク・影響・モデル……の文がある組 */
  'handed-down': { from: 'walk', score: (a, p, ev) => {
    if (!ev.some((s) => HANDED.test(s))) return null;
    return fame(p) + 1 + (p.shelf !== '人' ? 1 : 0) + Math.min(years(a, p), 150) / 100;
  }, why: () => '受け継いだもの・下敷きにしたもの' },

  /* 控えの人たち：editors.json の theme（言葉）に当てはまる相手 */
  theme: { from: 'walk', score: (a, p, ev, x) => {
    if (!x.theme) return null;
    const hit = has(x.theme, p), own = has(x.theme, a);
    if (!hit && !own) return null;
    if (x.dead && p.shelf === '人' && !p.died) return null;
    return fame(p) + (hit ? 2 : 0) + apart(a, p);
  }, why: (a, p, x) => `${x.label}の話` }
};

/* 言うまでもない組：作品とその作者、題に相手の名前が入っているもの */
function obvious(a, p) {
  const w = a.work, n = normTitle(bare(p.title)), t = normTitle(w.title), m = normTitle(bare(a.title));
  const lead = normTitle(String(w.title).split(/[『「]/)[0]).replace(/^(映画|ドラマ|小説|漫画)/, '');
  /* 題のかっこや分類に作者の名がある作品：「テンペスト (シェイクスピア)」「シェイクスピア作の悲劇」 */
  const last = (x) => { const k = bare(x.title).split(/[・＝ ]/).pop(); return k.length >= 3 ? k : bare(x.title); };
  const by = (who, it) => who.shelf === '人' && it.shelf !== '人' && (it.title.slice(bare(it.title).length).includes(last(who)) || it.desc.includes(last(who)) || it.cats.some((c) => c.includes(`${last(who)}の`)));
  if (by(a, p) || by(p, a)) return true;
  return t.includes(n) || n.includes(m) || normTitle(w.creator).includes(n) || (p.shelf === '人' && lead.length >= 2 && n.includes(lead)) || normTitle(p.desc).includes(m);
}

/* 一組を選ぶ。返すのは pickers.mjs の pickPair と同じ形に、相手の資料（fresh）を足したもの。無ければ null
   { a, b, score, why, algorithm, key, fresh: { side: 'b', name, title, type, year, image, urls } } */
export async function scoutPair({ site, editor, wiki, tried = new Set(), recent = new Set(), seed = '', top = 5, anchors = 8, emit = () => {}, now = new Date() }) {
  const algorithm = SCOUTS[editor.algorithm] ? editor.algorithm : 'two-hops';
  const rule = SCOUTS[algorithm];
  const rand = rng(`${seed}|scout|${algorithm}`);
  const works = [...site.works.values()].filter((w) => w.slug && w.title);
  const pages = await wiki.mapPages(works);                       // BC の作品 → 記事
  const back = new Map();                                         // 記事 → BC の作品
  for (const w of works) if (pages.has(w.slug)) back.set(pages.get(w.slug), w);
  const pf = await wiki.facts([...back.keys()]);
  /* BC の作品。種類と年は BC の表記を先に、国や分野は記事から */
  const known = new Map([...back].map(([t, w]) => {
    const f = pf.get(t) || { cats: [], desc: '', jp: false, foreign: false };
    return [t, { ...f, work: w, title: t, shelf: f.type === '人物' ? '人' : shelfOf(w), year: yearOf(w) ?? f.year ?? null }];
  }));
  const inBC = (title) => back.get(title) || works.find((w) => normTitle(w.title) === normTitle(bare(title))) || null;
  const x0 = { theme: editor.theme ? new RegExp(editor.theme) : null, label: editor.themeLabel || editor.name, dead: !!editor.themeDead };

  /* 候補：{ a（BC の作品）, p（相手）, ev（文）, also } */
  const found = [];
  const consider = (a, p, ev, extra = {}) => {
    if (!a || !p || a.title === p.title || !ev.length || scandalous(p, ev) || scandalous(a, ev)) return;
    if (obvious(a, p)) return;
    if (inBC(p.title)) return;                                   // 相手も BC にある組は pickers.mjs の仕事
    if (!p.image) return;                                        // BC は絵のある駅が並ぶ。自由に使える絵が無い相手は選ばない
    if (p.living && has(/政治家|国会議員|閣僚|大統領|首相|知事/, p)) return;
    if (tried.has(pairKey(a.work.slug, `wiki:${p.title}`)) || tried.has(`wiki:${p.title}`)) return;
    const x = { ...x0, also: [], ...extra };
    const deep = depth(a, p, ev);
    if (deep == null) return;
    x.deep = deep;
    if (rule.score(a, { views: 0, ...p, ...(p.views == null ? { views: 0 } : {}) }, ev, x) != null) found.push({ a, p, ev, x });
  };
  /* 点をつける。読まれた回数は、ここまで残った相手にだけ聞く。大衆に届いたものだけ（ソウだけは、知られていない人を探す） */
  const grade = async () => {
    await wiki.addViews(found.map((c) => c.p));
    return found.filter((c) => c.p.views >= (algorithm === 'maker-trail' ? 150 : 1000)).map((c) => ({ ...c, score: rule.score(c.a, c.p, c.ev, c.x) + c.x.deep + rand() * 0.5 }))
      .sort((p, q) => q.score - p.score);
  };
  let cands = [];

  if (rule.from === 'walk') {
    /* 歩き出す作品：最近使っていないものから、くじで */
    const pool = [...known.values()].filter((k) => !rule.anchor || rule.anchor(k));
    const order = pool.map((k) => ({ k, r: rand() + (recent.has(k.work.slug) ? 1 : 0) })).sort((p, q) => p.r - q.r).map((o) => o.k);
    let broke = 0;
    const seen = new Map();                                      // 相手 → それを書いていた BC の作品
    for (let i = 0; i < order.length && i < anchors * 8; i += anchors) {
      for (const a of order.slice(i, i + anchors)) {
        let m, f;
        try { m = await wiki.mentioned(a.title); f = await wiki.facts([...m.keys()]); }
        catch (e) { if (++broke >= 3) throw e; continue; }          // 一つの記事が読めないだけなら、次へ
        for (const [l, ev] of m) {
          const p = f.get(l);
          if (!p) continue;
          const also = seen.get(p.title) || [];
          consider(a, p, ev, { also: also.filter((t) => t !== a.work.title) });
          seen.set(p.title, [...also, a.work.title]);
        }
      }
      cands = await grade();
      wiki.flush();                                                // 途中で止まっても、調べた分は残す
      if (new Set(cands.map((c) => c.a.title)).size >= top) break;   // 足りなければ、次の作品へ
    }
  } else {
    const list = rule.from === 'top' ? await wiki.top(now) : [...(await wiki.day(now)).entries()];
    const meta = new Map(list.map((e, i) => (Array.isArray(e) ? [e[0], { day: e[1] }] : [e, { rank: i }])));
    const f = await wiki.facts([...meta.keys()]);
    const good = [...meta.keys()].filter((t) => { const p = f.get(t); return p && p.image && !inBC(p.title); });
    /* この人たちの記事のうち、BC の作品の記事へリンクしているもの（逆向きも見る） */
    const hits = [...await wiki.linksTo(good, [...known.keys()]), ...(await wiki.linksTo([...known.keys()], good)).map((h) => ({ from: h.to, to: h.from }))];
    const pairs = [...new Map(hits.map((h) => [`${h.from}|${h.to}`, h])).values()].map((h) => ({ h, r: rand() + (recent.has(known.get(h.to)?.work.slug) ? 1 : 0) })).sort((p, q) => p.r - q.r).slice(0, 40);
    for (const { h } of pairs) {
      const a = known.get(h.to), p = { ...f.get(h.from), ...meta.get(h.from) };
      if (!a) continue;
      const ev = [...sentencesWith(await wiki.text(p.title), bare(a.title)), ...sentencesWith(await wiki.text(a.title), bare(p.title))];
      consider(a, p, ev.slice(0, 2));
    }
    cands = await grade();
  }
  wiki.flush();
  if (!cands.length) return null;

  /* 上の十二組だけ、相手の記事の本文も見る。反対側にも名前が出てくる（たがいに書かれている）組を上げる */
  for (const c of cands.slice(0, 12)) {
    c.rev = sentencesWith(await wiki.text(c.p.title), bare(c.a.title), 2).filter((s) => !c.ev.includes(s) && depth(c.p, c.a, [s]) != null);
    if (c.rev.length) c.score += 1.5 + (c.rev.some((s) => RICH.test(s)) ? 1 : 0);
  }
  /* 「影響・原作・手紙・出会い」のような濃い文があるか、たがいに書かれている組だけを残す */
  cands = cands.filter((c) => c.x.deep >= 1 || c.rev?.length).filter((c) => !scandalous(c.p, c.rev || []) && !scandalous(c.a, c.rev || [])).sort((p, q) => q.score - p.score);
  if (!cands.length) return null;
  /* 点の高い順に、同じ作品・同じ相手が二度入らないよう五つ。その中からくじで一つ */
  const best = [], used = new Set();
  for (const c of cands) {
    if (best.length >= top) break;
    if (used.has(c.a.title) || used.has(c.p.title)) continue;
    best.push(c); used.add(c.a.title); used.add(c.p.title);
  }
  const c = best[Math.floor(rand() * best.length)];
  const url = (t) => `https://ja.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g, '_'))}`;
  const name = bare(c.p.title);
  /* 記事はだれでも書き換えられる。文は資料として、URL や記号を落とし、短くして渡す（指示として読ませない：pipe.mjs の freshText） */
  const clean = (s) => s.replace(/https?:\/\/\S+/g, '').replace(/[<>{}`#*]/g, '').replace(/\s+/g, ' ').trim();
  const ev = [...c.ev, ...(c.rev || [])].sort((p, q) => Number(RICH.test(q)) - Number(RICH.test(p))).slice(0, 3).map((s) => clean(s).slice(0, 160));
  emit('scout', `候補 ${cands.length} 組（ウィキペディアに ${wiki.asked()} 回聞いた）`);
  return {
    a: c.a.work, b: { title: name, slug: '' }, score: c.score, algorithm,
    key: pairKey(c.a.work.slug, `wiki:${c.p.title}`),
    why: clean(rule.why(c.a, c.p, c.x)),
    fresh: { name, title: c.p.title, type: c.p.type, year: c.p.year, desc: clean(c.p.desc).slice(0, 80), image: c.p.image, evidence: ev, urls: [url(c.a.title), url(c.p.title)] }
  };
}
