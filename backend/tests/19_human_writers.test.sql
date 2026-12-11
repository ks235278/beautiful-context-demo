-- 19_human_writers の確かめ。最後に必ず例外を投げて、まるごと取り消す（tools/sql-test.mjs 19）
-- 頼む → 先生のパソコンが受け取って書く → 本人に届く → 自分の名前で公開、を、編集長（運営者）・運営者で編集者・ただの編集者の三人で通す
do $$
declare
  ch uuid := gen_random_uuid(); ct uuid := gen_random_uuid(); ed uuid := gen_random_uuid(); rd uuid := gen_random_uuid();
  tok text := 'bcp_test19_' || repeat('x', 40); j jsonb; res jsonb; who record; req uuid; w1 uuid; w2 uuid; c1 uuid; s text; n int; ok int := 0; v_chief text;
begin
  insert into auth.users (id, email, email_confirmed_at) values
    (ch, 'bc-test-19-ch@example.invalid', now()), (ct, 'bc-test-19-ct@example.invalid', now()),
    (ed, 'bc-test-19-ed@example.invalid', now()), (rd, 'bc-test-19-rd@example.invalid', now());
  update public.profiles set display_name = '試しの人' where id in (ch, ct, ed, rd);
  insert into private.pipe_tokens (token_hash, label) values (encode(sha256(convert_to(tok, 'UTF8')), 'hex'), '試しのパソコン');
  update public.connection_requests set status = 'canceled' where status = 'queued';
  -- 編集長の行を先生に結び、先生と CTO を運営者に（本番で手で流すのと同じ文の形）
  update public.profiles set role = 'operator' where id in (ch, ct);
  update public.editors set user_id = ch where id = 'chief' and true;
  select name into v_chief from public.editors where id = 'chief';

  -- 1. 運営者は、自分自身も編集者として招ける
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ct, 'role', 'authenticated')::text, true);
  if public.invite_editor('bc-test-19-ct@example.invalid', 'bct19-ct', '試し運営') <> 'linked' then raise exception 'BC_TEST_NG 1'; end if;
  if public.invite_editor('bc-test-19-ed@example.invalid', 'bct19-ed', '試し編集者') <> 'linked' then raise exception 'BC_TEST_NG 1b'; end if;
  select role into s from public.profiles where id = ct;
  if s <> 'operator' then raise exception 'BC_TEST_NG 1c：運営者でなくなった（%）', s; end if; ok := ok + 1;

  for who in select * from (values (ch, 'chief', v_chief, 'a'), (ct, 'bct19-ct', '試し運営', 'b'), (ed, 'bct19-ed', '試し編集者', 'c')) v(uid, eid, name, k) loop
    -- 2. 頼む
    perform set_config('role', 'authenticated', true);
    perform set_config('request.jwt.claims', json_build_object('sub', who.uid, 'role', 'authenticated')::text, true);
    insert into public.connection_requests (a_title, b_title, note) values ('作品一' || who.k, '作品二' || who.k, '') returning id into req;
    -- 3. パソコンが受け取り、書いて返す
    perform set_config('role', 'anon', true);
    perform set_config('request.jwt.claims', '', true);
    j := public.pipe_claim(tok);
    if (j ->> 'id')::uuid is distinct from req or j ->> 'editorId' is distinct from who.eid or j ->> 'editorName' is distinct from who.name then raise exception 'BC_TEST_NG 3（% → %）', who.eid, j; end if;
    perform public.pipe_finish(tok, req, 'done', jsonb_build_object('a', '{}'::jsonb, 'b', '{}'::jsonb, 'context', jsonb_build_object('headline', '見出し'), 'model', 'claude-sonnet'), '');
    -- 4. 本人に届く
    perform set_config('role', 'authenticated', true);
    perform set_config('request.jwt.claims', json_build_object('sub', who.uid, 'role', 'authenticated')::text, true);
    select result into res from public.connection_requests where id = req and status = 'done';
    if res -> 'context' ->> 'headline' is distinct from '見出し' then raise exception 'BC_TEST_NG 4'; end if;
    select count(*) into n from public.notifications x where x.user_id = who.uid and x.link = 'editor.html?req=' || req and x.title = 'AI の初稿ができました';
    if n <> 1 then raise exception 'BC_TEST_NG 4b（%）', n; end if;
    -- 5. 自分の名前で、そのまま公開（backend.js の publish と同じ列。名前は送らない）
    insert into public.works (slug, title) values ('bct19-' || who.k || '1', '作品一' || who.k) returning id into w1;
    insert into public.works (slug, title) values ('bct19-' || who.k || '2', '作品二' || who.k) returning id into w2;
    insert into public.contexts (slug, work_a_id, work_b_id, route_name, label, headline, body, editor_id, status)
    values ('bct19-' || who.k, w1, w2, '路線', 'CONTEXT', '見出し', '<p>本文</p>', who.eid, 'public') returning id, author_name into c1, s;
    if s is distinct from who.name then raise exception 'BC_TEST_NG 5（% の名前が %）', who.eid, s; end if;
    -- 6. ログインしていない人にも、すぐ見える
    perform set_config('role', 'anon', true);
    perform set_config('request.jwt.claims', '', true);
    select count(*) into n from public.contexts c where c.id = c1 and c.status = 'public' and c.author_name = who.name;
    if n <> 1 then raise exception 'BC_TEST_NG 6（%）', who.eid; end if;
    ok := ok + 1;
  end loop;

  -- 7. 自分の書いたものを直しても、名前は変わらない。下書きにも戻せる
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ct, 'role', 'authenticated')::text, true);
  update public.contexts set headline = '直した', status = 'private' where slug = 'bct19-b' returning author_name into s;
  if s is distinct from '試し運営' then raise exception 'BC_TEST_NG 7（%）', s; end if; ok := ok + 1;

  -- 8. 運営者がほかの人の分を直しても、その人の名前のまま
  update public.contexts set headline = '運営が直した' where slug = 'bct19-c' returning author_name into s;
  if s is distinct from '試し編集者' then raise exception 'BC_TEST_NG 8（%）', s; end if; ok := ok + 1;

  -- 9. 編集長が、見本（seed.js）の区間を直しても、書き手の名前は見本のまま
  perform set_config('request.jwt.claims', json_build_object('sub', ch, 'role', 'authenticated')::text, true);
  select count(*) into n from public.contexts c where c.legacy_id is not null and c.editor_id = 'chief' and c.author_name is distinct from v_chief;
  if n > 0 then
    select c.author_name, c.id into s, c1 from public.contexts c where c.legacy_id is not null and c.editor_id = 'chief' and c.author_name is distinct from v_chief limit 1;
    update public.contexts set author_name = s where id = c1 returning author_name into s;
    if s is not distinct from v_chief then raise exception 'BC_TEST_NG 9'; end if;
  end if;
  ok := ok + 1;

  -- 10. 読者は頼めない・書けない
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  begin insert into public.connection_requests (a_title) values ('x'); raise exception 'BC_TEST_NG 10';
  exception when insufficient_privilege then null; end;
  begin insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status) values ('bct19-x', w1, w2, 'x', 'x', 'chief', 'public'); raise exception 'BC_TEST_NG 10b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 11. サイトの写し（pipe_sync）は、人に結んだ編集長の行を書き換えない
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  j := public.pipe_sync(tok, '[{"id":"chief","name":"べつの名前","authors":["編集部"]}]', '[]', '[]');
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ch, 'role', 'authenticated')::text, true);
  select name into s from public.editors where id = 'chief';
  if s is distinct from v_chief then raise exception 'BC_TEST_NG 11（%）', s; end if; ok := ok + 1;

  raise exception 'BC_TEST_OK 19_human_writers：% 項目（編集長の見本で名前の違うもの %）', ok, n;
end $$;
