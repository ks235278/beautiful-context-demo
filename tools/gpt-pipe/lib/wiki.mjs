// BC にまだない作品・人・場所へ、線を伸ばすための地図。ウィキペディア日本語版の公開 API だけを使う（GPT は使わない）。
// 12/11 に数えたら、BC の中の 173 作品どうしで手がかりのある「まだ線のない組」は 20 に満たなかった。一日に何本も書くには、BC の外へ出る道が要る。
//
//   pageOf(work)      BC の作品 → ウィキペディアの記事名（見つからなければ null）
//   mentioned(title)  記事の本文に名前が出てくる相手（関連項目や下のナビ枠だけの相手は入れない）と、その一文
//   facts(titles)     記事ごとの種類・年・国・絵・よく読まれている度合い
//   top() / day()     きのうよく読まれた記事 ／ きょうの日付の記事に並ぶ人や出来事
//
// 調べたものは state/wiki に 30 日置き、同じことを二度聞かない。断られたら（429）待ってからもう一度。
import fs from 'node:fs';
import path from 'node:path';
import { normTitle } from './site.mjs';
import { shelfOf } from './pickers.mjs';

const UA = 'BC-GPT-pipe/1.0 (+https://github.com/ks235278/beautiful-context-demo)';
const API = 'https://ja.wikipedia.org/w/api.php?';
const DAY = 86400000;
const KEEP = 30 * DAY;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* 「宇宙戦争 (2005年の映画)」→「宇宙戦争」 */
export const bare = (t) => String(t || '').replace(/\s*[（(][^）)]*[）)]\s*$/, '').trim();
const innerTitle = (t) => (String(t || '').match(/[『「]([^』」]+)[』」]/) || [])[1] || '';

/* ---------- 記事の種類を、カテゴリと短い説明から決める ---------- */
const FOREIGN = /^(アメリカ合衆国|アメリカ|イギリス|イングランド|スコットランド|アイルランド|フランス|ドイツ|イタリア|ロシア|ソビエト連邦|スペイン|ポルトガル|オーストリア|スイス|ベルギー|オランダ|デンマーク|スウェーデン|ノルウェー|フィンランド|ポーランド|チェコ|ハンガリー|ギリシャ|中国|中華人民共和国|中華民国|台湾|香港|韓国|大韓民国|インド|ベトナム|タイ|カナダ|オーストラリア|ブラジル|アルゼンチン|メキシコ|チリ|コロンビア|キューバ|ジャマイカ|イスラエル|トルコ|エジプト|南アフリカ)(の|人|合)/;
const WORK_TYPES = [
  ['漫画', '本', /年の漫画|漫画作品|の漫画$/],
  ['アニメ', '映像', /年のテレビアニメ|アニメ映画|アニメ作品|アニメーション映画/],
  ['映画', '映像', /年の映画|の映画作品|^.{1,12}の映画$/],
  ['ドラマ', '映像', /年のテレビドラマ|テレビドラマ作品|大河ドラマ作品|^連続テレビ小説/],
  ['ゲーム', 'ほか', /年のコンピュータゲーム|用ソフト$|コンピュータゲーム$/],
  ['音楽', '音', /年の(楽曲|シングル|アルバム|音楽)|の楽曲$|のシングル$|のアルバム$|^交響曲|の楽曲 /],
  ['戯曲', '本', /年の(戯曲|舞台作品|オペラ|ミュージカル)|の戯曲|オペラ作品|のオペラ$|ミュージカル作品|歌舞伎の演目|歌舞伎演目|落語の演目|落語の演題|バレエ作品/],
  ['小説', '本', /年の小説|長編小説|短編小説|中編小説|の小説$|推理小説$|SF小説$|小説作品/],
  ['書籍', '本', /年の書籍|の書籍$|の詩集|の随筆$|の哲学書|の童話$|の絵本$|児童文学作品|日記文学$|ノンフィクション書籍/],
  ['絵画', 'ほか', /年の絵画|の絵画作品|の絵画$|浮世絵$|年の彫刻|の彫刻$/]
];
const EVENT = /(海難事故|航空事故|鉄道事故|年の(日本|世界|ヨーロッパ|アメリカ).{0,12}(事件|事故|戦争|災害)|の戦い$|博覧会$|万国博覧会|オリンピック$|宇宙開発$)/;
const PLACE = /(竣工の建築物|の建築物$|の美術館$|の博物館$|の劇場$|の映画館$|の寺$|の神社$|の城$|の庭園$|の観光地$|の公園$|のホテル$|の旅館$|の温泉$|の橋$|の塔$|の喫茶店|の書店$|の図書館$|国宝建造物|重要文化財建造物|の灯台$|の墓地$)/;
const SHIP = /の客船$|の帆船$|^.{1,20}の船$|沈没船|の病院船|航空機$|の航空機$|蒸気機関車$/;
const FOOD = /料理$|の食文化|の菓子$|和菓子$|洋菓子$|の酒$|ワイン$|ウイスキー|カクテル|の飲料$|麺料理|日本茶/;
/* 載せない：一覧・国や市町村・年や日付・団体の一般名 */
const DULL = /一覧$|^\d|年代$|世紀$|^Category|の登場人物$|のディスコグラフィ|^(日本|東京|大阪|京都|アメリカ合衆国)$/;
/* 載せない：自動で公開するものに、人が見る前に出したくない題材 */
const AVOID = /AV女優|AV監督|アダルト|成人向け|ポルノ|性犯罪|強姦|連続殺人|殺人犯|死刑囚|暴力団|新宗教|カルト(?:宗教|教団|指導者)|オウム真理教|児童虐待|人種差別|慰安婦|ナチ党|ナチス・ドイツの(?:政治家|軍人)|独裁者|戦犯|戦争犯罪/;
/* 載せない：市や町そのもの（広すぎて、何とでもつながる） */
const TOWN = /の(市町村|都市|市|区|町|村|州都|首都|港町|郡庁所在地|地名|町・字|地域|国)$|市町村\s|^日本の市|^政令指定都市|^[^の]{2,4}県の市町村/;
/* 存命の人については、この言葉のある文を手がかりにしない */
const SCANDAL = /逮捕|起訴|有罪|書類送検|不倫|離婚|自殺|心中|わいせつ|薬物|覚醒剤|大麻|殺害|暴行|炎上|盗作|訴訟|裁判|不祥事|脱税|破産/;

export function classify(title, cats, desc) {
  const c = cats.map((x) => x.replace(/^Category:/, ''));
  const all = c.join('\n') + '\n' + (desc || '');
  if (DULL.test(title) || AVOID.test(all) || c.some((x) => TOWN.test(x))) return null;
  const num = (re) => { for (const x of c) { const m = x.match(re); if (m) return Number(m[1]); } return null; };
  const born = num(/^(\d{3,4})年生$/);
  const living = c.includes('存命人物');
  const jp = c.some((x) => /^日本(の|人|語)/.test(x)) || /^日本(の|人)/.test(desc || '');
  const foreign = !jp && (c.some((x) => FOREIGN.test(x)) || FOREIGN.test(desc || ''));
  const out = { cats: c, desc: desc || '', jp, foreign, living, died: num(/^(\d{3,4})年没$/) };
  if (born || living || out.died || c.some((x) => /生年不明|没年不明/.test(x))) return { ...out, type: '人物', shelf: '人', year: born };
  const y = num(/^(\d{3,4})年の/) ?? num(/^(\d{3,4})年(?:竣工|完成|建造|進水)/) ?? num(/^(\d{3,4})年(?:開業|開館|設立|創業)/) ?? (Number((desc || '').match(/(\d{4})年/)?.[1]) || null);
  for (const [type, shelf, re] of WORK_TYPES) if (c.some((x) => re.test(x))) return { ...out, type, shelf, year: y };
  if (c.some((x) => SHIP.test(x))) return { ...out, type: '乗り物', shelf: '街', year: y };
  if (c.some((x) => EVENT.test(x))) return { ...out, type: '出来事', shelf: 'ほか', year: y };
  if (c.some((x) => PLACE.test(x))) return { ...out, type: '場所', shelf: '街', year: y };
  if (c.some((x) => FOOD.test(x))) return { ...out, type: '料理', shelf: '街', year: y };
  return null;
}

/* 駅の絵に使えるもの（署名・ロゴ・地図・図は使わない） */
const usable = (f) => (f && !/\.(svg|gif|pdf|djvu|ogg|webm)$/i.test(f) && !/signature|autograph|logo|flag|icon|map|diagram|署名|ロゴ|地図|位置図/i.test(f) ? f : '');

/* 本文だけにする（関連項目・脚注・外部リンクなどから下は捨てる） */
const bodyOf = (text) => String(text || '').split(/\n==+\s*(?:関連項目|脚注|注釈|出典|参考文献|外部リンク|関連文献|参考資料|関連書籍|ディスコグラフィ|フィルモグラフィ|作品一覧|出演|主な出演)[^\n]*==+/)[0];
/* name の出てくる文（「。」で終わる、普通の文だけ。箇条書きは使わない） */
export function sentencesWith(text, name, max = 2) {
  if ([...name].length < 2) return [];
  const out = [];
  for (const line of bodyOf(text).split('\n')) {
    if (!line.includes(name) || line.startsWith('==')) continue;
    for (const s of line.split(/(?<=。)/)) {
      const t = s.trim();
      if (t.includes(name) && t.endsWith('。') && t.length >= 12 && t.length <= 220) out.push(t);
      if (out.length >= max) return out;
    }
  }
  return out;
}
export const scandalous = (p, sentences) => p.living && sentences.some((s) => SCANDAL.test(s));

/* ---------- ウィキペディアに聞く ---------- */
export function openWiki(dir, { fetchImpl = fetch, log = () => {}, budgetMin = 10 } = {}) {
  fs.mkdirSync(dir, { recursive: true });
  const file = (n) => path.join(dir, n);
  const load = (n) => { try { return JSON.parse(fs.readFileSync(file(n), 'utf8')); } catch { return {}; } };
  const stores = {};
  const store = (n) => (stores[n] ||= load(n));
  const flush = () => {
    for (const [n, o] of Object.entries(stores)) {
      for (const k of Object.keys(o)) if (Date.now() - (o[k].at || 0) > KEEP) delete o[k];
      fs.writeFileSync(file(n), JSON.stringify(o));
    }
  };
  const fresh = (e) => e && Date.now() - e.at < KEEP;
  let asked = 0;
  const began = Date.now();

  async function get(url) {
    for (let i = 0; i < 4; i++) {
      if (Date.now() - began > budgetMin * 60000) throw new Error(`ウィキペディアに聞くのに ${budgetMin} 分以上かかった`);   // 一本に長くかけすぎない
      await sleep(i ? 3000 * 2 ** i : 60);
      asked++;
      let r, body;
      try {
        /* 題をたくさん並べると URL が長くなりすぎて断られる（414）。長いときは本文に入れて送る */
        const [base, qs] = url.length > 4000 ? url.split('?') : [url];
        r = await fetchImpl(base, { headers: { 'user-agent': UA, ...(qs ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, ...(qs ? { method: 'POST', body: qs } : {}), signal: AbortSignal.timeout(45000) });
        if (r.ok) body = await r.json();          // 中身を読むあいだに切れることもあるので、ここまでを一つに
      } catch (e) { if (i === 3) throw new Error(`ウィキペディアにつながりません：${e.cause?.code || e.message}`); continue; }
      if (r.ok) return body;
      if (r.status === 404) return null;
      if (![429, 500, 502, 503, 504].includes(r.status)) throw new Error(`ウィキペディア：${r.status}`);
      await sleep(Math.min(Number(r.headers.get('retry-after')) || 0, 60) * 1000);
    }
    throw new Error('ウィキペディアが混んでいます');
  }
  /* 続き（continue）があれば最後まで。each(query) を呼ぶ */
  async function query(params, each, maxRounds = 60) {
    let cont = {};
    for (let i = 0; i < maxRounds; i++) {
      const j = await get(API + new URLSearchParams({ format: 'json', formatversion: '2', action: 'query', ...params, ...cont }));
      if (!j) return;
      if (j.query) each(j.query);
      if (!j.continue) return;
      cont = j.continue;
    }
  }
  const chunks = (xs, n) => Array.from({ length: Math.ceil(xs.length / n) }, (_, i) => xs.slice(i * n, i * n + n));

  /* 記事ごとの種類・年・国・絵・読まれている度合い。転送は行き先の名前で返す。null＝使わない記事 */
  async function facts(titles) {
    const st = store('facts.json');
    const want = [...new Set(titles)];
    const need = want.filter((t) => !fresh(st[t]) && !DULL.test(t));
    for (const part of chunks(need, 50)) {
      const acc = new Map(), alias = new Map();
      await query({ titles: part.join('|'), redirects: '1', prop: 'categories|description|pageimages|pageprops', clshow: '!hidden', cllimit: 'max',
        piprop: 'name', pilicense: 'free', pilimit: '50', ppprop: 'disambiguation' }, (q) => {
        for (const r of [...(q.normalized || []), ...(q.redirects || [])]) alias.set(r.from, r.to);
        for (const p of q.pages || []) {
          const o = acc.get(p.title) || { cats: [] };
          if (p.missing) o.missing = true;
          if (p.pageprops && 'disambiguation' in p.pageprops) o.dis = true;
          if (p.description) o.desc = p.description;
          if (p.pageimage) o.image = p.pageimage;
          for (const c of p.categories || []) o.cats.push(c.title);
          acc.set(p.title, o);
        }
      });
      for (const t of part) {
        let to = t;
        for (let i = 0; i < 3 && alias.has(to); i++) to = alias.get(to);
        const o = acc.get(to);
        const k = o && !o.missing && !o.dis ? classify(to, o.cats, o.desc) : null;
        st[t] = { at: Date.now(), dis: !!o?.dis, v: k ? { ...k, cats: k.cats.slice(0, 60), title: to, image: usable(o.image), views: null } : null };
      }
    }
    return new Map(want.map((t) => [t, st[t]?.v || null]));
  }
  /* この 30 日に読まれた回数。聞くのに手間がかかるので、残った候補にだけ聞く。facts の値に書き込む */
  async function addViews(list) {
    const need = [...new Map(list.filter((p) => p && p.views == null).map((p) => [p.title, p])).keys()];
    const sum = new Map(need.map((t) => [t, 0]));
    for (const part of chunks(need, 50)) {
      await query({ titles: part.join('|'), prop: 'pageviews', pvipdays: '30' }, (q) => {
        for (const p of q.pages || []) for (const v of Object.values(p.pageviews || {})) sum.set(p.title, (sum.get(p.title) || 0) + (v || 0));
      });
    }
    for (const p of list) if (p && p.views == null) p.views = sum.get(p.title) || 0;
  }
  const isDis = (t) => !!store('facts.json')[t]?.dis;

  /* 記事の本文（文字だけ）と、本文の中のリンク */
  async function text(title) {
    const st = store('text.json');
    if (!fresh(st[title])) {
      let t = '';
      await query({ titles: title, redirects: '1', prop: 'extracts', explaintext: '1' }, (q) => { t = q.pages?.[0]?.extract || t; }, 1);
      st[title] = { at: Date.now(), v: bodyOf(t).slice(0, 60000) };
    }
    return st[title].v;
  }
  async function links(title) {
    const st = store('links.json');
    if (!fresh(st[title])) {
      const out = [];
      await query({ titles: title, redirects: '1', prop: 'links', plnamespace: '0', pllimit: 'max' }, (q) => { for (const l of q.pages?.[0]?.links || []) out.push(l.title); }, 4);
      st[title] = { at: Date.now(), v: out };
    }
    return st[title].v;
  }

  /* 本文に名前が出てくる相手（リンクがあり、かつ本文の普通の文に名前がある）。Map(記事名 → 文) */
  async function mentioned(title, limit = 160) {
    const [t, ls] = [await text(title), await links(title)];
    const out = new Map();
    for (const l of ls) {
      if (out.size >= limit) break;
      if (DULL.test(l)) continue;
      const s = sentencesWith(t, bare(l));
      if (s.length) out.set(l, s);
    }
    return out;
  }

  /* from の記事のうち、to の記事へリンクしているもの。[{ from, to }]（日付・話題の記事から BC の作品へ） */
  async function linksTo(from, to) {
    const out = [];
    for (const f of chunks(from, 50)) for (const t of chunks(to, 50)) {
      await query({ titles: f.join('|'), prop: 'links', plnamespace: '0', pllimit: 'max', pltitles: t.join('|') }, (q) => {
        for (const p of q.pages || []) for (const l of p.links || []) out.push({ from: p.title, to: l.title });
      });
    }
    return out;
  }

  /* BC の作品 → 記事名。人や場所は題のまま、作品は『』の中身で探し、年か作者で確かめる */
  async function pageOf(w) { await mapPages([w]); return store('pages.json')[w.slug]?.v || null; }
  async function mapPages(works) {
    const st = store('pages.json');
    const todo = works.filter((w) => !fresh(st[w.slug]));
    if (todo.length) {
      const names = new Map(todo.map((w) => [w.slug, (innerTitle(w.title) || bare(w.title)).replace(/\s+/g, ' ')]));
      const found = new Map();        // 探して見つけた、同じ名前の記事（「惑星 (組曲)」「宇宙戦争 (H・G・ウェルズ)」など）
      const tries = (w) => {
        const n = names.get(w.slug), ship = n.replace(/号$/, ''), y = String(w.year || '').match(/\d{4}/)?.[0];
        const t = { 映画: ['(映画)', y && `(${y}年の映画)`], ドラマ: ['(テレビドラマ)', y && `(${y}年のテレビドラマ)`], 音楽: ['(曲)', '(アルバム)'], 漫画: ['(漫画)'], 書籍: ['(小説)'], 小説: ['(小説)'] }[w.type] || [];
        return [...new Set([n, ...(ship !== n ? [ship, `${ship} (客船)`] : []), ...t.filter(Boolean).map((x) => `${n} ${x}`), ...(found.get(w.slug) || [])])];
      };
      let all = await facts(todo.flatMap(tries));
      const decide = async (w) => {
        const yw = Number(String(w.year || '').match(/\d{3,4}/)?.[0]) || null;
        const lead = normTitle(String(w.title).split(/[『「]/)[0]);       // 『』の前の作者名
        /* 年が合う +3、棚（映像・本・音…）が合う +2、題の頭の作者名が書き出しに出てくる +1。2 点に届かなければ「見つからない」にする */
        let hit = null, best = 1;
        for (const t of tries(w)) {
          const f = all.get(t);
          if (!f) continue;
          /* 人の記事は、題がその人の名前そのもののときだけ（「音楽」の札が付いた音楽家もいる） */
          if (f.type === '人物' ? innerTitle(w.title) : w.type === '人物') continue;
          const gap = yw && f.year ? Math.abs(yw - f.year) : null;
          if (gap != null && gap > 8) continue;                       // 同じ名前の別物
          const pt = (gap != null && gap <= 1 ? 3 : 0) + (f.shelf === shelfOf(w) || f.type === '人物' ? 2 : 0)
            + (lead.length >= 2 && normTitle((await text(f.title)).slice(0, 1200)).includes(lead) ? 1 : 0);
          if (pt > best) { best = pt; hit = f.title; }
        }
        return hit;
      };
      const hits = new Map();
      for (const w of todo) hits.set(w.slug, await decide(w));
      /* 見つからなければ、題で探して、同じ名前の記事からもう一度 */
      const rest = todo.filter((w) => !hits.get(w.slug));
      for (const w of rest) {
        const n = names.get(w.slug);
        await query({ list: 'search', srsearch: `intitle:"${n.replace(/"/g, '')}"`, srlimit: '10', srprop: '' }, (q) => {
          found.set(w.slug, (q.search || []).map((x) => x.title).filter((t) => normTitle(bare(t)) === normTitle(n)));
        }, 1);
      }
      if (rest.length) all = await facts(todo.flatMap(tries));
      for (const w of rest) hits.set(w.slug, await decide(w));
      for (const w of todo) st[w.slug] = { at: Date.now(), v: hits.get(w.slug) || null };
      log(`BC の作品 ${todo.length} 件のうち ${todo.filter((w) => st[w.slug].v).length} 件の記事が見つかった`);
      flush();
    }
    return new Map(works.map((w) => [w.slug, st[w.slug]?.v || null]).filter(([, v]) => v));
  }

  /* この三日によく読まれた記事。新しい日の多い順から */
  async function top(now = new Date()) {
    const out = new Set();
    for (let back = 1; back <= 4 && out.size < 1600; back++) {
      const d = new Date(now.getTime() - back * DAY);
      const p = [d.getUTCFullYear(), String(d.getUTCMonth() + 1).padStart(2, '0'), String(d.getUTCDate()).padStart(2, '0')].join('/');
      const j = await get(`https://wikimedia.org/api/rest_v1/metrics/pageviews/top/ja.wikipedia/all-access/${p}`);
      const list = (j?.items?.[0]?.articles || []).map((a) => a.article.replace(/_/g, ' ')).filter((t) => !/^(メインページ|特別:|Wikipedia:|Portal:|ファイル:)/.test(t));
      for (const t of list) out.add(t);
    }
    return [...out];
  }
  /* きょうの日付の記事に並ぶ人・作品・出来事 → その行（「1911年 - ○○、俳優（+ 1998年）」） */
  async function day(now = new Date()) {
    const title = `${now.getMonth() + 1}月${now.getDate()}日`;
    let t = '';
    await query({ titles: title, prop: 'extracts', explaintext: '1' }, (q) => { t = q.pages?.[0]?.extract || t; }, 1);
    const ls = await links(title);
    const lines = t.split('\n').map((x) => x.trim()).filter((x) => /^(紀元前)?\d{1,4}年/.test(x));
    /* どの見出しの下か：できごと ／ 誕生日 ／ 忌日 */
    const part = new Map();
    let h = '';
    for (const raw of t.split('\n')) { const m = raw.match(/^==\s*([^=]+?)\s*==$/); if (m) h = m[1]; else part.set(raw.trim(), h); }
    const out = new Map();
    for (const l of ls) {
      if (DULL.test(l)) continue;
      const n = bare(l);
      if ([...n].length < 2) continue;
      /* 生まれた人・亡くなった人の行は、名前で始まるものだけ（「ジャン・マレー、俳優」の「俳優」を拾わない） */
      const line = lines.find((x) => x.includes(n) && (!/誕生|忌日/.test(part.get(x) || '') || x.replace(/^[^-－–—]*[-－–—]\s*/, '').startsWith(n)));
      if (line) out.set(l, { line, part: part.get(line) || '', date: title });
    }
    return out;
  }

  return { facts, addViews, text, links, mentioned, linksTo, pageOf, mapPages, top, day, isDis, flush, asked: () => asked };
}
