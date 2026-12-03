-- 15_editor_wall の確かめ。何も残さない：最後の行がわざと例外を投げ、全体を取り消す（12〜14 と同じ流し方）。
--   node tools/sql-test.mjs 14 15   → SQL Editor / execute_sql（15 は 14 の合言葉の表を使う）
do $$
declare
  ua  uuid := gen_random_uuid();   -- 編集者 A になる人（もうアカウントがある）
  ub  uuid := gen_random_uuid();   -- 編集者 B になる人（あとでアカウントを作る）
  rd  uuid := gen_random_uuid();   -- 読者
  op  uuid := gen_random_uuid();   -- 運営者
  tok text := 'bc-test-15-token-' || md5(random()::text);
  s   text;
  j   jsonb;
  wa  uuid;
  wb  uuid;
  ca  uuid;
  cb  uuid;
  cs  uuid;
  n   int;
  ok  int := 0;
  eds jsonb := '[{"id": "bct15-ai", "name": "試しAI", "mark": "試", "role": "AI EDITOR", "bio": "試し", "authors": ["試しAI（生成AI）"]}]';
  wks jsonb := '[{"slug": "bct15-w1", "title": "試し作品一", "type": "映画", "year": "1999", "creator": "誰か", "summary": "一", "image": "img/works/x.jpg", "credit": "c", "creditUrl": "https://example.com/", "order": 106.5},
                 {"slug": "bct15-w2", "title": "試し作品二", "type": "書籍", "year": "1901", "creator": "誰か二", "summary": "二", "image": "", "credit": "", "creditUrl": ""}]';
  rws jsonb := '[{"id": "seed-bct15-1", "status": "public", "createdAt": "2026-12-01T00:00:00Z", "updatedAt": "2026-12-01T00:00:00Z", "reactions": 3, "a": "bct15-w1", "b": "bct15-w2",
                  "context": {"slug": "bct15-w1--bct15-w2", "routeName": "試しの路線", "label": "CONTEXT", "kind": "事実", "hub": "", "score": [3,4,5,2],
                              "headline": "試しの\n見出し", "relation": "一 ── 二", "leftStation": "一", "rightStation": "二",
                              "body": "<p>本文</p>", "author": "試しAI（生成AI）", "aiUrl": "", "line": {"color": "#ee8232"}, "review": "ai"}}]';
begin
  insert into auth.users (id, email, email_confirmed_at) values
    (ua, 'bc-test-15-a@example.invalid', now()), (rd, 'bc-test-15-rd@example.invalid', now()), (op, 'bc-test-15-op@example.invalid', now());
  update public.profiles set role = 'operator' where id = op;
  insert into private.pipe_tokens (token_hash, label) values (encode(sha256(convert_to(tok, 'UTF8')), 'hex'), 'bc-test-15');

  -- 1. 読者は招けない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  begin s := public.invite_editor('bc-test-15-x@example.invalid', 'bct15-x', '誰か'); raise exception 'BC_TEST_NG 1：読者が招けた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 2. 運営者が、もうアカウントのある人を招く → その場で編集者に（公開してよい）
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  s := public.invite_editor(' BC-Test-15-A@example.invalid ', 'bct15-a', '試し編集者A', true);
  select count(*) into n from public.editors e join public.profiles p on p.id = e.user_id
   where e.id = 'bct15-a' and e.user_id = ua and e.can_publish and p.role = 'editor';
  if s <> 'linked' or n <> 1 then raise exception 'BC_TEST_NG 2：結びつかない（%・%）', s, n; end if; ok := ok + 1;
  -- 3. まだアカウントの無い人：招待だけ。作って確かめたら結びつく（公開は審査のあと）
  s := public.invite_editor('bc-test-15-b@example.invalid', 'bct15-b', '試し編集者B');
  if s <> 'invited' then raise exception 'BC_TEST_NG 3：invited でない（%）', s; end if;
  -- 4. 同じ id・同じ人をもう一度は断る
  begin s := public.invite_editor('bc-test-15-y@example.invalid', 'bct15-a', '同じ id'); raise exception 'BC_TEST_NG 4：同じ id で招けた';
  exception when unique_violation then ok := ok + 1; end;
  begin s := public.invite_editor('bc-test-15-a@example.invalid', 'bct15-a2', '同じ人'); raise exception 'BC_TEST_NG 4b：同じ人を二人目にできた';
  exception when unique_violation then ok := ok + 1; end;
  -- 5. メールアドレスでないものは断る
  begin s := public.invite_editor('not-a-mail', 'bct15-z', '誰か'); raise exception 'BC_TEST_NG 5：変なアドレスで招けた';
  exception when invalid_parameter_value then ok := ok + 1; end;
  perform set_config('role', 'none', true);
  perform set_config('request.jwt.claims', '', true);
  insert into auth.users (id, email, email_confirmed_at) values (ub, 'bc-test-15-b@example.invalid', now());
  select count(*) into n from public.editors e where e.id = 'bct15-b' and e.user_id = ub and not e.can_publish;
  if n <> 1 then raise exception 'BC_TEST_NG 3b：作ったアカウントが結びつかない'; end if; ok := ok + 1;

  -- 6. 編集者 A が作品とコンテクストを書いて、そのまま公開する。書き手名は「編集部」を名乗っても A の名前になる
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  insert into public.works (slug, title) values ('bct15-a1', 'A の作品一') returning id into wa;
  insert into public.works (slug, title) values ('bct15-a2', 'A の作品二') returning id into wb;
  insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, body, author_name, editor_id, status)
  values ('bct15-a1--bct15-a2', wa, wb, 'A の路線', 'A の見出し', '<p>A</p>', '編集部', 'bct15-a', 'public') returning id into ca;
  select count(*) into n from public.contexts c where c.id = ca and c.author_name = '試し編集者A' and c.published_at is not null;
  if n <> 1 then raise exception 'BC_TEST_NG 6：書き手名が固定されない・公開にならない'; end if; ok := ok + 1;
  -- 7. 書き手名を書き換えても戻る
  update public.contexts set author_name = '眞江田國廣' where id = ca;
  select count(*) into n from public.contexts c where c.id = ca and c.author_name = '試し編集者A';
  if n <> 1 then raise exception 'BC_TEST_NG 7：書き手名を書き換えられた'; end if; ok := ok + 1;

  -- 8. 編集者 B（公開は審査のあと）：公開は断られ、審査に出すことはできる。A のものは直せない
  perform set_config('request.jwt.claims', json_build_object('sub', ub, 'role', 'authenticated')::text, true);
  begin
    insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status)
    values ('bct15-b-pub', wa, wb, 'B', 'B', 'bct15-b', 'public');
    raise exception 'BC_TEST_NG 8：審査なしで公開できた';
  exception when insufficient_privilege then ok := ok + 1; end;
  insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status)
  values ('bct15-b-sub', wa, wb, 'B の路線', 'B の見出し', 'bct15-b', 'submitted') returning id into cb;
  update public.contexts set headline = '書き換え' where id = ca;
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'BC_TEST_NG 8b：A のものを直せた'; end if; ok := ok + 1;

  -- 9. 未ログインの読者：A の公開したものと作品は読める。B の審査待ちは読めない
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.contexts c where c.id in (ca, cb);
  if n <> 1 then raise exception 'BC_TEST_NG 9：見えるものが違う（%）', n; end if;
  select count(*) into n from public.contexts c
    join public.works a on a.id = c.work_a_id join public.works b on b.id = c.work_b_id
    join public.editors e on e.id = c.editor_id
   where c.id = ca and a.title = 'A の作品一' and e.name = '試し編集者A';
  if n <> 1 then raise exception 'BC_TEST_NG 9b：作品・編集者が読めない'; end if; ok := ok + 1;

  -- 10. ログインした読者は、A のものに共感とコメントができる（コメントは確認待ち）。数が増える
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  update public.profiles set display_name = '試し読者' where id = rd;
  insert into public.reactions (context_id) values (ca);
  insert into public.comments (context_id, body) values (ca, 'いいつながり');
  select count(*) into n from public.context_stats s where s.context_id = ca and s.reactions = 1;
  if n <> 1 then raise exception 'BC_TEST_NG 10：共感の数が増えない'; end if;
  select count(*) into n from public.comments m where m.context_id = ca and m.status = 'pending' and m.user_id = rd;
  if n <> 1 then raise exception 'BC_TEST_NG 10b：コメントが確認待ちで入らない'; end if; ok := ok + 1;
  -- 11. A は自分のものに付いたコメントを通せる（schema.sql の決まり）。通すと、だれにでも見える
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  update public.comments set status = 'approved' where context_id = ca;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.comments m where m.context_id = ca;
  if n <> 1 then raise exception 'BC_TEST_NG 11：通したコメントが見えない'; end if; ok := ok + 1;

  -- 12. A が名前を変えると、書いたものの名前も揃う
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  update public.editors set name = '試し編集者A改' where id = 'bct15-a';
  select count(*) into n from public.contexts c where c.id = ca and c.author_name = '試し編集者A改';
  if n <> 1 then raise exception 'BC_TEST_NG 12：名前が揃わない'; end if; ok := ok + 1;

  -- 13. pipe_sync：合言葉が違うと断る
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  begin j := public.pipe_sync('bc-test-15-wrong-token-0123456789abcdef', eds, wks, rws); raise exception 'BC_TEST_NG 13：違う合言葉で通った';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 14. 試し（p_dry）：数だけ返して、何も残らない
  j := public.pipe_sync(tok, eds, wks, rws, false, true);
  select count(*) into n from public.contexts c where c.legacy_id = 'seed-bct15-1';
  if (j ->> 'contexts_new')::int <> 1 or (j ->> 'dry')::boolean is not true or n <> 0 then
    raise exception 'BC_TEST_NG 14：試しが残った・数が違う（% / %）', j, n;
  end if; ok := ok + 1;
  -- 15. 本番：編集者・作品・区間が入る。書き手名から編集者、共感の初期値、AI 初稿の印、公開
  j := public.pipe_sync(tok, eds, wks, rws);
  select c.id into cs from public.contexts c where c.legacy_id = 'seed-bct15-1';
  select count(*) into n from public.contexts c join public.context_stats t on t.context_id = c.id
    join public.works a on a.id = c.work_a_id
   where c.id = cs and c.editor_id = 'bct15-ai' and c.review = 'ai' and c.status = 'public' and c.published_at is not null
     and t.reactions = 3 and c.score = '{3,4,5,2}' and a.sort_order = 106.5 and a.credit_url = 'https://example.com/';
  if (j ->> 'editors')::int <> 1 or (j ->> 'works_new')::int <> 2 or (j ->> 'contexts_new')::int <> 1 or n <> 1 then
    raise exception 'BC_TEST_NG 15：写せていない（% / %）', j, n;
  end if; ok := ok + 1;
  -- 16. 同じものをもう一度：何も変わらない
  j := public.pipe_sync(tok, eds, wks, rws);
  if (j ->> 'editors')::int + (j ->> 'works_updated')::int + (j ->> 'contexts_new')::int + (j ->> 'contexts_updated')::int <> 0 then
    raise exception 'BC_TEST_NG 16：同じものでも書き換えた（%）', j;
  end if; ok := ok + 1;
  -- 17. 見出しを直す → その区間だけ直る
  j := public.pipe_sync(tok, eds, wks, jsonb_set(rws, '{0,context,headline}', '"直した見出し"'));
  select count(*) into n from public.contexts c where c.id = cs and c.headline = '直した見出し';
  if (j ->> 'contexts_updated')::int <> 1 or n <> 1 then raise exception 'BC_TEST_NG 17：直らない（%）', j; end if; ok := ok + 1;
  -- 18. 人のもの（A の slug・A の作品・人に結びついた編集者）には触れない
  j := public.pipe_sync(tok,
    '[{"id": "bct15-a", "name": "乗っ取り", "authors": []}]',
    '[{"slug": "bct15-a1", "title": "乗っ取り"}]',
    '[{"id": "seed-bct15-x", "a": "bct15-a1", "b": "bct15-a2", "context": {"slug": "bct15-a1--bct15-a2", "routeName": "x", "headline": "x"}}]');
  select count(*) into n from public.editors e where e.id = 'bct15-a' and e.name = '試し編集者A改';
  if n <> 1 then raise exception 'BC_TEST_NG 18：人の編集者を書き換えた'; end if;
  select count(*) into n from public.works w where w.slug = 'bct15-a1' and w.title = 'A の作品一';
  if n <> 1 then raise exception 'BC_TEST_NG 18b：人の作品を書き換えた'; end if;
  if jsonb_array_length(j -> 'skipped') <> 1 or (j ->> 'contexts_new')::int <> 0 then raise exception 'BC_TEST_NG 18c：同じ slug を飛ばさない（%）', j; end if;
  ok := ok + 1;
  -- 19. 写した区間にも、読者は共感できる（行があるので）
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  insert into public.reactions (context_id) values (cs);
  select count(*) into n from public.context_stats t where t.context_id = cs and t.reactions = 4;
  if n <> 1 then raise exception 'BC_TEST_NG 19：写した区間に共感できない'; end if; ok := ok + 1;
  -- 20. p_full：送らなかった見本は一時非表示（消さない）。人の書いたもの（A）はそのまま
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  j := public.pipe_sync(tok, '[]', '[]', '[]', true);
  perform set_config('role', 'none', true);
  select count(*) into n from public.contexts c where c.id = cs and c.status = 'hidden' and c.deleted_at is null;
  if n <> 1 or (j ->> 'contexts_hidden')::int < 1 then raise exception 'BC_TEST_NG 20：外した見本が隠れない（%）', j; end if;
  select count(*) into n from public.contexts c where c.id = ca and c.status = 'public';
  if n <> 1 then raise exception 'BC_TEST_NG 20b：人の書いたものまで隠した'; end if; ok := ok + 1;

  -- 21. 権限の形：pipe_sync は anon でも呼べる（合言葉で守る）、invite_editor は anon に出さない
  select count(*) into n where has_function_privilege('anon', 'public.pipe_sync(text, jsonb, jsonb, jsonb, boolean, boolean)', 'execute')
     and not has_function_privilege('anon', 'public.invite_editor(text, text, text, boolean)', 'execute')
     and has_function_privilege('authenticated', 'public.invite_editor(text, text, text, boolean)', 'execute');
  if n <> 1 then raise exception 'BC_TEST_NG 21：権限の形が違う'; end if; ok := ok + 1;

  raise exception 'BC_TEST_OK 15_editor_wall：% 項目すべて通った（この例外で全体を取り消す。何も残らない）', ok;
end $$;
