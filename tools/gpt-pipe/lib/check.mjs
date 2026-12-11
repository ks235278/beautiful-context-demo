// GPT の答えを BC の決まりで確かめる（機械で見られる所だけ。事実の正しさは見られない）。
//   normalizeDraft … 答えを整え、作品を「すでにある／新しい」に振り分け、決まりに合わない所を errors に並べる
//   checkUrls      … 出典の URL を実際に開いて、生きているか確かめる
import { KINDS, findWork, normTitle, pairKey } from './site.mjs';

/* 見出しの幅：全角 1、半角 0.5（BC の見出しは一行 11 まで） */
export const width = (s) => [...String(s)].reduce((n, ch) => n + (/[ -~｡-ﾟ]/.test(ch) ? 0.5 : 1), 0);
const textLen = (s) => [...String(s).replace(/\s+/g, '')].length;
const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v)).trim();
const slugOk = (s) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s) && s.length <= 60;
const toSlug = (s) => str(s).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
const HYPE = /衝撃|実は|驚愕|神回|ヤバい|やばい|必見/;
const DESU = /(です|ます|でした|ました|ません)。/;   // かぎかっこの中（人の言葉）は除いてから見る

export function normalizeDraft(raw, site) {
  const errors = [];
  const warnings = [];
  if (!raw || typeof raw !== 'object') return { errors: ['答えが JSON ではありません'], warnings, draft: null };
  if (raw.status === 'no-connection') return { errors: [], warnings, draft: null, noConnection: str(raw.reason) || '理由なし' };

  /* 作品 */
  const side = (w, label) => {
    w = w || {};
    const ex = str(w.existingSlug);
    if (ex) {
      if (site.works.has(ex)) return { existing: ex, title: site.works.get(ex).title };
      errors.push(`${label}：existingSlug「${ex}」は BC にありません`);
      return { existing: '', title: str(w.title) };
    }
    const same = findWork(site, str(w.title));
    if (same && normTitle(same.title) === normTitle(w.title)) {
      warnings.push(`${label}：「${w.title}」は BC にすでにあるので、それを使う（${same.slug}）`);
      return { existing: same.slug, title: same.title };
    }
    const out = {
      title: str(w.title), type: str(w.type), year: str(w.year), creator: str(w.creator),
      slug: toSlug(w.slug || ''), summary: str(w.summary), commonsFile: str(w.commonsFile) || null
    };
    if (!out.title) errors.push(`${label}：title が空です`);
    if (!out.type) errors.push(`${label}：type が空です`);
    if (!/^\d{3,4}$/.test(out.year)) errors.push(`${label}：year は西暦の数字（例 "1963"）にしてください（いま「${out.year}」）`);
    if (!out.creator) errors.push(`${label}：creator が空です`);
    if (!slugOk(out.slug)) errors.push(`${label}：slug はローマ字の小文字とハイフンだけにしてください（いま「${w.slug}」）`);
    else if (site.works.has(out.slug)) errors.push(`${label}：slug「${out.slug}」は別の作品（${site.works.get(out.slug).title}）がすでに使っています`);
    if (!out.summary) errors.push(`${label}：summary が空です`);
    else if (textLen(out.summary) > 120) errors.push(`${label}：summary が長すぎます（${textLen(out.summary)}字。100字以内）`);
    return out;
  };
  const a = side(raw.a, 'a（左の作品）');
  const b = side(raw.b, 'b（右の作品）');
  const aSlug = a.existing || a.slug;
  const bSlug = b.existing || b.slug;
  if (aSlug && aSlug === bSlug) errors.push('a と b が同じ作品です');
  if (aSlug && bSlug && site.pairs.has(pairKey(aSlug, bSlug))) errors.push(`この二つ（${aSlug} と ${bSlug}）のつながりは BC にすでにあります。別の組にしてください`);

  /* 本文 */
  const c = raw.context || {};
  const ctx = {
    routeName: str(c.routeName), kind: str(c.kind), hub: str(c.hub),
    score: Array.isArray(c.score) ? c.score.map(Number) : [],
    headline: str(c.headline).replace(/\\n/g, '\n').replace(/\r/g, '').split('\n').map((s) => s.trim()).filter(Boolean).join('\n'),
    relation: str(c.relation), leftStation: str(c.leftStation), rightStation: str(c.rightStation),
    lead: str(c.lead).replace(/^<p>|<\/p>$/g, ''),
    paragraphs: (Array.isArray(c.paragraphs) ? c.paragraphs : []).map(str).filter(Boolean),
    slug: aSlug && bSlug ? `${aSlug}--${bSlug}` : ''
  };
  if (ctx.slug && site.slugs.has(ctx.slug)) errors.push(`区間の名前「${ctx.slug}」は BC にすでにあります`);
  const hl = ctx.headline.split('\n');
  if (hl.length !== 2) errors.push(`headline は改行で区切った二行にしてください（いま ${hl.length} 行）`);
  hl.forEach((l, i) => { if (width(l) > 11) errors.push(`headline の ${i + 1} 行目「${l}」が長すぎます（幅 ${width(l)}。全角11文字ぶん以内）`); });
  if (!KINDS.includes(ctx.kind)) errors.push(`kind は ${KINDS.join('／')} のどれかにしてください（いま「${ctx.kind}」）`);
  if (ctx.score.length !== 4 || ctx.score.some((n) => !Number.isInteger(n) || n < 1 || n > 5)) errors.push('score は 1〜5 の整数を四つにしてください');
  const rn = width(ctx.routeName);
  if (rn < 2 || rn > 12) errors.push(`routeName は4〜9字にしてください（いま「${ctx.routeName}」）`);
  if (!ctx.hub) errors.push('hub が空です');
  else if (textLen(ctx.hub) > 30) errors.push('hub が長すぎます（短い固有名詞に）');
  if (!/──/.test(ctx.relation)) errors.push('relation は「A ── hub ── B」の形にしてください');
  if (!ctx.leftStation || !ctx.rightStation) errors.push('leftStation と rightStation を入れてください');
  if (!ctx.lead) errors.push('lead（最初の一文）が空です');
  if (ctx.paragraphs.length < 2 || ctx.paragraphs.length > 4) errors.push(`paragraphs は2〜4段落にしてください（いま ${ctx.paragraphs.length}）`);
  const total = textLen(ctx.lead) + ctx.paragraphs.reduce((n, p) => n + textLen(p), 0);
  if (total > 600) errors.push(`本文が長すぎます（lead と段落で ${total} 字。450字前後、多くても600字まで）`);
  else if (total < 200) errors.push(`本文が短すぎます（lead と段落で ${total} 字。250〜450字）`);
  const all = [ctx.headline, ctx.lead, ...ctx.paragraphs].join('\n');
  const hype = all.match(HYPE);
  if (hype) errors.push(`煽る言葉「${hype[0]}」を使わないでください`);
  const desu = [ctx.lead, ...ctx.paragraphs].join('\n').replace(/「[^」]*」|『[^』]*』/g, '').match(DESU);
  if (desu) errors.push(`文体は「だ・である」にしてください（「${desu[0]}」がある）`);
  if (/<[a-z/][^>]*>/i.test(all)) errors.push('本文に HTML のタグを入れないでください');
  if (/https?:\/\/|www\./i.test([all, ctx.relation, ctx.hub, a.summary, b.summary, a.title, b.title].join('\n'))) errors.push('本文・題・紹介文に URL を入れないでください（URL は sources だけに）');

  /* 出典 */
  const seen = new Set();
  const sources = (Array.isArray(raw.sources) ? raw.sources : []).map((s) => ({
    claim: str(s.claim), title: str(s.title), site: str(s.site), url: str(s.url), primary: !!s.primary
  })).filter((s) => {
    if (!/^https?:\/\/[^\s]+$/.test(s.url)) { errors.push(`出典の URL がおかしい：「${s.url}」`); return false; }
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    if (!s.title || !s.site) errors.push(`出典 ${s.url} に title と site を入れてください`);
    return true;
  });
  if (sources.length < 2) errors.push(`出典は2件以上にしてください（いま ${sources.length}）`);
  if (sources.length > 6) errors.push('出典は5件までにしてください');
  if (!sources.some((s) => s.primary)) warnings.push('primary（もとの出どころ）の出典がありません');

  return { errors, warnings, draft: { a, b, aSlug, bSlug, context: ctx, sources } };
}

/* 出典を開いてみる。2xx は生きている。401/403/429 などは「機械お断り」で、確かめられないだけ */
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) BC-GPT-pipe (+https://github.com/ks235278/beautiful-context-demo)';
export async function checkUrls(sources, { timeoutMs = 15000 } = {}) {
  const one = async (url) => {
    for (const method of ['HEAD', 'GET']) {
      const ac = new AbortController();
      const t = setTimeout(() => ac.abort(), timeoutMs);
      try {
        const r = await fetch(url, { method, redirect: 'follow', signal: ac.signal, headers: { 'user-agent': UA, 'accept-language': 'ja,en;q=0.8' } });
        if (method === 'GET') r.body?.cancel().catch(() => {});
        if (r.ok) return { url, status: r.status, state: 'ok' };
        if (method === 'HEAD' && [400, 403, 405, 406, 429, 501].includes(r.status)) continue;
        if ([401, 403, 429, 451, 999].includes(r.status)) return { url, status: r.status, state: 'blocked' };
        return { url, status: r.status, state: 'dead' };
      } catch (e) {
        if (method === 'HEAD') continue;
        return { url, status: 0, state: e.name === 'AbortError' ? 'blocked' : 'dead', error: String(e.cause?.code || e.message) };
      } finally { clearTimeout(t); }
    }
    return { url, status: 0, state: 'dead' };
  };
  const results = await Promise.all(sources.map((s) => one(s.url)));
  const ok = results.filter((r) => r.state === 'ok').length;
  const dead = results.filter((r) => r.state === 'dead');
  const errors = dead.map((r) => `出典が開けません（${r.status || r.error}）：${r.url}。実際に開ける記事の URL に替えてください`);
  if (!dead.length && ok < 2) errors.push(`開いて確かめられた出典が ${ok} 件しかありません。開ける出典を2件以上にしてください`);
  return { results, errors };
}
