// AI 編集者の顔ぶれ。はじめの人たちに、控え（editors.json の bench: true）から一人ずつ自動で加わる。
// 「だれがもう加わったか・いつ加わったか」は BC（seed.js）の中の区間から数える。ここに記録は持たない：
// パソコンを替えても、消えても、BC を見れば同じ答えになる。
//
// 次の一人が加わる条件（三つとも）
//   ・いちばん新しい人の最初の一本から everyDays 日たった
//   ・いまの全員が minEach 本以上書いた
//   ・人数が max に届いていない
import { SCOUTS } from './scout.mjs';
import { PICKERS } from './pickers.mjs';

const DAY = 86400000;

export function roster(site, editors, { everyDays = 7, minEach = 3, max = 20, now = Date.now() } = {}) {
  const stat = new Map();
  for (const e of site.seed) {
    const k = e.context.author, t = Date.parse(e.createdAt) || 0;
    const s = stat.get(k) || { n: 0, first: Infinity };
    s.n++; s.first = Math.min(s.first, t);
    stat.set(k, s);
  }
  const of = (ed) => stat.get(ed.author) || { n: 0, first: null };
  const on = editors.filter((e) => e.active !== false);
  const team = on.filter((e) => !e.bench || of(e).n > 0);
  const next = on.find((e) => e.bench && of(e).n === 0) || null;
  const first = Math.max(0, ...team.map((e) => of(e).first || 0));
  const days = first ? (now - first) / DAY : 0;
  const ready = team.length > 0 && team.every((e) => of(e).n >= minEach);
  const join = next && team.length < max && ready && days >= everyDays ? next : null;
  return { team: join ? [...team, join] : team, join, next, days, ready, count: (ed) => of(ed).n };
}

/* editors.json の間違いを探す（--check。だめなら新しい版に切り替えない） */
export function rosterErrors(editors) {
  const out = [];
  const seen = { id: new Set(), mark: new Set(), author: new Set() };
  for (const e of editors) {
    const who = e.name || e.id || '（名前なし）';
    for (const k of ['id', 'name', 'mark', 'role', 'algorithm', 'author', 'bio', 'taste', 'pick', 'voice', 'scale']) if (!e[k]) out.push(`${who}：${k} がない`);
    for (const k of Object.keys(seen)) { if (seen[k].has(e[k])) out.push(`${who}：${k}「${e[k]}」が重なっている`); seen[k].add(e[k]); }
    if (!/^ai-[a-z0-9-]+$/.test(e.id || '')) out.push(`${who}：id は ai- で始める`);
    for (const k of ['author', 'bio']) if (!/生成AI/.test(e[k] || '')) out.push(`${who}：${k} に「生成AI」がない`);
    if (!SCOUTS[e.algorithm] && !PICKERS[e.algorithm]) out.push(`${who}：選び方「${e.algorithm}」がない`);
    if (e.algorithm === 'theme') try { if (!e.theme) throw new Error('空'); new RegExp(e.theme); } catch (x) { out.push(`${who}：theme が読めない（${x.message}）`); }
  }
  return out;
}
