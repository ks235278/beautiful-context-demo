/* Beautiful Context — バックエンド（Supabase）の設定。

   ここにあるのは公開してよい値だけ：プロジェクトの URL と publishable key（旧 anon key）。
   守りは RLS（backend/schema.sql）。この鍵を知っていても、読めるのは公開中のもの、書けるのは本人の分だけ。
   service_role（secret key）は、ここにも、ほかのどのファイルにも絶対に書かない。

   backend
     'supabase' … 本番。読むものは docs/data/ の一覧と中身（元は seed.js。tools/build-data.mjs）と、編集者が Supabase に書いた公開中のもの（migration 15）。
                  ログイン・フォロー・共感・コメント・編集者の公開も Supabase へ
     'local'    … いままでどおり、この端末の中だけ（戻すときはここを 'local' に）
     'snapshot' … プリレンダー（tools/prerender.mjs が ?static=1 で開く）。ネットに一切出ない */
window.BC_CONFIG = {
  backend: /[?&]static=1(&|$)/.test(location.search) ? 'snapshot' : 'supabase',
  supabaseUrl: 'https://jajlkgybusedmvjmnqjc.supabase.co',
  supabaseAnonKey: 'sb_publishable_VHjpIckzfwazjXOba3SSig_MEXO0-RC',
  /* Google・Apple でのログイン。ダッシュボードで provider を有効にしてから true にする（有効でないまま押すと、Supabase の英語のエラーの画面に出る）。
     Google は OAuth クライアント、Apple は Apple Developer の Services ID と鍵が要る（agent-notes/google-login-20261103.md）。
     iPhone のホーム画面の BC で戻ってこられないと分かったら false に戻す */
  googleEnabled: false,
  appleEnabled: false,
  /* editor.html の「AI に初稿を頼む」（編集者・運営者だけに出る）。書くのは先生のパソコンの gpt-pipe（ChatGPT、利用枠が尽きたら Claude）。
     パソコンを長く止めるときは false に（何も出なくなる） */
  gptDrafts: true,
  /* コンテクストページの COMMENTS の行に ♡（共感）を出す。先生の見本（flow0921-2 / demo-1）には描かれていないので、決まるまで false
     （agent-notes/editor-wall-20261203.md「意見が割れた」） */
  ctxHeart: false,
  /* 電波の悪いところで画面を待たせない（これを超えた通信は打ち切り、outbox に積む） */
  timeoutMs: 6000
};
