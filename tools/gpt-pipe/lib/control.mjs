// 運営（BC の manage.html の「AI の書き手」）からの指示を受けて、手元に覚えておくところ。
//
// 指示は決まった種類だけ（backend/migrations/18 の private.pipe_command_error と同じ）。届いた文をコマンドとして動かすことはない。
//   write・now        … 書く仕事。todo に入れ、当番より先に一本ずつ
//   pause・resume     … 自動で書くのを止める・また始める（人の編集者の依頼と、運営が頼んだ一本は、止めていても書く）
//   limit             … 一日の本数・間隔・時間帯・そのうち Claude に書かせる本数（config.json より優先。config.json は書き換えない）
//   editor            … AI 編集者を休ませる・また書かせる
//   update・restart   … 新しい版をすぐ見る・動かし直す（run.mjs が、書いていないときに行う）
// 覚える場所は state/control.json。動かし直しても、パソコンを立ち上げ直しても続く。
// 終わった指示の返事（acks）も、BC に届くまではここに残す（途中で線が切れても、返事が消えない）。
import fs from 'node:fs';

const LIMITS = { maxPerDay: [0, 60], everyMinutes: [15, 1440], fromHour: [0, 23], toHour: [1, 24], claudePerDay: [0, 60] };
const str = (v, n) => (typeof v === 'string' ? v.replace(/[\u0000-\u001f]+/g, ' ').trim().slice(0, n) : '');
const EDITOR = /^ai-[a-z0-9-]{1,36}$/;

export function openControl(file, { cfg, editors, isTeam = () => true }) {
  let d;
  try { d = JSON.parse(fs.readFileSync(file, 'utf8')); } catch { d = {}; }
  d = { paused: !!d.paused, limit: d.limit || {}, rest: d.rest || [], todo: d.todo || [], acks: d.acks || [], want: d.want || null };
  const save = () => { const t = `${file}.tmp`; fs.writeFileSync(t, JSON.stringify(d, null, 1)); fs.renameSync(t, file); };
  const ack = (id, ok, message = '') => { if (id) d.acks.push({ id, ok, message: String(message).slice(0, 1900) }); save(); };
  /* いま効いている決まり */
  const rules = () => ({ maxPerDay: cfg.maxPerDay, everyMinutes: cfg.schedule.everyMinutes, fromHour: cfg.schedule.fromHour, toHour: cfg.schedule.toHour, claudePerDay: cfg.claude?.maxPerDay ?? 10, ...d.limit });
  const nameOf = (id) => editors().find((e) => e.id === id)?.name || id;

  const does = {
    write(id, a) {
      const t = { id, kind: 'write', a: str(a.a, 120), b: str(a.b, 120), note: str(a.note, 400), editor: str(a.editor, 40), tries: 0 };
      if (!t.a) return [false, '一つ目の名前がありません'];
      if (t.editor && !editors().some((e) => e.id === t.editor)) return [false, `AI 編集者「${t.editor}」はいません`];
      d.todo.push(t);
    },
    now(id, a) {
      const editor = str(a.editor, 40);
      if (editor && !editors().some((e) => e.id === editor)) return [false, `AI 編集者「${editor}」はいません`];
      d.todo.push({ id, kind: 'now', editor, tries: 0 });
    },
    pause() { d.paused = true; return [true, '自動で書くのを止めました']; },
    resume() { d.paused = false; return [true, 'また書き始めます']; },
    limit(id, a) {
      const next = { ...d.limit };
      for (const [k, v] of Object.entries(a)) {
        const r = LIMITS[k];
        if (!r || !Number.isInteger(v) || v < r[0] || v > r[1]) return [false, `「${str(k, 20)}」の値が正しくありません`];
        next[k] = v;
      }
      const s = { ...rules(), ...next };
      if (s.fromHour >= s.toHour) return [false, `時間帯が正しくありません（${s.fromHour}〜${s.toHour}時）`];
      d.limit = next;
      return [true, `一日 ${s.maxPerDay} 本まで、${s.everyMinutes} 分ごと、${s.fromHour}〜${s.toHour} 時、Claude は一日 ${s.claudePerDay} 本まで`];
    },
    editor(id, a) {
      if (!EDITOR.test(a.id || '') || typeof a.active !== 'boolean' || !editors().some((e) => e.id === a.id)) return [false, 'その AI 編集者はいません'];
      if (!isTeam(a.id)) return [false, `${nameOf(a.id)}はまだ控えの人です（順番が来ると自動で加わります）`];
      d.rest = d.rest.filter((x) => x !== a.id);
      if (!a.active) d.rest.push(a.id);
      return [true, a.active ? `${nameOf(a.id)}はまた書きます` : `${nameOf(a.id)}を休ませました`];
    },
    update(id) { d.want = { id, what: 'update' }; },
    restart(id) { d.want = { id, what: 'restart' }; }
  };

  return {
    rules,
    paused: () => d.paused,
    resting: () => d.rest,
    /* 指示を一つ受け取る。すぐ終わるものは返事を積み、時間のかかるものは覚えておく。戻り値は記録に書く一行 */
    take({ id, kind, args }) {
      if (d.todo.some((t) => t.id === id) || d.acks.some((a) => a.id === id)) return null;   // もう受け取っている
      if (!Object.hasOwn(does, kind)) { ack(id, false, 'この版のプログラムは、その指示を知りません'); return `知らない指示：${str(kind, 20)}`; }
      const r = does[kind](id, args && typeof args === 'object' ? args : {});
      if (r) ack(id, ...r); else save();
      const t = d.todo.find((x) => x.id === id);
      return r ? `${r[0] ? '' : '× '}${r[1]}` : t ? `${t.kind === 'write' ? `「${t.a}」${t.b ? ` × 「${t.b}」` : ''}を書く` : `${t.editor ? nameOf(t.editor) : '次の当番'}が一本書く`}` : kind === 'update' ? '新しい版を見に行く' : '動かし直す';
    },
    /* 運営が取り消した指示を捨てる（書いている途中のものは、書き終わる） */
    drop(ids) { const n = d.todo.length; d.todo = d.todo.filter((t) => !ids.includes(t.id)); if (d.todo.length !== n) save(); return n - d.todo.length; },
    open: () => d.todo.map((t) => t.id),
    todo: () => d.todo,
    /* 次に書くもの。始めるたびに数え、二度途中で消えたら（パソコンが落ちたなど）あきらめる */
    begin() {
      const t = d.todo[0];
      if (!t) return null;
      if (t.tries >= 2) { d.todo.shift(); ack(t.id, false, '二度とも、書いている途中でプログラムが止まりました'); return null; }
      t.tries++; save();
      return { ...t };
    },
    later(id) { const t = d.todo.find((x) => x.id === id); if (t) { t.tries = Math.max(0, t.tries - 1); save(); } },   // 利用枠などで、今は書けない
    end(id, ok, message) { d.todo = d.todo.filter((t) => t.id !== id); ack(id, ok, message); },
    want: () => d.want,
    wanted(ok, message) { const w = d.want; d.want = null; ack(w?.id, ok, message); },
    acks: () => d.acks,
    acked(id) { d.acks = d.acks.filter((a) => a.id !== id); save(); }
  };
}

/* 記録の行から、人やパソコンを指すもの・合言葉を落とす（様子は BC の運営者だけが読めるが、要らないものは送らない） */
export const scrub = (s) => String(s ?? '').replace(/[A-Za-z]:[\\/]+Users[\\/]+[^\\/\s"'：）)]+/gi, '~').replace(/\/(?:Users|home)\/[^/\s"']+/g, '~')
  .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '（メール）').replace(/\b(?:bcp_|gh[pousr]_|github_pat_|sk-)[\w-]+/g, '（鍵）');
