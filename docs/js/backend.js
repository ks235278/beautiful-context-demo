/* Beautiful Context — Supabase の窓口（window.BCBackend）。

   読むもの（コンテクスト・作品・編集者）は、いままでどおりサイトのファイル（data/。元は seed.js）から読む。ここが受け持つのは「人ごとのもの」だけ：
     ログイン …… メールアドレスとパスワード（signUp・signInWithPassword。パスワードを忘れたら resetPasswordForEmail）、
                 メールに届く 6桁のコード（signInWithOtp → verifyOtp）。Google・Apple は config.js で開けたときだけ（methods()）
     表示名 …… profiles.display_name（コメントに出る名前。Google の本名は使わない）
     フォロー・共感 …… follows・reactions（本人の行だけ書ける。数はトリガーが editor_stats・context_stats に足す）
     コメント …… comments（送ったらすぐ、だれにでも見える。隠されたものは、書いた本人と運営にだけ返る）
   約束：
     ・最初の一コマを待たせない。supabase-js（約 218KB）は、ページを描き終えて手が空いてから読み込む
     ・Supabase が止まっていても、読むことはすべてできる。数とコメントは、この端末の控え（bc-cache-v3）で出す
     ・送れなかった書き込みは outbox（localStorage の bc-outbox）に積み、ログイン・online・画面に戻ったときに送り直す
   守りは RLS（backend/schema.sql）。ここでの出し分け（運営者かどうか）は見た目のためだけ。
   画面の側（app.js・render.js）はこれを直接は呼ばない。BCSocial・BCStore が、今までと同じ関数の名前のまま使う。 */
(() => {
  const C = window.BC_CONFIG || {};
  const ON = C.backend === 'supabase' && !!C.supabaseUrl && !!C.supabaseAnonKey;
  const SRC = document.currentScript ? document.currentScript.src : '';
  const K = { auth: 'bc-auth', me: 'bc-me', outbox: 'bc-outbox', cache: 'bc-cache-v3', burn: 'bc-burn' };
  const MINUTE = 60 * 1000;

  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const take = (k) => { try { const v = sessionStorage.getItem(k); sessionStorage.removeItem(k); return v; } catch (e) { return null; } };
  const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 300));
  const quiet = (p) => { if (p && p.catch) p.catch(() => {}); };

  const has = (k) => { try { return localStorage.getItem(k) != null; } catch (e) { return false; } };

  /* 「ログインしたままにする」（見本のログインの画面）。セッションはいつも localStorage（どのタブでも同じ一つ。タブごとに分けると、
     ほかのタブがセッションの無いままログイン中に見え、書き込みが消える）。外してログインしたときは、印（bc-remember = '0'）と、
     ブラウザを閉じると消えるクッキー（bc-live）を置く。次に開いて、印があるのにクッキーが無ければ（＝一度閉じた）、ready() がこの端末のセッションを捨てる */
  const REMEMBER = 'bc-remember', LIVE = 'bc-live';
  const remembered = () => { try { return localStorage.getItem(REMEMBER) !== '0'; } catch (e) { return true; } };
  const live = () => { document.cookie = `${LIVE}=1; path=/; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`; };
  /* on：このログインで決めた値。undefined はそのまま（メールのコード・リンクで続ける手続きは、始めたときの値を使う） */
  const setRemember = (on) => {
    if (on === undefined) return;
    try { if (on === false) localStorage.setItem(REMEMBER, '0'); else localStorage.removeItem(REMEMBER); } catch (e) {}
    live();
  };
  const expired = !remembered() && !new RegExp(`(?:^|;\\s*)${LIVE}=1`).test(document.cookie);
  /* Google・メールのリンクから戻ったところか（?code=。名前がちょうど code のときだけ） */
  const hasCode = () => new URLSearchParams(location.search).has('code');
  /* 閉じたあとに開いた：supabase-js を作る前に、前のセッションをこの端末から外す（URL に ?code= があっても生かさない。
     生かすと、だれかが送ったリンク一つで前の人のセッションが戻る）。サーバーでの取り消しは ready() が revoke() で */
  let stale = null;
  if (expired) {
    try {
      stale = localStorage.getItem(K.auth);
      localStorage.removeItem(K.auth); localStorage.removeItem(K.auth + '-user');
      if (!hasCode()) localStorage.removeItem(REMEMBER);   // ?code= の続き（外したまま始めた登録の確かめなど）は、外したままにする
    } catch (e) {}
  }

  /* ---------- 知らせ ----------
     'auth'   … ログイン・ログアウト・表示名が変わった（{ event: 'login' | 'in' | 'out' | 'profile' | 'recovery', method, isNew, needsName }）
                'recovery' はパスワードを忘れた人がメールのリンクで戻ってきた（ログインはできている。画面は新しいパスワードを聞く → updatePassword）
     'data'   … サーバーから読んだ値で控えが変わった（数・コメント・自分のフォロー）
     'notice' … 利用者に一言伝えたいこと（送れなかったコメントなど） */
  const subs = { auth: new Set(), data: new Set(), notice: new Set() };
  const emit = (ev, v) => subs[ev].forEach((fn) => { try { fn(v); } catch (e) {} });
  let dataQueued = false;
  const changed = () => {
    if (dataQueued) return;
    dataQueued = true;
    setTimeout(() => { dataQueued = false; emit('data'); }, 0);
  };
  /* store.js・social.js が、ログインの前にこの端末で押したもの（フォロー・共感）を渡す口 */
  const providers = {};

  /* ---------- 控え ----------
     最後にサーバーから読んだ値。次に開いたとき、一コマ目から数とコメントを出す（ネットを待たない） */
  let cache = read(K.cache, null);
  if (!cache || typeof cache !== 'object') cache = {};
  cache.ids = cache.ids || {};             // seed の id（legacy_id）・'slug:<slug>'・uuid → Supabase の contexts.id（開いたもの・共感したものだけ）
  cache.rev = cache.rev || {};             // contexts.id → seed の id（legacy_id が無ければ uuid のまま）
  cache.stats = cache.stats || {};         // contexts.id → { r: 共感の数, c: 公開中のコメントの数 }
  cache.followers = cache.followers || {}; // 編集者の id → フォロワー数（editor_stats）
  cache.comments = cache.comments || {};   // seed の id → { at, list }（開いたコンテクストのコメント）
  cache.notes = cache.notes || {};         // 編集者の id → { at, list }（その人のページのひとこと）
  cache.ed = cache.ed || null;             // { uid, editor }  自分が編集者なら、その行（自分のページの印を一コマ目から出す）
  cache.mine = cache.mine || null;         // { uid, follows: [編集者の id], liked: [contexts.id] }  サーバーにある自分の分
  const save = () => {
    /* コメントの控えは、新しく読んだ 40 本分だけ持つ（端末の localStorage を食わない） */
    const keys = Object.keys(cache.comments);
    if (keys.length > 40) keys.sort((a, b) => cache.comments[b].at - cache.comments[a].at).slice(40).forEach((k) => delete cache.comments[k]);
    /* id と数の控えも、増えすぎたら古いものから捨てる（また聞けばよい）。共感したものは残す */
    const known = Object.keys(cache.rev);
    if (known.length > 600) {
      const liked = new Set((cache.mine && cache.mine.liked) || []);
      const old = new Set(known.filter((id) => !liked.has(id)).slice(0, known.length - 400));
      old.forEach((id) => { delete cache.rev[id]; delete cache.stats[id]; });
      Object.keys(cache.ids).forEach((k) => { if (old.has(cache.ids[k])) delete cache.ids[k]; });
    }
    write(K.cache, cache);
  };

  /* いまの利用者。supabase-js のセッション（bc-auth）が端末に残っているときだけ、控え（bc-me）を信じる */
  let me = has(K.auth) && !expired ? read(K.me, null) : null;
  /* 控えだけが残っていた（ブラウザを閉じてセッションを捨てる・ほかでログアウトした）：起動の signedOut() で 'out' を出し、
     サーバーから写したフォロー・共感をこの端末から消す（次にこの端末を使う人に見せない） */
  let dropped = false;
  if (!me) { dropped = !!read(K.me, null); write(K.me, null); }

  /* ---------- outbox：送れなかった書き込み ----------
     { kind: 'follow' | 'react', key, on, uid }   同じ相手への古い操作は消し、最後のものだけ残す
     { kind: 'comment', key, slug, uid, item }    届くまでは「送信中」の印で、本人にだけ見せておく */
  let outbox = read(K.outbox, []);
  if (!Array.isArray(outbox)) outbox = [];
  const keep = () => write(K.outbox, outbox.length ? outbox : null);
  function queue(op) {
    if (op.kind !== 'comment') outbox = outbox.filter((o) => !(o.kind === op.kind && o.key === op.key));
    outbox.push(op);
    keep();
  }
  const drop = (op) => { outbox = outbox.filter((o) => o !== op); keep(); };

  /* ---------- supabase-js を、要るときに一度だけ読み込む ---------- */
  const vendorUrl = () => {
    try {
      const u = new URL('vendor/supabase.js', SRC || location.href);
      const v = /[?&]v=([^&]+)/.exec(SRC);
      if (v) u.search = 'v=' + v[1];
      return u.href;
    } catch (e) { return 'js/vendor/supabase.js'; }
  };
  /* 電波の悪いところで画面を待たせない。timeoutMs を超えた通信は打ち切る（書き込みは outbox に残る）。
     メールを送る POST だけは長く待つ（サーバーが SMTP の返事を待っている。ふつうは 2〜3 秒、サーバー側の上限は 10 秒） */
  const sendsMail = (u) => /\/auth\/v1\/(signup|recover|resend|otp)(\?|$)/.test(String((u && u.url) || u));
  const fetchT = (input, init) => {
    const ctl = new AbortController();
    const outer = init && init.signal;
    if (outer) { if (outer.aborted) ctl.abort(); else outer.addEventListener('abort', () => ctl.abort(), { once: true }); }
    const t = setTimeout(() => ctl.abort(), sendsMail(input) ? 15000 : (+C.timeoutMs || 6000));
    return window.fetch(input, Object.assign({}, init, { signal: ctl.signal })).finally(() => clearTimeout(t));
  };
  /* 最初の一コマを描き終えたか（load のあと、次の描画のあと、手が空いたとき）。それまで supabase-js を読み込まない。
     Google から戻ったとき（?code=）だけは待たない（すぐにログインを済ませる） */
  const URGENT = hasCode();
  /* 閉じる前のセッションを、サーバーで取り消す（その refresh token で一度だけ入り直し、そのセッションを logout）。
     端末の storage には書かない。取り消せなければ（もう切れている・ネットが無い）それまで */
  async function revoke(raw) {
    try {
      const s = JSON.parse(raw), rt = s && (s.refresh_token || (s.currentSession && s.currentSession.refresh_token));
      if (!rt) return;
      const h = { apikey: C.supabaseAnonKey, 'Content-Type': 'application/json' };
      const r = await fetchT(`${C.supabaseUrl}/auth/v1/token?grant_type=refresh_token`, { method: 'POST', headers: h, body: JSON.stringify({ refresh_token: rt }) });
      if (!r.ok) return;
      const t = await r.json();
      if (t && t.access_token) await fetchT(`${C.supabaseUrl}/auth/v1/logout?scope=local`, { method: 'POST', headers: Object.assign({ Authorization: 'Bearer ' + t.access_token }, h) });
    } catch (e) {}
  }
  /* いまのセッションを、すぐに取り消す。access token がまだ生きていれば logout だけで済む（ページを閉じても届くように keepalive） */
  function revokeNow(raw) {
    try {
      const s = JSON.parse(raw);
      if (s && s.access_token && s.expires_at * 1000 > Date.now() + 5000) {
        return fetchT(`${C.supabaseUrl}/auth/v1/logout?scope=local`, { method: 'POST', keepalive: true,
          headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + s.access_token } });
      }
    } catch (e) {}
    return revoke(raw);
  }
  /* Google の画面で取りやめたときなどは ?error=（または #error=）が付いて戻る。# は画面の道にすぐ書き換わるので、読み込んだときに控える */
  let backErr = (() => {
    const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
    return { code: q.get('error') || h.get('error') || '', detail: q.get('error_code') || h.get('error_code') || '', hash: h.has('error') };
  })();
  const painted = new Promise((resolve) => {
    const go = () => requestAnimationFrame(() => setTimeout(() => idle(resolve), 0));
    if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  });
  /* 人が押した操作は、ページの画像を待たない（最初の一コマを待つのは、裏で動くものだけ） */
  let wakeUp = null;
  const woken = new Promise((resolve) => { wakeUp = resolve; });
  let client = null, loading = null;
  const loadNow = () => { wakeUp(); return load(); };
  function load() {
    if (!ON) return Promise.reject(new Error('off'));
    if (client) return Promise.resolve(client);
    if (loading) return loading;
    loading = (URGENT ? Promise.resolve() : Promise.race([painted, woken])).then(() => new Promise((resolve, reject) => {
      const make = () => {
        try {
          client = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, {
            auth: { flowType: 'pkce', persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storageKey: K.auth },
            global: { fetch: fetchT }
          });
        } catch (e) { reject(e); return; }
        /* コールバックの中で Supabase を待たない（supabase-js の決まり。中で await すると固まる） */
        client.auth.onAuthStateChange((event, session) => {
          if (event === 'PASSWORD_RECOVERY') recovering = true;   // ready() が見る（下の setTimeout より先に立てる）
          setTimeout(() => quiet(onAuth(event, session)), 0);
        });
        resolve(client);
      };
      if (window.supabase && window.supabase.createClient) { make(); return; }
      const s = document.createElement('script');
      s.src = vendorUrl();
      s.async = true;
      s.onload = () => (window.supabase && window.supabase.createClient ? make() : reject(new Error('load')));
      s.onerror = () => reject(new Error('load'));
      document.head.appendChild(s);
    }));
    loading.catch(() => { loading = null; });
    return loading;
  }

  /* ---------- 失敗を日本語の一言に ---------- */
  /* パスワードの決まり（見本：英数字を組み合わせて8文字以上）。ダッシュボードの Password Requirements と同じにしておく。
     問題なければ ''。72 は Supabase（bcrypt）が読む上限 */
  function passwordProblem(pw) {
    const s = String(pw || '');
    if (s.length < 8) return 'パスワードは8文字以上にしてください';
    if (new Blob([s]).size > 72) return 'パスワードが長すぎます（72バイトまで）';
    if (!/[A-Za-z]/.test(s) || !/[0-9]/.test(s)) return 'パスワードは英字と数字を組み合わせてください';
    return '';
  }
  const fail = (code, extra) => Object.assign(new Error(code), { code }, extra || {});
  const isNetwork = (e) => !e || e.status === 0 || e.message === 'load' || e.name === 'AuthRetryableFetchError' || e.name === 'AbortError' ||
    (!e.code && /fetch|network|abort|load failed|timeout/i.test(String(e.message || e)));
  function message(e) {
    const code = String((e && e.code) || '');
    /* 5xx はネットではなくサーバー側の失敗（例：確認メールを送れない）。isNetwork は送り直しの判断にも使うので、ここで先に分ける */
    if (e && e.status >= 500) return `こちらの不具合でうまくいきませんでした（${e.status}）。少し時間をおいて、もう一度どうぞ`;
    /* 切れているのか、遅くて打ち切ったのかは見分けられない */
    if (isNetwork(e)) return 'つながりにくいようです。少し時間をおいて、もう一度どうぞ';
    /* プロジェクト全体の 1 時間の上限（同じアドレスの 60 秒とは別。code は同じで message だけが違う） */
    if (code === 'over_email_send_rate_limit' && /^email rate limit/i.test(e.message || '')) return 'いま、メールの送信が混み合っています。しばらくたってから（長くて1時間ほど）、もう一度どうぞ';
    if (e && e.status === 401) return 'ログインの期限が切れました。もう一度ログインしてください';
    if (code === 'over_email_send_rate_limit' || code === 'over_request_rate_limit' || (e && e.status === 429))
      return '短い時間に何度も送られています。少し時間をおいてください';
    /* パスワードでのログイン（signIn が e.via = 'password' を付ける）。どちらが違うかは言わない（登録の有無を漏らさない） */
    if (code === 'invalid_credentials' && e.via === 'password') return 'メールアドレスかパスワードが違います';
    if (code === 'otp_expired' || code === 'invalid_credentials') return 'コードが違うか、期限が切れています。もう一度送ってください';
    if (code === 'email_not_confirmed') return 'メールアドレスの確認がまだです。届いたメールのコードを入れてください';
    if (code === 'weak_password' || code === 'bc_weak_password') return e.detail || 'もっと強いパスワードにしてください（英字と数字を組み合わせて8文字以上）';
    if (code === 'same_password') return 'いまと同じパスワードです。別のものにしてください';
    if (code === 'user_already_exists' || code === 'email_exists') return 'このメールアドレスはもう登録されています。ログインしてください';
    if (code === 'bc_name') return '表示名を入れてください';
    if (code === 'bc_terms') return '利用規約・プライバシーポリシーへの同意が要ります';
    if (code === 'bc_off' || code === 'provider_disabled' || code === 'email_provider_disabled') return 'いまはこの方法でログインできません（準備中です）';
    if (code === 'reauthentication_needed' || code === 'session_not_found' || (e && e.name === 'AuthSessionMissingError')) return 'もう一度ログインしてから変えてください';
    if (code === 'email_address_invalid' || code === 'validation_failed') return 'メールアドレスを確かめてください';
    if (code === 'email_address_not_authorized') return 'いまはこのアドレスにメールを送れません（準備中です）';
    if (code === 'signup_disabled') return 'いまは新しいアカウントを作れません';
    /* サーバーにまだ関数・表が無い（migration を流す前） */
    if (code === 'PGRST202' || code === 'PGRST205' || code === '42P01' || code === '42883') return 'いまは使えません（準備中です）';
    /* schema.sql が日本語で理由を書いた 42501（編集者は退会できない など）は、その文のまま。PostgREST の英語の文は一言に */
    if (code === '42501') return e && /[^\x00-\x7f]/.test(e.message || '') ? e.message : '権限がありません';
    if (code === '54000' || code === '22023') return e.message;   // schema.sql の言葉のまま（送りすぎ・表示名が要る）
    if (code === '23505') return 'もう登録されています';
    if (code === '23514') return '空の項目か、長すぎる項目があります（路線名 40 字・キャッチコピー 80 字・要約 220 字まで）';
    if (code === 'bc_image_big') return '画像が大きすぎます（2MB まで）';
    if (code === 'bc_work') return '二つの作品の名前を入れてください';
    if (code === 'bc_same_work') return '同じ作品どうしはつなげません';
    return '送れませんでした' + (code ? '（' + code + '）' : '');
  }

  /* ---------- コンテクストの id（seed の id ⇄ Supabase の uuid） ----------
     見本は contexts.legacy_id に seed の id が入っている。開いた一本・共感したものだけを、そのつど聞いて控える。
     以前は全部の id と数を読んでいたが、つながりが増えるほど重く、端末の控えもあふれる（3,000 本で約 140 万字。2026-12-11） */
  const ID_COLS = 'id, legacy_id, slug, context_stats(reactions, comments)';
  function learn(x) {
    if (!x || !x.id) return null;
    cache.ids[x.id] = x.id; cache.ids['slug:' + x.slug] = x.id;
    if (x.legacy_id) cache.ids[x.legacy_id] = x.id;
    cache.rev[x.id] = x.legacy_id || x.id;
    const s = Array.isArray(x.context_stats) ? x.context_stats[0] : x.context_stats;
    if (s) cache.stats[x.id] = { r: s.reactions, c: s.comments };
    return x.id;
  }
  const sid = (e) => (e && ((e.remote && e.id) || cache.ids[e.id] || (e.context && cache.ids['slug:' + e.context.slug]))) || null;
  const nowhere = new Map();   // サーバーに無かったもの（この端末で作っただけのもの・まだ写していない新しい区間）→ 聞いた時刻。5 分は聞き直さない
  async function idOf(e) {
    const known = sid(e);
    if (known || !e || Date.now() - (nowhere.get(e.id) || 0) < 5 * MINUTE) return known;
    const c = await load(), slug = e.context && e.context.slug;
    const ask = async (col, v) => {
      const { data, error, status } = await c.from('contexts').select(ID_COLS).eq(col, v).limit(1);
      if (error) throw Object.assign(error, { status });
      return learn(data[0]);
    };
    const id = (await ask('legacy_id', e.id)) || (slug ? await ask('slug', slug) : null);
    if (id) { save(); changed(); } else nowhere.set(e.id, Date.now());
    return id;
  }

  /* ---------- 自分の分（表示名・役割・フォロー・共感） ---------- */
  async function loadMine() {
    if (!me) return;
    const c = await load();
    const uid = me.uid;
    const [p, f, r] = await Promise.all([
      c.from('profiles').select('display_name, role, status, created_at').eq('id', uid).maybeSingle(),
      c.from('follows').select('editor_id').eq('user_id', uid),
      c.from('reactions').select('context_id, context:contexts(id, legacy_id, slug)').eq('user_id', uid)
    ]);
    const err = p.error || f.error || r.error;
    if (err) throw err;
    /* コメントを表示しない相手（migration 13）。表がまだ無い・読めないときは null（端末の控えをそのまま使い、消さない） */
    let mutes = null;
    try {
      const m = await c.from('user_mutes').select('muted_user_id').eq('user_id', uid);
      if (!m.error) mutes = m.data.map((x) => x.muted_user_id);
    } catch (e) {}
    if (!me || me.uid !== uid) return;
    if (p.data) { me.name = p.data.display_name || ''; me.role = p.data.role; me.status = p.data.status; }
    delete me.nameUnknown;
    write(K.me, me);
    r.data.forEach((x) => learn(x.context));   // 共感したものの、この画面での id（いま公開していないものは来ない）
    cache.mine = { uid, follows: f.data.map((x) => x.editor_id), liked: r.data.map((x) => x.context_id), named: true, mutes, at: Date.now() };
    save(); changed();
    /* 編集者なら、自分の行も（自分のページに「直す」「書く」を出す。メニューの名前から自分のページへ行ける） */
    if (me.role === 'editor' || me.role === 'operator') quiet(myEditor(true).then(changed));
    else if (cache.ed) { cache.ed = null; save(); }
  }
  async function loadCounts() {
    const c = await load();
    const { data, error } = await c.from('editor_stats').select('editor_id, followers');
    if (error) throw error;
    data.forEach((x) => { cache.followers[x.editor_id] = x.followers; });
    cache.followersAt = Date.now();
    save(); changed();
  }
  async function loadStat(id) {
    const c = await load();
    const { data, error } = await c.from('context_stats').select('reactions, comments').eq('context_id', id).maybeSingle();
    if (error) throw error;
    if (data) { cache.stats[id] = { r: data.reactions, c: data.comments }; save(); changed(); }
  }
  const mineOk = () => !!(me && cache.mine && cache.mine.uid === me.uid);

  /* ---------- 送る ---------- */
  const COLS = 'id, user_id, display_name, body, status, created_at';
  /* GPT への依頼（connection_requests）で画面が読む列 */
  const GPT_COLS = 'id, a_title, b_title, note, status, result, message, created_at, started_at, finished_at';
  const toComment = (r) => ({ id: r.id, uid: r.user_id || '', name: r.display_name, text: r.body, at: r.created_at, hidden: r.status !== 'approved' });
  async function send(c, op) {
    if (op.kind === 'follow') {
      const q = op.on
        ? c.from('follows').upsert({ editor_id: op.key }, { onConflict: 'user_id,editor_id', ignoreDuplicates: true })
        : c.from('follows').delete().eq('user_id', op.uid).eq('editor_id', op.key);
      const { error, status } = await q;
      if (error && error.code !== '23505') throw Object.assign(error, { status });
      if (mineOk()) {
        const s = new Set(cache.mine.follows);
        if (op.on) s.add(op.key); else s.delete(op.key);
        cache.mine.follows = [...s];
      }
      return 'follow';
    }
    if (op.kind === 'mute') {
      const q = op.on
        ? c.from('user_mutes').upsert({ muted_user_id: op.key }, { onConflict: 'user_id,muted_user_id', ignoreDuplicates: true })
        : c.from('user_mutes').delete().eq('user_id', op.uid).eq('muted_user_id', op.key);
      const { error, status } = await q;
      /* 相手が退会した（23503）・表がまだ無い（migration 13 の前）：この端末の中だけで隠しておく（知らせない） */
      if (error && !['23505', '23503', '42P01', 'PGRST205'].includes(error.code)) throw Object.assign(error, { status });
      if (mineOk() && cache.mine.mutes) {
        const s = new Set(cache.mine.mutes);
        if (op.on) s.add(op.key); else s.delete(op.key);
        cache.mine.mutes = [...s];
      }
      return 'mute';
    }
    const e = { id: op.key, context: { slug: op.slug } };
    const id = await idOf(e);
    if (!id) return null;   // この端末で作っただけのコンテクスト（サーバーに無い）。送るものが無い
    if (op.kind === 'react') {
      const q = op.on
        ? c.from('reactions').upsert({ context_id: id }, { onConflict: 'user_id,context_id', ignoreDuplicates: true })
        : c.from('reactions').delete().eq('user_id', op.uid).eq('context_id', id);
      const { error, status } = await q;
      if (error && error.code !== '23505') throw Object.assign(error, { status });
      if (mineOk()) {
        const s = new Set(cache.mine.liked);
        if (op.on) s.add(id); else s.delete(id);
        cache.mine.liked = [...s];
      }
      quiet(loadStat(id));
      return 'react';
    }
    if (op.kind === 'comment') {
      /* 表示名・書いた人・状態は、サーバーのトリガーが入れる。送るのは本文だけ */
      const { data, error, status } = await c.from('comments').insert({ context_id: id, body: op.item.text }).select(COLS).single();
      if (error) throw Object.assign(error, { status });
      const hit = cache.comments[op.key] || (cache.comments[op.key] = { at: Date.now(), list: [] });
      hit.list = hit.list.filter((x) => x.id !== data.id).concat(toComment(data));
      return 'comment';
    }
    return null;
  }
  let flushing = null;
  function flush() {
    if (!ON || !me || !outbox.length) return Promise.resolve();
    if (flushing) return flushing;
    flushing = (async () => {
      const c = await load();
      const { data } = await c.auth.getSession();
      if (!data.session || !me || data.session.user.id !== me.uid) return;
      let follows = false;
      for (const op of outbox.slice()) {
        if (op.uid !== me.uid) { drop(op); continue; }
        try {
          if ((await send(c, op)) === 'follow') follows = true;
          drop(op);
        } catch (err) {
          if (isNetwork(err)) break;   // ネットが無い：残して、次の機会に
          /* サーバーの不調・混雑・トークンの期限切れも一時のもの。残して次の機会に。ただし、ずっと失敗する一件で後ろを止め続けない */
          if (err && (err.status >= 500 || err.status === 429 || err.status === 401)) {
            op.tries = (op.tries || 0) + 1;
            if (op.tries < 20) { keep(); break; }
          }
          drop(op);
          emit('notice', op.kind === 'comment' ? 'コメントを送れませんでした：' + message(err) : message(err));
        }
      }
      save(); changed();
      if (follows) quiet(loadCounts());
    })().catch(() => {}).finally(() => { flushing = null; });
    return flushing;
  }

  /* ---------- ログイン ---------- */
  /* はじめてのログインか（GA の sign_up と login を分ける）。新しい人は、作られた時刻か確かめた時刻が、いまのログインと重なる */
  const isNewUser = (u) => {
    const t = (x) => (x ? Date.parse(x) : NaN), last = t(u.last_sign_in_at);
    return Math.abs(last - t(u.created_at)) < MINUTE || Math.abs(last - t(u.email_confirmed_at || u.confirmed_at)) < MINUTE;
  };
  /* ログインの手続きの最中か（そのあいだに onAuthStateChange が来ても、二重に送らない） */
  let logging = false;
  /* パスワードを忘れた人が、メールのリンクで戻ってきた（supabase-js の PASSWORD_RECOVERY） */
  let recovering = false;
  /* 名前を読めなかった：名前が無いと決めつけない（聞いてしまうと、公開中の名前を上書きしてしまう）。少しおいて読み直す */
  const RETRY = [5000, 20000, 60000];
  function retryMine(i) {
    if (i >= RETRY.length) return;
    setTimeout(() => {
      if (!me || !me.nameUnknown) return;
      loadMine().catch(() => retryMine(i + 1));
    }, RETRY[i]);
  }
  function mineFailed() {
    if (!me || me.name) return;
    me.nameUnknown = true; write(K.me, me);
    retryMine(0);
  }
  /* 確かめ待ちの登録（このページの中だけ。confirmSignup が使ったら消す） */
  let pending = null;
  /* method：'password' | 'email'（コード）| 'google' | 'apple'（この画面でログインした。GA に数える）、null（ほかのタブ・ほかの道でログインした） */
  async function afterLogin(method, user) {
    logging = true;
    const isNew = isNewUser(user);
    let known = false;   // profiles を読めたか
    try {
      if (!me || me.uid !== user.id) me = { uid: user.id, name: '', role: 'reader' };
      write(K.me, me);
      outbox = outbox.filter((o) => o.uid === user.id);
      /* ログインの前にこの端末で押したフォロー・共感を、サーバーへ（ほかの端末でも同じになり、数に入る） */
      (providers.follows ? providers.follows() : []).forEach((id) => queue({ kind: 'follow', key: id, on: true, uid: user.id }));
      (providers.liked ? providers.liked() : []).forEach((e) => queue({ kind: 'react', key: e.id, slug: e.context.slug, on: true, uid: user.id }));
      (providers.mutes ? providers.mutes() : []).forEach((id) => { if (id !== user.id) queue({ kind: 'mute', key: id, on: true, uid: user.id }); });
      await flush();
      try { await loadMine(); known = true; } catch (e) { mineFailed(); }
      quiet(loadCounts());
      cache.comments = {};   // 「…」（自分のものは消せる）を合わせるため、読み直す
      save();
    } finally { logging = false; }
    /* 読めなかったときは、名前が無いとは言えない（聞いてしまうと、公開中の名前を上書きしてしまう） */
    const needsName = known && !me.name;
    retryBurn();
    emit('auth', method ? { event: 'login', method, isNew, needsName } : { event: 'in', needsName });
    return { isNew, needsName };
  }
  async function resume(user) {
    if (!me || me.uid !== user.id) { me = { uid: user.id, name: '', role: 'reader' }; write(K.me, me); cache.mine = null; }
    try { await flush(); await loadMine(); } catch (e) { mineFailed(); }
    retryBurn();
    emit('auth', { event: 'in' });
  }
  function signedOut() {
    const was = !!me || dropped;
    dropped = false;
    me = null; write(K.me, null);
    cache.mine = null; cache.comments = {}; cache.notes = {}; cache.ed = null; save();
    outbox = []; keep();
    if (was) emit('auth', { event: 'out' });
  }
  async function onAuth(event, session) {
    const u = session && session.user;
    if (!u) { if (event === 'SIGNED_OUT') signedOut(); return; }
    if (logging || event === 'TOKEN_REFRESHED' || event === 'INITIAL_SESSION') return;
    /* ほかのタブでログインした・この端末のセッションが別の人になった：この端末で押したものもそろえる（GA には数えない） */
    if (!me || me.uid !== u.id) await afterLogin(null, u);
  }

  /* 起動：セッションを確かめる（Google から戻った ?code= の交換もここで終わる）→ outbox を送る → 数を読む */
  let boot = null;
  function ready() {
    if (!ON) return Promise.reject(new Error('off'));
    if (boot) return boot;
    boot = (async () => {
      const c = await load();
      const code = hasCode();
      const failed = code ? '' : backErr.code, detail = backErr.detail;
      if (code) logging = true;   // ?code= の交換で来る SIGNED_IN は、下の afterLogin が受け持つ
      const { data, error } = await c.auth.getSession().finally(() => { logging = false; });
      /* 閉じる前のセッション（読み込んだときに外した）は、サーバーでも取り消す。?code= で新しくログインできたときだけ、クッキーを置き直す */
      if (stale) { const s = stale; stale = null; quiet(revoke(s)); }
      if (expired && code && data && data.session) live();
      /* ネットが無くてセッションを確かめられないときは、控えのまま（ログアウトにしない。outbox も残す） */
      if (error && isNetwork(error)) throw error;
      const u = data.session && data.session.user;
      if (code || failed) {
        /* 戻ってきたアドレスから ?code= / ?error= を消し、出かける前の画面（# の道）に戻す */
        const back = take('bc-return'), hashErr = !code && backErr.hash;
        history.replaceState(history.state, '', location.pathname + (back != null ? back : hashErr ? '' : location.hash));
        if (back || hashErr) window.dispatchEvent(new HashChangeEvent('hashchange'));
        backErr = { code: '', detail: '', hash: false };   // 一度だけ（起動をやり直しても、いまの画面の道は消さない）
      }
      /* 'bc-oauth'（出かけた先：google・apple）は ?code= で戻ってきたときだけ使う（その画面から「戻る」で帰ったあとに残っていても、数えない） */
      const method = take('bc-oauth');
      const via = { google: 'Google', apple: 'Apple' }[method];
      if (failed && via) emit('notice', failed === 'access_denied' ? `${via} でのログインを取りやめました` : `${via} でログインできませんでした。もう一度お試しください`);
      /* メールのリンク（登録の確かめ・パスワードの再設定）が使えなかった：黙って表紙に戻さず、一言 */
      else if (failed) emit('notice', /expired|invalid/.test(detail + ' ' + failed) ? 'メールのリンクの期限が切れているか、もう使われています。もう一度送ってください' : 'メールのリンクを開けませんでした。もう一度送ってください');
      else if (code && !u) emit('notice', via ? `${via} でログインできませんでした。もう一度お試しください` : 'このリンクは、メールを頼んだときと同じブラウザで開いてください（メールにコードがあれば、それでも続けられます）');
      if (u && code && recovering) {
        /* パスワードを忘れた人：ログインはできた。GA には数えず、画面に新しいパスワードを聞いてもらう */
        recovering = false;
        await afterLogin(null, u);
        emit('auth', { event: 'recovery' });
      }
      else if (u && code) await afterLogin(via ? method : 'email', u);
      else if (u) await resume(u);
      else signedOut();
      lastPoll = Date.now();
      quiet(loadCounts());
      quiet(loadPosts());
    })();
    boot.catch(() => { boot = null; });
    return boot;
  }

  /* 裏で読み直す（画面に戻ったとき。5 分に一回まで）・つながったとき */
  let lastPoll = 0;
  function poll() {
    if (!client) return;
    lastPoll = Date.now();
    retryBurn();
    quiet((async () => {
      await flush();
      if (me) await loadMine();
      await loadCounts();
      await loadPosts();
      Object.keys(cache.comments).forEach((k) => { cache.comments[k].at = 0; });
      Object.keys(cache.notes).forEach((k) => { cache.notes[k].at = 0; });
      changed();
    })());
  }

  /* ---------- コメント ---------- */
  const COMMENT_TTL = MINUTE;
  const inflight = new Set(), failed = new Map(), local = new Set();
  function comments(e) {
    if (!ON || !e || local.has(e.id)) return null;
    const hit = cache.comments[e.id];
    const stale = !hit || Date.now() - hit.at > COMMENT_TTL;
    if (stale && !inflight.has(e.id) && !(Date.now() - (failed.get(e.id) || 0) < COMMENT_TTL)) idle(() => quiet(loadComments(e)));
    return hit ? hit.list : null;
  }
  async function loadComments(e) {
    if (inflight.has(e.id)) return;
    inflight.add(e.id);
    try {
      await ready();
      const c = await load();
      const knew = sid(e), id = knew || await idOf(e);
      if (!id) { local.add(e.id); return; }
      if (knew) quiet(loadStat(id));   // 共感の数も新しくする（はじめて聞いたときは、id と一緒に来ている）
      const { data, error } = await c.from('comments').select(COLS).eq('context_id', id).order('created_at');
      if (error) throw error;
      cache.comments[e.id] = { at: Date.now(), list: data.map(toComment) };
      failed.delete(e.id);
      save(); changed();
    } catch (err) {
      failed.set(e.id, Date.now());
    } finally { inflight.delete(e.id); }
  }
  const outComments = (e) => (me && e ? outbox.filter((o) => o.kind === 'comment' && o.key === e.id && o.uid === me.uid).map((o) => o.item) : []);
  function addComment(e, text) {
    if (!me || !e) return null;
    const item = { id: 'tmp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), uid: me.uid, name: me.name || 'あなた',
      text: String(text).slice(0, 600), at: new Date().toISOString(), hidden: false };
    queue({ kind: 'comment', key: e.id, slug: e.context.slug, uid: me.uid, item });
    quiet(flush());
    return item;
  }

  /* ---------- 編集者が書いたもの（DB の contexts のうち、見本でないもの：legacy_id が null） ----------
     読者のだれにでも見える（RLS：公開中・未削除・編集者が active）。store.js がこれを見本に重ねて、
     路線・一覧・編集者のページ（e/<id>/）に出す。開いたとき一コマ目から出せるよう、控え（bc-cache-v3 の posts）にも持つ */
  const WORK_COLS = 'slug, title, type, year, creator, summary, image, credit, credit_url, sort_order, created_by';
  const POST_COLS = 'id, slug, route_name, label, kind, hub, basis, score, headline, relation, left_station, right_station, body, ' +
    'author_name, editor_id, ai_url, line, status, review, approved_at, created_at, updated_at, published_at, ' +
    `a:works!contexts_work_a_id_fkey(${WORK_COLS}), b:works!contexts_work_b_id_fkey(${WORK_COLS}), context_stats(reactions, comments)`;
  const PEOPLE_COLS = 'id, name, mark, role_label, photo, note, bio, sort_order';
  const toWork = (w) => {
    const o = { title: w.title, type: w.type, year: w.year, creator: w.creator, slug: w.slug, image: w.image || '', summary: w.summary };
    if (w.credit) { o.credit = w.credit; o.creditUrl = w.credit_url || ''; }
    if (w.sort_order != null) o.order = +w.sort_order;
    return o;
  };
  const toEntry = (x) => ({
    id: x.id, remote: true, status: x.status, createdAt: x.created_at, updatedAt: x.updated_at,
    a: toWork(x.a || {}), b: toWork(x.b || {}),
    context: { slug: x.slug, routeName: x.route_name, label: x.label, kind: x.kind || undefined, hub: x.hub, basis: x.basis,
      score: x.score || undefined, headline: x.headline, relation: x.relation, leftStation: x.left_station, rightStation: x.right_station,
      body: x.body, author: x.author_name, editorId: x.editor_id, aiUrl: x.ai_url, line: x.line || {},
      review: x.review || undefined, approvedAt: x.approved_at || undefined }
  });
  const toPerson = (e) => ({ id: e.id, name: e.name, mark: e.mark || undefined, role: e.role_label || 'EDITOR', photo: e.photo || undefined,
    note: e.note || undefined, bio: e.bio || '', authors: [], remote: true });
  cache.posts = Array.isArray(cache.posts) ? cache.posts : [];     // 公開中の、人が書いたもの（toEntry の形）
  cache.people = Array.isArray(cache.people) ? cache.people : [];   // 人に結びついた編集者（書いたものが無くても、自分のページを持つ）
  let postsVer = 0, postsLoading = null;
  const bumpPosts = () => { postsVer++; };
  function loadPosts() {
    if (postsLoading) return postsLoading;
    postsLoading = (async () => {
      const c = await load();
      const [p, e] = await Promise.all([
        c.from('contexts').select(POST_COLS).is('legacy_id', null).eq('status', 'public').is('deleted_at', null)
          .order('created_at', { ascending: false }).limit(1000),
        c.from('editors').select(PEOPLE_COLS).not('user_id', 'is', null).eq('status', 'active')
      ]);
      if (p.error) throw p.error;
      if (e.error) throw e.error;
      cache.posts = p.data.filter((x) => x.a && x.b).map((x) => {
        const s = Array.isArray(x.context_stats) ? x.context_stats[0] : x.context_stats;
        if (s) cache.stats[x.id] = { r: s.reactions, c: s.comments };
        cache.ids[x.id] = x.id; cache.ids['slug:' + x.slug] = x.id; cache.rev[x.id] = x.id;
        return toEntry(x);
      });
      cache.people = e.data.map(toPerson);
      cache.postsAt = Date.now();
      bumpPosts(); save(); changed();
    })().finally(() => { postsLoading = null; });
    return postsLoading;
  }

  /* 自分が編集者なら、その行（{ id, name, … }）。読者なら null。ログインしていなければ null */
  let mine_ = null;   // { uid, editor }
  async function myEditor(fresh) {
    if (!me) return null;
    if (!fresh && mine_ && mine_.uid === me.uid) return mine_.editor;
    const c = await load();
    const { data, error } = await c.from('editors').select(PEOPLE_COLS + ', status').eq('user_id', me.uid).maybeSingle();
    if (error) throw error;
    mine_ = { uid: me.uid, editor: data && data.status !== 'suspended' ? toPerson(data) : null };
    cache.ed = mine_; save();
    return mine_.editor;
  }

  /* ---------- 自分のページ：ひとこと（editor_notes。backend/migrations/17）とプロフィール ---------- */
  const NOTE_COLS = 'id, editor_id, body, hidden, created_at';
  const toNote = (r) => ({ id: r.id, text: r.body, at: r.created_at, hidden: !!r.hidden });
  const notesBusy = new Set();
  /* その編集者のひとこと（同期。控えから）。人に結びついた編集者だけ（見本の編集者・AI 編集者は書かない）。古ければ裏で読み直す */
  function notes(id) {
    if (!ON || !id || !(cache.people.some((p) => p.id === id) || (me && cache.ed && cache.ed.editor && cache.ed.editor.id === id))) return null;
    const hit = cache.notes[id];
    if ((!hit || Date.now() - hit.at > COMMENT_TTL) && !notesBusy.has(id) && !(Date.now() - (failed.get('note:' + id) || 0) < COMMENT_TTL)) idle(() => quiet(loadNotes(id)));
    return hit ? hit.list : null;
  }
  async function loadNotes(id) {
    if (notesBusy.has(id)) return;
    notesBusy.add(id);
    try {
      await ready();
      const c = await load();
      const { data, error } = await c.from('editor_notes').select(NOTE_COLS).eq('editor_id', id).order('created_at', { ascending: false }).limit(200);
      if (error) throw error;
      const wait = ((cache.notes[id] || {}).list || []).filter((x) => x.wait && sending.has(x.id));   // いま送っている途中のものは残す
      cache.notes[id] = { at: Date.now(), list: wait.concat(data.map(toNote)) };
      const keys = Object.keys(cache.notes);
      if (keys.length > 20) keys.sort((a, b) => cache.notes[b].at - cache.notes[a].at).slice(20).forEach((k) => delete cache.notes[k]);
      failed.delete('note:' + id);
      save(); changed();
    } catch (err) {
      failed.set('note:' + id, Date.now());
    } finally { notesBusy.delete(id); }
  }
  /* 書く：押したその場で「送信中」で出し、届いたら置き換える。届かなければ外して、呼んだ側に返す（書いた文は欄に戻す） */
  const sending = new Set();
  async function addNote(text) {
    const body = String(text || '').trim().slice(0, 600), ed = cache.ed && me && cache.ed.uid === me.uid ? cache.ed.editor : null;
    if (!body) return null;
    if (!ed) throw Object.assign(new Error('ひとことを書けるのは編集者だけです'), { code: '42501' });
    const tmp = { id: 'tmp-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), text: body, at: new Date().toISOString(), hidden: false, wait: true };
    const box = () => cache.notes[ed.id] || (cache.notes[ed.id] = { at: 0, list: [] });
    sending.add(tmp.id);
    box().list = [tmp].concat(box().list);
    changed();
    try {
      const c = await loadNow();
      /* だれの・いつのは、サーバーのトリガーが入れる。送るのは本文だけ */
      const { data, error } = await c.from('editor_notes').insert({ body }).select(NOTE_COLS).single();
      if (error) throw error;
      box().list = [toNote(data)].concat(box().list.filter((x) => x.id !== tmp.id && x.id !== data.id));
      return data.id;
    } catch (err) {
      box().list = box().list.filter((x) => x.id !== tmp.id);
      throw err;
    } finally { sending.delete(tmp.id); save(); changed(); }
  }
  async function deleteNote(id) {
    const c = await loadNow();
    const { data, error } = await c.from('editor_notes').delete().eq('id', id).select('id');
    if (error) throw error;
    if (!data || !data.length) throw Object.assign(new Error('権限がありません'), { code: '42501' });
    Object.keys(cache.notes).forEach((k) => { cache.notes[k].list = cache.notes[k].list.filter((x) => x.id !== id); });
    save(); changed();
  }
  /* 運営者：表示しない（データは残る。書いた本人には見える） */
  async function hideNote(id, hidden) {
    const c = await loadNow();
    const { data, error } = await c.from('editor_notes').update({ hidden: hidden !== false }).eq('id', id).select('id');
    if (error) throw error;
    if (!data || !data.length) throw Object.assign(new Error('権限がありません'), { code: '42501' });
    Object.keys(cache.notes).forEach((k) => { cache.notes[k].list.forEach((x) => { if (x.id === id) x.hidden = hidden !== false; }); });
    save(); changed();
  }
  /* 自分のプロフィール。photo：Blob なら置き換え、null なら外す、渡さなければそのまま。写真は Storage の editors/<自分の uid>/ に置く */
  async function saveProfile({ name, bio, note, photo }) {
    if (!me) throw fail('session_not_found');
    const ed = await myEditor(true);
    if (!ed) throw Object.assign(new Error('編集者だけが直せます'), { code: '42501' });
    const c = await loadNow();
    const row = { name: String(name || '').trim().slice(0, 30) || ed.name, bio: String(bio || '').trim().slice(0, 400) || null, note: note || null };
    let path = '';
    if (photo === null) row.photo = null;
    else if (photo) {
      if (photo.size > 2 * 1024 * 1024) throw fail('bc_image_big');
      path = `${me.uid}/photo-${Date.now().toString(36)}.${photo.type === 'image/webp' ? 'webp' : 'jpg'}`;
      const up = await c.storage.from('editors').upload(path, photo, { contentType: photo.type, cacheControl: '31536000', upsert: false });
      if (up.error) throw up.error;
      row.photo = c.storage.from('editors').getPublicUrl(path).data.publicUrl;
    }
    const { data, error } = await c.from('editors').update(row).eq('id', ed.id).select(PEOPLE_COLS).maybeSingle();
    if (error || !data) {
      if (path) quiet(c.storage.from('editors').remove([path]));
      throw error || Object.assign(new Error('権限がありません'), { code: '42501' });
    }
    /* 前の写真（自分のフォルダのもの）は残さない */
    const old = row.photo !== undefined && ed.photo ? ed.photo.split('/object/public/editors/')[1] || '' : '';
    if (old.startsWith(me.uid + '/')) quiet(c.storage.from('editors').remove([decodeURIComponent(old)]));
    const p = toPerson(data);
    mine_ = cache.ed = { uid: me.uid, editor: p };
    const i = cache.people.findIndex((x) => x.id === p.id);
    if (i >= 0) cache.people[i] = p; else cache.people.push(p);
    cache.posts.forEach((x) => { if (x.context.editorId === p.id) x.context.author = p.name; });   // サーバーでは editors_rename_contexts が揃える
    bumpPosts(); save(); changed();
    return p;
  }

  /* 絵：editor.html は data:（WebP）で持っている。DB には data: を入れられないので、Storage の works/<自分の uid>/ に置いて URL にする */
  async function putImage(c, w) {
    const src = String(w.image || '');
    if (!/^data:image\/(png|jpeg|webp);base64,/.test(src)) return src;
    const blob = await (await window.fetch(src)).blob();
    if (blob.size > 2 * 1024 * 1024) throw fail('bc_image_big');
    const ext = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' }[blob.type] || 'webp';
    const path = `${me.uid}/${(w.slug || 'work').slice(0, 60)}-${Date.now().toString(36)}.${ext}`;
    const up = await c.storage.from('works').upload(path, blob, { contentType: blob.type, upsert: false });
    if (up.error) throw up.error;
    return c.storage.from('works').getPublicUrl(path).data.publicUrl;
  }
  const clip = (s, n) => String(s == null ? '' : s).trim().slice(0, n);
  const slugOf = (s) => (window.BCStore ? window.BCStore.slugify(s) : String(s || '').toLowerCase()).replace(/^-+|-+$/g, '').slice(0, 120);
  /* 作品を slug で探し、無ければ足す。自分が足して、まだ公開に使っていない作品だけは、入れた値で直す */
  async function workId(c, w) {
    const slug = slugOf(w.slug || w.title);
    if (!slug) throw fail('bc_work');
    const got = await c.from('works').select('id, created_by').eq('slug', slug).maybeSingle();
    if (got.error) throw got.error;
    const row = { title: clip(w.title, 120), type: clip(w.type, 20) || 'その他', year: clip(w.year, 20), creator: clip(w.creator, 120),
      summary: clip(w.summary, 280), credit: clip(w.credit, 300), credit_url: /^https?:\/\//i.test(w.creditUrl || '') ? clip(w.creditUrl, 500) : '' };
    if (got.data) {
      if (got.data.created_by === me.uid) {
        row.image = await putImage(c, Object.assign({}, w, { slug }));
        const u = await c.from('works').update(row).eq('id', got.data.id);
        /* 一度公開に使った作品は運営だけが直せる（RLS で 0 行）。そのまま使う */
        if (u.error && u.error.code !== '42501') throw u.error;
      }
      return got.data.id;
    }
    row.slug = slug;
    row.image = await putImage(c, Object.assign({}, w, { slug }));
    const ins = await c.from('works').insert(row).select('id').single();
    if (ins.error) {
      /* 同時にだれかが同じ slug を足した：その作品を使う */
      if (ins.error.code === '23505') {
        const again = await c.from('works').select('id').eq('slug', slug).maybeSingle();
        if (!again.error && again.data) return again.data.id;
        /* 見えない作品（ほかの編集者の下書きだけで使っている）と slug がぶつかった：印を付けて別の作品として足す */
        const alt = Object.assign({}, row, { slug: `${slug.slice(0, 120)}-${Math.random().toString(36).slice(2, 6)}` });
        const ins2 = await c.from('works').insert(alt).select('id').single();
        if (!ins2.error) return ins2.data.id;
      }
      throw ins.error;
    }
    return ins.data.id;
  }

  /* 書いたものを DB に。status：'public'（その場で公開）・'private'（下書き）。
     id が DB の uuid なら直す（自分のもの）、無ければ新しく。返り値：{ entry, status }（status は DB に入った状態） */
  async function publish({ id, a, b, context, status }) {
    if (!me) throw fail('session_not_found');
    const ed = await myEditor(true);
    if (!ed) throw Object.assign(new Error('編集者だけが書けます'), { code: '42501' });
    const c = await loadNow();
    const [wa, wb] = [await workId(c, a), await workId(c, b)];
    if (wa === wb) throw fail('bc_same_work');
    const R = window.BCRender;
    const ctx = context || {};
    const row = {
      work_a_id: wa, work_b_id: wb, route_name: clip(ctx.routeName, 40), label: clip(ctx.label, 20) || 'CONTEXT',
      headline: clip(ctx.headline, 80), relation: clip(ctx.relation, 220), left_station: clip(ctx.leftStation, 60), right_station: clip(ctx.rightStation, 60),
      body: R && R.clean ? R.clean(ctx.body || '') : String(ctx.body || ''), ai_url: /^https?:\/\//i.test(ctx.aiUrl || '') ? clip(ctx.aiUrl, 500) : '',
      line: ctx.line && typeof ctx.line === 'object' ? { shape: Number.isInteger(ctx.line.shape) ? ctx.line.shape : undefined,
        color: /^#[0-9a-f]{6}$/i.test(ctx.line.color || '') ? ctx.line.color : undefined } : {},
      status: status === 'private' ? 'private' : 'public'
    };
    let res;
    const isDb = /^[0-9a-f-]{36}$/i.test(id || '');
    if (isDb) {
      res = await c.from('contexts').update(row).eq('id', id).select(POST_COLS).maybeSingle();
      if (!res.error && !res.data) res = { error: Object.assign(new Error('このつながりを直す権限がありません'), { code: '42501' }) };
    } else {
      const base = slugOf(ctx.slug || ctx.routeName || (a.title + '--' + b.title)) || 'context';
      for (let i = 0; i < 4; i++) {
        const slug = i ? `${base.slice(0, 120)}-${Math.random().toString(36).slice(2, 6)}` : base;
        res = await c.from('contexts').insert(Object.assign({ slug, editor_id: ed.id }, row)).select(POST_COLS).single();
        if (!res.error || res.error.code !== '23505') break;   // 同じ slug がもうある：後ろに印を付けて、もう一度
      }
    }
    if (res.error) throw res.error;
    const entry = toEntry(res.data);
    cache.ids[entry.id] = entry.id; cache.ids['slug:' + entry.context.slug] = entry.id; cache.rev[entry.id] = entry.id;
    cache.posts = cache.posts.filter((x) => x.id !== entry.id);
    if (entry.status === 'public') cache.posts.unshift(entry);
    bumpPosts(); save(); changed();
    return { entry, status: entry.status };
  }
  /* 自分が書いたもの（下書きも）。editor.html で開き直すため */
  async function myPosts() {
    const ed = await myEditor();
    if (!ed) return [];
    const c = await load();
    const { data, error } = await c.from('contexts').select(POST_COLS).eq('editor_id', ed.id).is('deleted_at', null)
      .order('updated_at', { ascending: false }).limit(200);
    if (error) throw error;
    return data.filter((x) => x.a && x.b).map(toEntry);
  }

  /* ---------- ログインの手続き（画面は BCSocial の同じ名前の関数から呼ぶ） ---------- */
  const mailOf = (x) => String(x || '').trim();
  const backTo = () => location.origin + location.pathname;
  /* メールのリンク・Google・Apple へ出かける前に、戻る先の # の道と、出かけた先を覚える（ready() が使う） */
  const leaving = (returnTo, oauth) => {
    try {
      sessionStorage.setItem('bc-return', returnTo != null ? String(returnTo) : location.hash);
      if (oauth) sessionStorage.setItem('bc-oauth', oauth);
    } catch (e) {}
  };
  /* メールの 6桁のコードを確かめる。type：'email'（コードでログイン）・'signup'（登録の確かめ）・'recovery'（パスワードを忘れた） */
  /* このログインで、はじめてメールアドレスが確かめられたか（サーバーの時刻どうし。同じ手続きの中なので差は数十ミリ秒） */
  const justConfirmed = (u) => {
    const c = Date.parse(u && (u.email_confirmed_at || u.confirmed_at)), l = Date.parse(u && u.last_sign_in_at);
    return Number.isNaN(l) ? Math.abs(Date.now() - c) < 2 * MINUTE : Math.abs(l - c) < 5000;
  };
  /* パスワードを、どこにも残さない乱数に替える（いまのセッションは続く）。
     届くまで K.burn に覚えておき、次の機会（読み直した・画面に戻った）にもう一度。本人がパスワードを決めたら、もう替えない */
  let burning = false;
  const burn = async (c, uid) => {
    if (burning) return false;
    burning = true;
    write(K.burn, uid);
    let ok = false;
    try {
      const b = new Uint8Array(24);
      crypto.getRandomValues(b);
      const { error } = await c.auth.updateUser({ password: [...b].map((x) => x.toString(16).padStart(2, '0')).join('') + 'aA1!' });
      ok = !error;
    } catch (e) {}
    burning = false;
    if (ok && read(K.burn) === uid) write(K.burn, null);
    return ok;
  };
  function retryBurn() {
    if (client && me && read(K.burn) === me.uid) quiet(burn(client, me.uid));
  }
  async function verify(mail, code, type, method) {
    const c = await loadNow();
    logging = true;   // verifyOtp の中で来る SIGNED_IN は、ここの afterLogin が受け持つ
    let r, burned = false;
    try {
      r = await c.auth.verifyOtp({ email: mailOf(mail), token: String(code || '').replace(/\D/g, ''), type });
      /* コードで「はじめて確かめた」アカウントには、別の人が先に登録したパスワードが残っていることがある
         （サーバーは未確認のアカウントのパスワードを変えない）。コードの道の本人はパスワードを入れていないので、ここで使えなくする。
         'signup' はアカウント作成の札の道（入れた値を confirmSignup が入れ直す。ログインの札からはパスワードを確かめ済み）なので触らない */
      if (!r.error && type !== 'signup' && justConfirmed(r.data.user)) {
        burned = true;
        await burn(c, r.data.user.id);
      }
    } finally { logging = false; }
    if (r.error) throw r.error;
    const out = await afterLogin(method, r.data.user);
    /* 表示名も別の人が決めたものかもしれない：コメントに出す前に聞く（パスワードを忘れた人の道では聞かない） */
    if (burned && type === 'email') out.needsName = true;
    return out;
  }

  /* ---------- 公開する関数 ---------- */
  window.BCBackend = {
    enabled: () => ON,
    googleEnabled: () => ON && !!C.googleEnabled,
    appleEnabled: () => ON && !!C.appleEnabled,
    /* 使えるログインの方法（画面はこれを見てボタンを出す）。password・code はいつも、google・apple は config.js で開けたときだけ */
    methods: () => ({ password: ON, code: ON, google: ON && !!C.googleEnabled, apple: ON && !!C.appleEnabled }),
    /* パスワードの決まりに合わないときの一言（合えば ''）。入れているそばから出せる */
    passwordProblem,
    /* 「ログインしたままにする」の今の値（チェックの初期値に） */
    remembered,
    load, ready, flush, message,
    on(ev, fn) { if (subs[ev]) subs[ev].add(fn); return () => subs[ev] && subs[ev].delete(fn); },
    provide(name, fn) { providers[name] = fn; },

    /* いまの利用者（同期。控えから）。{ uid, name, role }、ログインしていなければ null */
    me: () => me,
    isOperator: () => !!(me && me.role === 'operator' && me.status !== 'suspended'),

    /* メールのコード。新しいアドレスなら、ここでアカウントが作られる（handle_new_user が profiles を作る）。
       メールの雛形に {{ .Token }} が無いと、コードではなくリンクが届く。リンクでも同じ端末なら ?code= で戻ってログインできる */
    async sendCode(email) {
      const c = await loadNow();
      const { error } = await c.auth.signInWithOtp({ email: String(email || '').trim(),
        options: { shouldCreateUser: true, emailRedirectTo: location.origin + location.pathname } });
      if (error) throw error;
    },
    verifyCode(email, code, { remember } = {}) { setRemember(remember !== false); return verify(email, code, 'email', 'email'); },

    /* アカウントを作る（見本の「アカウント作成」：表示名・メールアドレス・パスワード・規約への同意）。
       agreed：同意のチェック（チェックの無い画面では渡さない＝「ログインすることで同意」の文で足りる）。同意の時刻は user_metadata に残す。
       「Confirm email」が有効なので、ふつうはすぐにはログインしない → { needsConfirm: true }。
       画面は「メールに届いた6桁のコード」を聞いて confirmSignup(email, code) へ（リンクを開いても ?code= でログインできる）。
       同じアドレスがもうあると、Supabase は登録の有無を隠して成功のように返す（identities が空）。ここで「もう登録されています」にする */
    async signUp({ name, email, password, agreed, remember } = {}) {
      const n = String(name || '').trim().slice(0, 24), bad = passwordProblem(password);
      if (!n) throw fail('bc_name');
      if (agreed === false) throw fail('bc_terms');
      if (bad) throw fail('bc_weak_password', { detail: bad });
      const c = await loadNow();
      setRemember(remember !== false);
      logging = true;
      let r;
      try {
        r = await c.auth.signUp({ email: mailOf(email), password: String(password), options: {
          emailRedirectTo: backTo(), data: { display_name: n, terms_agreed_at: new Date().toISOString() } } });
      } finally { logging = false; }
      if (r.error) {
        /* 60 秒以内の二度目：一通目のコードで続ける。この画面で入れた値は、確かめたあとで入れる */
        if (r.error.code === 'over_email_send_rate_limit' && !/^email rate limit/i.test(r.error.message || ''))
          pending = { email: mailOf(email).toLowerCase(), password: String(password), name: n };
        throw r.error;
      }
      const u = r.data.user;
      if (u && Array.isArray(u.identities) && !u.identities.length) throw fail('user_already_exists');
      if (!r.data.session) {
        pending = { email: mailOf(email).toLowerCase(), password: String(password), name: n };
        /* 二度目の登録か（サーバーの時刻どうしで見る）。一度目のパスワードのままなので、確かめたあとで入れ直す値が要る */
        return { needsConfirm: true, existed: Date.parse(u && u.confirmation_sent_at) - Date.parse(u && u.created_at) > 5000 };
      }
      return Object.assign({ needsConfirm: false }, await afterLogin('password', u));
    },
    /* 登録の確かめ（Confirm signup の雛形に {{ .Token }} を入れておく）。届かないときは resendConfirm。
       まだ確かめていないアドレスで二度目の signUp をすると、Supabase は一度目のパスワード・表示名のままにする
       （一度目が別の人でも、そのパスワードが生きてしまう）。確かめたあとで、この画面で入れた値に直す */
    async confirmSignup(email, code, { remember } = {}) {
      setRemember(remember);
      const r = await verify(email, code, 'signup', 'password');
      const p = pending; pending = null;
      r.passwordSet = false;   // この画面で入れたパスワードがサーバーに入ったか（読み直した・通信に失敗したら false）
      if (p && p.email === mailOf(email).toLowerCase()) {
        const c = await loadNow();
        try {
          const { error } = await c.auth.updateUser({ password: p.password });
          r.passwordSet = !error || error.code === 'same_password';   // 同じなら same_password。どちらでもよい
        } catch (e) {}
        if (me && me.name !== p.name) { try { await this.setName(p.name); r.needsName = false; } catch (e) {} }
      }
      return r;
    },
    /* 二度目の登録で、この画面で入れた値を入れられなかったとき：一度目の人のパスワードを、いますぐ使えなくする。
       値はどこにも残さない乱数。本人はこのあと決め直す（閉じてしまっても「パスワードを忘れた方」で決められる） */
    async burnPassword() { return burn(await loadNow(), me && me.uid); },
    async resendConfirm(email) {
      const c = await loadNow();
      const { error } = await c.auth.resend({ type: 'signup', email: mailOf(email), options: { emailRedirectTo: backTo() } });
      if (error) throw error;
    },

    /* メールアドレスとパスワードでログイン（見本の「ログイン」）。remember：「ログインしたままにする」（既定 true）。
       まだ確かめていない登録は email_not_confirmed（→ confirmSignup か resendConfirm） */
    async signIn({ email, password, remember } = {}) {
      const c = await loadNow();
      setRemember(remember !== false);
      logging = true;
      let r;
      try { r = await c.auth.signInWithPassword({ email: mailOf(email), password: String(password || '') }); }
      finally { logging = false; }
      if (r.error) {
        /* まだ確かめていない：サーバーはパスワードを先に確かめるので、いま入れたものが正しい。前に入れた値で上書きしない */
        if (r.error.code === 'email_not_confirmed' && pending && pending.email === mailOf(email).toLowerCase()) pending = null;
        throw Object.assign(r.error, { via: 'password' });
      }
      if (read(K.burn) === r.data.user.id) write(K.burn, null);   // パスワードで入れた：替えると、いま入れた本人が困る
      return afterLogin('password', r.data.user);
    },

    /* パスワードを忘れた（見本の「パスワードをお忘れの方」）。メールに 6桁のコードが届く（2026-11-05 から雛形はコードだけ。リンクは機械に先に開かれ、コードごと使えなくなるので外した。?code= の道は古いメールと Google・Apple のために残す）。
       コードなら verifyRecovery(email, code)、リンクで戻ってきたら 'auth' の { event: 'recovery' }。どちらもそのあと updatePassword。
       登録の無いアドレスでも成功のように返る（登録の有無を漏らさない）。コードだけでもメールで続けられる（OTP でログインしていた人も、ここでパスワードを作れる） */
    async resetPassword(email, { returnTo } = {}) {
      const c = await loadNow();
      leaving(returnTo);
      const { error } = await c.auth.resetPasswordForEmail(mailOf(email), { redirectTo: backTo() });
      if (error) throw error;
    },
    async verifyRecovery(email, code, { remember } = {}) {
      setRemember(remember);
      return Object.assign({ recovery: true }, await verify(email, code, 'recovery', null));
    },
    async updatePassword(password) {
      const bad = passwordProblem(password);
      if (bad) throw fail('bc_weak_password', { detail: bad });
      if (!me) throw fail('session_not_found');
      const c = await loadNow();
      const flagged = read(K.burn);
      write(K.burn, null);   // 本人が決める：もう乱数に替えない（送る前に消す。乱数があとから届いて上書きしないように）
      const { error } = await c.auth.updateUser({ password: String(password) });
      if (error) {
        if (flagged && error.code !== 'same_password') write(K.burn, flagged);
        throw error;
      }
    },

    /* Google・Apple（methods() で開いているものだけ）。出かける前の画面（returnTo、無ければいまの # の道）を覚えて、戻ってきたら ready() が戻す。
       はじめての人は表示名がまだ無い（'auth' の needsName）。Google・Apple の名前は使わない */
    async oauth(provider, { remember, returnTo } = {}) {
      if (!/^(google|apple)$/.test(provider) || !this.methods()[provider]) throw fail('bc_off');
      const c = await loadNow();
      setRemember(remember !== false);
      leaving(returnTo, provider);
      const { error } = await c.auth.signInWithOAuth({ provider, options: { redirectTo: backTo() } });
      if (error) throw error;
    },
    google(opts) { return this.oauth('google', opts); },
    apple(opts) { return this.oauth('apple', opts); },
    async setName(name) {
      const n = String(name || '').trim().slice(0, 24);
      if (!n || !me) throw new Error('name');
      const c = await loadNow();
      const { error, status } = await c.from('profiles').update({ display_name: n }).eq('id', me.uid);
      if (error) throw Object.assign(error, { status });
      me.name = n; write(K.me, me);
      emit('auth', { event: 'profile' });
      return me;
    },
    /* この端末だけログアウト（ほかの端末はそのまま）。サーバーから読んだフォロー・共感は、共用の端末に残さない */
    async signOut() {
      /* 先にこの端末のセッションを消す（すぐ閉じても、回線が悪くても、次に開いた人が前の人で入らないように）。サーバーでの取り消しは裏で */
      let raw = null;
      try { raw = localStorage.getItem(K.auth); localStorage.removeItem(K.auth); localStorage.removeItem(K.auth + '-user'); } catch (e) {}
      signedOut();
      if (raw) quiet(revokeNow(raw));
      if (client) { try { await client.auth.signOut({ scope: 'local' }); } catch (e) {} }
    },
    /* 退会（App Store 5.1.1(v)）：サーバーの delete_my_account() が、アカウント・フォロー・共感・コメント（公開中のものも）・
       お知らせを消す（backend/migrations/12）。消えたら、この端末の控えも消してログアウトする。
       失敗（ネット・編集者は消せない など）は投げる。画面は BCBackend.message(err) で一言にする */
    async deleteAccount() {
      if (!me) { const e = new Error('ログインしていません'); e.code = '42501'; throw e; }
      const c = await loadNow();
      const { error, status } = await c.rpc('delete_my_account');
      if (error) throw Object.assign(error, { status });
      write(K.burn, null);
      signedOut();
      /* サーバーのセッションはもう無い（auth.users ごと消えた）。端末のトークンだけを捨てる */
      try { await c.auth.signOut({ scope: 'local' }); } catch (e) {}
      write(K.auth, null);
    },

    /* フォロー */
    follow(id, on) { if (!me) return; queue({ kind: 'follow', key: id, on: !!on, uid: me.uid }); quiet(flush()); },
    /* サーバーにある自分のフォロー（まだ送れていない分を重ねる）。わからなければ null */
    myFollows() {
      if (!mineOk()) return null;
      const s = new Set(cache.mine.follows);
      outbox.forEach((o) => { if (o.kind === 'follow' && o.uid === me.uid) { if (o.on) s.add(o.key); else s.delete(o.key); } });
      return [...s];
    },
    followedOnServer: (id) => mineOk() && cache.mine.follows.includes(id),
    followers: (id) => (ON && cache.followers[id] != null ? +cache.followers[id] : null),

    /* 共感 */
    react(e, on) { if (!me || !e) return; queue({ kind: 'react', key: e.id, slug: e.context.slug, on: !!on, uid: me.uid }); quiet(flush()); },
    myLiked() {
      if (!mineOk() || !(cache.mine.named || cache.idsAt)) return null;   // id の対応がまだ（idsAt は、全部を読んでいた前の版の控え）：サーバーの id のまま渡さない
      const s = new Set(cache.mine.liked.map((id) => cache.rev[id] || id));
      outbox.forEach((o) => { if (o.kind === 'react' && o.uid === me.uid) { if (o.on) s.add(o.key); else s.delete(o.key); } });
      return [...s];
    },
    likedOnServer(e) { const id = sid(e); return !!(id && mineOk() && cache.mine.liked.includes(id)); },
    reactions(e) { const id = ON && sid(e); return id && cache.stats[id] ? +cache.stats[id].r : null; },

    /* コメント：控えを同期で返し（null はまだ読んでいない・サーバーに無い）、古ければ裏で読み直す */
    comments, outComments, addComment,

    /* コメントを表示しない相手（App Store 1.2。migration 13 の user_mutes）。隠すのは自分の画面だけ */
    mute(uid, on) { if (!me || !uid || uid === me.uid) return; queue({ kind: 'mute', key: uid, on: !!on, uid: me.uid }); quiet(flush()); },
    myMutes() {
      if (!mineOk() || !cache.mine.mutes) return null;
      const s = new Set(cache.mine.mutes);
      outbox.forEach((o) => { if (o.kind === 'mute' && o.uid === me.uid) { if (o.on) s.add(o.key); else s.delete(o.key); } });
      return [...s];
    },
    /* 自分のコメントを消す（RLS の comments_delete：本人か運営者）。
       消えたら控えからも外し、数も読み直す */
    async deleteComment(e, id) {
      if (!me || !e) { const x = new Error('ログインしていません'); x.code = '42501'; throw x; }
      const c = await load();
      const { data, error } = await c.from('comments').delete().eq('id', id).select('id');
      if (error) throw error;
      if (!data || !data.length) { const x = new Error('権限がありません'); x.code = '42501'; throw x; }
      const hit = cache.comments[e.id];
      if (hit) hit.list = hit.list.filter((x) => x.id !== id);
      save(); changed();
      const sidv = sid(e);
      if (sidv) quiet(loadStat(sidv));
    },
    /* 運営に知らせる（reports。未ログインでも送れる。送りすぎ止めはサーバーのトリガー：migration 09〜11）。
       送った人は読み返せない（RLS）ので、select を付けずに送る */
    async report(row) {
      const c = await load();
      const { error } = await c.from('reports').insert(row);
      if (error) throw error;
    },

    /* 運営者メニュー：読者のコメント（隠したものも。新しい順） */
    async recentComments() {
      await ready();
      const c = await load();
      const { data, error } = await c.from('comments')
        .select(COLS + ', context:contexts(id, legacy_id, slug, route_name)')
        .order('created_at', { ascending: false }).limit(200);
      if (error) throw error;
      return data.map((r) => Object.assign(toComment(r), { context: r.context }));
    },
    /* 表示しない（hidden）・表示に戻す（approved）。変えられるのは status と reject_reason だけ（列の権限） */
    async moderate(id, status) {
      const c = await load();
      const { data, error } = await c.from('comments').update({ status }).eq('id', id).select('id');
      if (error) throw error;
      if (!data || !data.length) { const e = new Error('権限がありません'); e.code = '42501'; throw e; }
    },
    /* 運営者メニュー「通報」：まだ片づいていない通報・削除の依頼（v_report_queue：ふつうが先、後回しは後ろ。古い順）。
       コメントへの通報には、そのコメント（本文・状態・どのつながりか）を添える */
    async reportQueue() {
      await ready();
      const c = await load();
      const { data, error } = await c.from('v_report_queue').select('*');
      if (error) throw error;
      const ids = data.filter((r) => r.target_type === 'comment' && /^[0-9a-f-]{36}$/i.test(r.target_id)).map((r) => r.target_id);
      const cm = {};
      if (ids.length) {
        const q = await c.from('comments').select(COLS + ', context:contexts(id, legacy_id, slug, route_name)').in('id', [...new Set(ids)]);
        if (!q.error) q.data.forEach((x) => { cm[x.id] = Object.assign(toComment(x), { status: x.status, context: x.context }); });
      }
      /* 編集者のページのひとことへの通報（target_type 'editor' で、id が uuid） */
      const nt = {}, nids = data.filter((r) => r.target_type === 'editor' && /^[0-9a-f-]{36}$/i.test(r.target_id)).map((r) => r.target_id);
      if (nids.length) {
        const q = await c.from('editor_notes').select(NOTE_COLS).in('id', [...new Set(nids)]);
        if (!q.error) q.data.forEach((x) => { nt[x.id] = Object.assign(toNote(x), { editorId: x.editor_id }); });
      }
      return data.map((r) => Object.assign({}, r, { comment: cm[r.target_id] || null, note: nt[r.target_id] || null }));
    },
    /* 通報を片づける：in_progress（確かめ中）・resolved（対応した）・rejected（対応しない）。resolution は運営の記録 */
    async setReport(id, status, resolution) {
      const c = await load();
      const { data, error } = await c.from('reports').update({ status, resolution: String(resolution || '').slice(0, 2000) }).eq('id', id).select('id');
      if (error) throw error;
      if (!data || !data.length) { const e = new Error('権限がありません'); e.code = '42501'; throw e; }
    },

    /* AI に初稿を頼む（backend/migrations/14。書くのは先生のパソコンの gpt-pipe：ChatGPT、利用枠が尽きたら Claude）。
       頼めるのは編集者・運営者（最後に決めるのは DB）。config.js の gptDrafts が true のときだけ出す */
    canAskGpt: () => !!(ON && C.gptDrafts && me && (me.role === 'editor' || me.role === 'operator') && me.status !== 'suspended'),
    /* 自分の依頼（新しい順）。できあがったものは result に初稿 { a, b, context, sources, … } */
    async gptRequests(limit = 8) {
      await ready();
      if (!me) return [];
      const c = await load();
      const { data, error } = await c.from('connection_requests').select(GPT_COLS)
        .eq('user_id', me.uid).order('created_at', { ascending: false }).limit(limit);
      if (error) throw error;
      return data;
    },
    async gptRequest(id) {
      await ready();
      const c = await load();
      const { data, error } = await c.from('connection_requests').select(GPT_COLS).eq('id', id).maybeSingle();
      if (error) throw error;
      return data;
    },
    async askGpt({ a, b, note }) {
      const c = await load();
      const row = { a_title: String(a || '').trim().slice(0, 120), b_title: String(b || '').trim().slice(0, 120), note: String(note || '').trim().slice(0, 400) };
      const { data, error } = await c.from('connection_requests').insert(row).select(GPT_COLS).single();
      if (error) throw error;
      return data;
    },
    /* 取り消せるのは、まだ待っている依頼だけ */
    async cancelGpt(id) {
      const c = await load();
      const { data, error } = await c.from('connection_requests').update({ status: 'canceled' }).eq('id', id).eq('status', 'queued').select('id');
      if (error) throw error;
      if (!data || !data.length) { const e = new Error('もう書き始めているので、取り消せません'); e.code = '42501'; throw e; }
    },

    /* ---------- 編集者が書いたもの（backend/migrations/15） ----------
       posts()：公開中の、人が書いたもの（同期。控えから。toEntry の形）。store.js が見本に重ねる（slug が同じなら見本が勝つ）。
       people()：人に結びついた編集者（書いたものが無くても e/<id>/ を持つ）。postsVer() は読み直すたびに増える */
    posts: () => (ON ? cache.posts : []),
    people: () => (ON ? cache.people : []),
    postsVer: () => postsVer,
    loadPosts,
    /* 編集者としてログインしているか（同期。profiles.role。細かい決まりは DB） */
    isEditor: () => !!(me && (me.role === 'editor' || me.role === 'operator') && me.status !== 'suspended'),
    myEditor, publish, myPosts,
    /* 自分が編集者なら、その行（同期。控えから）。読者・ログインしていなければ null */
    mine: () => (ON && me && cache.ed && cache.ed.uid === me.uid ? cache.ed.editor : null),
    notes, addNote, deleteNote, hideNote, saveProfile,

    /* 運営者：編集者を招く（invite_editor）。登録済みの人ならすぐ結びつき 'linked'、まだなら 'invited'（登録して確かめたときに結びつく） */
    async inviteEditor({ email, id, name } = {}) {
      const c = await loadNow();
      const { data, error } = await c.rpc('invite_editor', { p_email: String(email || '').trim(), p_id: String(id || '').trim().toLowerCase(),
        p_name: String(name || '').trim().slice(0, 40) });
      if (error) throw error;
      quiet(loadPosts());
      return data;
    },
    /* 運営者：編集者の一覧（招待中のアドレスを添える） */
    async editorList() {
      await ready();
      const c = await load();
      const [e, i] = await Promise.all([
        c.from('editors').select(PEOPLE_COLS + ', status, is_ai_desk, created_at, user_id').order('created_at'),
        c.from('editor_invites').select('email, editor_id, created_at, accepted_at')
      ]);
      if (e.error) throw e.error;
      const inv = {};
      if (!i.error) i.data.forEach((x) => { (inv[x.editor_id] = inv[x.editor_id] || []).push(x); });
      return e.data.map((x) => Object.assign(toPerson(x), { status: x.status, ai: x.is_ai_desk, linked: !!x.user_id, createdAt: x.created_at, invites: inv[x.id] || [] }));
    },
    /* 運営者：先生のパソコンで動く gpt-pipe の様子と、指示（backend/migrations/18）。パソコンは一分ごとに様子を書き、指示を受け取る。
       指示できる種類と中身の決まりは DB が確かめる（private.pipe_command_error） */
    pipe: {
      /* いちばん新しく知らせてきた一台。まだ無ければ null */
      async status() {
        await ready();
        const c = await load();
        const { data, error } = await c.from('pipe_status').select('label, state, reported_at').order('reported_at', { ascending: false }).limit(1);
        if (error) throw error;
        return data && data[0] ? { label: data[0].label, at: data[0].reported_at, state: data[0].state || {} } : null;
      },
      async commands(limit = 8) {
        await ready();
        const c = await load();
        const { data, error } = await c.from('pipe_commands').select('id, kind, args, status, message, created_at, finished_at').order('created_at', { ascending: false }).limit(limit);
        if (error) throw error;
        return data;
      },
      async send(kind, args = {}) {
        const c = await load();
        const { data, error } = await c.from('pipe_commands').insert({ kind, args }).select('id').single();
        if (error) throw error;
        return data.id;
      },
      async cancel(id) {
        const c = await load();
        const { data, error } = await c.from('pipe_commands').update({ status: 'canceled' }).eq('id', id).in('status', ['queued', 'running']).select('id');
        if (error) throw error;
        if (!data || !data.length) { const e = new Error('もう終わっています'); e.code = '42501'; throw e; }
      }
    },
    /* 運営者：編集者の書いたものの状態を変える（'public'・'private'・'hidden'。note は運営の記録に残る） */
    async review(id, status, note) {
      const c = await load();
      const { error } = await c.rpc('review_context', { p_context: id, p_status: status, p_note: String(note || '').slice(0, 1000) });
      if (error) throw error;
      quiet(loadPosts());
    }
  };

  if (!ON) return;
  /* 起動は、ページを描き終えて手が空いてから。Google から戻ったとき（?code=）だけはすぐ */
  const kick = () => quiet(ready());
  if (URGENT) kick(); else painted.then(kick);
  window.addEventListener('online', () => { if (client) poll(); else kick(); });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !client) return;
    if (Date.now() - lastPoll > 5 * MINUTE) poll();
    else { retryBurn(); quiet(flush()); if (me && me.nameUnknown) quiet(loadMine()); }
  });
})();
