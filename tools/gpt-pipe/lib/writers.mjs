// だれが書くか。いつもは ChatGPT（gpt.mjs）。利用枠が尽きた・ログインが切れたときは Claude（claude.mjs）が代わりに書く。
// ChatGPT は一時間ごとに試し直し、使えるようになれば自分で戻る。Claude が入っていない・ログインしていないパソコンでは、いままでどおり ChatGPT だけ。
//   usable(auto)  … いま書ける人（いなければ ''）。auto：機械の当番のぶん。Claude は一日 claude.maxPerDay 本まで（人が頼んだものは数えない）
//   run(…)        … 一回書かせる。枠が尽きたら、その場で次の人に同じ文を渡す（組は選び直さない）
import { loginStatus, runGpt, GptError } from './gpt.mjs';
import { claudeStatus, runClaude } from './claude.mjs';

const MIN = 60000;
export const LABEL = { codex: 'ChatGPT', claude: 'Claude' };

export function openWriters(cfg, { claudeToday = () => 0, claudePerDay = () => cfg.claude?.maxPerDay ?? 10 } = {}) {
  const W = {
    codex: { login: () => loginStatus(cfg), run: runGpt, model: () => cfg.codex?.model || 'gpt-6-luna' },
    claude: { login: () => claudeStatus(cfg), run: runClaude, model: () => cfg.claude?.model || 'sonnet' }
  };
  const st = Object.fromEntries(Object.keys(W).map((k) => [k, { until: 0, code: '', why: '', login: null, real: '' }]));
  const order = () => (cfg.claude?.enabled === false ? ['codex'] : ['codex', 'claude']);
  /* ログインは、できていれば 30 分、できていなければ 10 分、覚えておく */
  const login = (k) => {
    const s = st[k];
    if (!s.login || Date.now() - s.login.at > (s.login.ok ? 30 : 10) * MIN) s.login = { ...W[k].login(), at: Date.now() };
    return s.login;
  };
  const capped = (k, auto) => k === 'claude' && auto && claudeToday() >= claudePerDay();
  const can = (k, auto) => Date.now() >= st[k].until && !capped(k, auto) && login(k).ok;
  const rest = (k, e) => {
    const s = st[k], now = Date.now();
    s.code = e.code; s.why = e.message;
    if (e.code === 'LOGIN' || e.code === 'SETUP') s.login = { ok: false, text: e.message, at: now };
    /* いつ戻るかを教えてくれたら、それまで（15 分〜6 時間）。教えてくれなければ一時間。待っても答えが来なかったときは 30 分 */
    s.until = e.code === 'LIMIT' ? (e.until > now ? Math.min(Math.max(e.until + MIN, now + 15 * MIN), now + 360 * MIN) : now + 60 * MIN) : now + 30 * MIN;
  };

  return {
    usable: (auto = false) => order().find((k) => can(k, auto)) || '',
    /* だれも書けないときの、わけと、次に試す時刻（書けるなら null） */
    stuck(auto = true) {
      if (this.usable(auto)) return null;
      const c = st.codex, limited = Date.now() < c.until;
      const why = limited ? (c.code === 'LIMIT' ? 'ChatGPT の利用枠に達しました' : `ChatGPT がいま使えません（${c.why}）`) : 'ChatGPT にログインしていません';
      const k = st.claude, other = !order().includes('claude') || k.login?.missing ? '' : capped('claude', auto) ? `。Claude の今日の分（${claudePerDay()} 本）も書き終えました`
        : Date.now() < k.until ? (k.code === 'LIMIT' ? '。Claude の枠も尽きました' : k.code === 'LOGIN' ? '。Claude のログインも切れています' : '。Claude もいま使えません') : k.login && !k.login.ok ? `。Claude は${k.login.text}` : '';
      const at = order().map((x) => Math.max(st[x].until, st[x].login && !st[x].login.ok ? st[x].login.at + 10 * MIN : 0)).filter((t) => t > Date.now());
      return { why: why + other, until: at.length ? Math.min(...at) : Date.now() + 10 * MIN };
    },
    /* onStart(名前, モデル) は、書き始めるたび（交代したときも）。onSwitch(前の人, わけ, 次の人) は、交代したとき */
    async run({ prompt, schemaPath, signal, auto = false, onEvent = () => {}, onStart = () => {}, onSwitch = () => {} }) {
      let first = null, from = '';
      for (const k of order()) {
        if (!can(k, auto)) continue;
        if (first) onSwitch(from, first, k);
        onStart(k, W[k].model());
        try {
          const r = await W[k].run({ cfg, prompt, schemaPath, signal, onEvent });
          st[k].code = st[k].why = ''; st[k].real = r.model || W[k].model();
          return { ...r, writer: k, model: st[k].real, limited: first?.code === 'LIMIT' };
        } catch (e) {
          if (!(e instanceof GptError) || !['LIMIT', 'LOGIN', 'SETUP', 'TIMEOUT'].includes(e.code)) throw e;
          rest(k, e);
          if (e.code === 'TIMEOUT') throw e;
          if (!first) { first = e; from = k; }
        }
      }
      const s = this.stuck(auto);
      throw first || new GptError(/ログイン/.test(s?.why || '') ? 'LOGIN' : 'LIMIT', s?.why || 'いま書ける人がいません');
    },
    /* 運営に見せる様子 */
    state: () => order().map((k) => ({ id: k, name: LABEL[k], model: st[k].real || W[k].model(), ok: login(k).ok, text: login(k).text, missing: !!login(k).missing,
      rest: Date.now() < st[k].until ? { until: new Date(st[k].until).toISOString(), why: st[k].why } : null,
      ...(k === 'claude' ? { today: claudeToday(), perDay: claudePerDay() } : {}) }))
  };
}
