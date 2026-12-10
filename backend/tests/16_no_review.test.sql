-- 16_no_review の確かめ。何も残さない：最後の行がわざと例外を投げ、全体を取り消す（12〜15 と同じ流し方）。
--   node tools/sql-test.mjs 16   → SQL Editor / execute_sql
do $$
declare
  ua uuid := gen_random_uuid();   -- 編集者（can_publish = false のまま招く）
  rd uuid := gen_random_uuid();   -- 読者
  r2 uuid := gen_random_uuid();   -- ほかの読者
  op uuid := gen_random_uuid();   -- 運営者
  wa uuid;
  wb uuid;
  ca uuid;
  cm uuid;
  s  text;
  n  int;
  i  int;
  ok int := 0;
begin
  -- 1. 待っていたものが残っていない
  select (select count(*) from public.comments where status = 'pending')
       + (select count(*) from public.contexts where status = 'submitted' and deleted_at is null) into n;
  if n <> 0 then raise exception 'BC_TEST_NG 1：待っているものが残った（%）', n; end if; ok := ok + 1;

  insert into auth.users (id, email, email_confirmed_at) values
    (ua, 'bc-test-16-a@example.invalid', now()), (rd, 'bc-test-16-rd@example.invalid', now()),
    (r2, 'bc-test-16-r2@example.invalid', now()), (op, 'bc-test-16-op@example.invalid', now());
  update public.profiles set role = 'operator' where id = op;
  update public.profiles set display_name = '試し編集者' where id = ua;
  update public.profiles set display_name = '試し読者' where id = rd;
  update public.profiles set display_name = 'ほかの読者' where id = r2;

  -- 2. 招いたばかりの編集者（can_publish を渡さない）が、そのまま公開できる
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  s := public.invite_editor('bc-test-16-a@example.invalid', 'bct16-a', '試し編集者A');
  if s <> 'linked' then raise exception 'BC_TEST_NG 2：結びつかない（%）', s; end if;
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  insert into public.works (slug, title) values ('bct16-a1', 'A の作品一') returning id into wa;
  insert into public.works (slug, title) values ('bct16-a2', 'A の作品二') returning id into wb;
  insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status)
  values ('bct16-a1--bct16-a2', wa, wb, 'A の路線', 'A の見出し', 'bct16-a', 'public') returning id into ca;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.contexts c where c.id = ca and c.published_at is not null;
  if n <> 1 then raise exception 'BC_TEST_NG 2b：未ログインの読者に見えない'; end if; ok := ok + 1;
  -- 3. 公開中のまま直せる
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  update public.contexts set headline = '直した見出し' where id = ca;
  select count(*) into n from public.contexts c where c.id = ca and c.headline = '直した見出し' and c.status = 'public';
  if n <> 1 then raise exception 'BC_TEST_NG 3：公開中のものを直せない'; end if; ok := ok + 1;

  -- 4. 読者（編集者でない人）は、コンテクストを書けないまま
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  begin
    insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status)
    values ('bct16-rd', wa, wb, 'x', 'x', 'bct16-a', 'public');
    raise exception 'BC_TEST_NG 4：読者が書けた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 5. 読者のコメントは、送ったらすぐ、だれにでも見える。数も増える（状態を偽って送っても同じ）
  insert into public.comments (context_id, body) values (ca, 'いいつながり') returning id, status::text into cm, s;
  if s <> 'approved' then raise exception 'BC_TEST_NG 5：すぐ出ない（%）', s; end if;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.comments m where m.id = cm and m.display_name = '試し読者';
  if n <> 1 then raise exception 'BC_TEST_NG 5b：未ログインの読者に見えない'; end if;
  select count(*) into n from public.context_stats t where t.context_id = ca and t.comments = 1;
  if n <> 1 then raise exception 'BC_TEST_NG 5c：コメントの数が増えない'; end if; ok := ok + 1;
  -- 6. 未ログインでは書けない
  begin insert into public.comments (context_id, body) values (ca, 'だれか'); raise exception 'BC_TEST_NG 6：未ログインで書けた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 7. ほかの読者は、人のコメントを隠せない・消せない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', r2, 'role', 'authenticated')::text, true);
  update public.comments set status = 'hidden' where id = cm;
  get diagnostics n = row_count;
  delete from public.comments where id = cm;
  get diagnostics i = row_count;
  if n + i <> 0 then raise exception 'BC_TEST_NG 7：ほかの人のコメントに触れた'; end if; ok := ok + 1;
  -- 8. 運営者が隠すと、だれにも見えず、数も戻る。書いた本人は出し直せない
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  update public.comments set status = 'hidden' where id = cm;
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  update public.comments set status = 'approved' where id = cm;
  get diagnostics i = row_count;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.comments m where m.id = cm;
  if n <> 0 or i <> 0 then raise exception 'BC_TEST_NG 8：隠れない・本人が戻せた（%・%）', n, i; end if;
  select count(*) into n from public.context_stats t where t.context_id = ca and t.comments = 0;
  if n <> 1 then raise exception 'BC_TEST_NG 8b：数が戻らない'; end if; ok := ok + 1;

  -- 9. 送りすぎは止まったまま（1時間に10件。隠したものも数える）
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  for i in 1..9 loop insert into public.comments (context_id, body) values (ca, '連投 ' || i); end loop;
  begin insert into public.comments (context_id, body) values (ca, '11 件目'); raise exception 'BC_TEST_NG 9：送りすぎが止まらない';
  exception when program_limit_exceeded then ok := ok + 1; end;

  -- 9b. 編集者には掛からない（15 件続けて書ける）
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  for i in 1..15 loop insert into public.comments (context_id, body) values (ca, '編集者の返事 ' || i); end loop;
  select count(*) into n from public.comments m where m.user_id = ua and m.status = 'approved';
  if n <> 15 then raise exception 'BC_TEST_NG 9b：編集者が止められた（%）', n; end if; ok := ok + 1;

  -- 10. 運営者が隠したコンテクストは、書き手が自分で公開に戻せない
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  perform public.review_context(ca, 'hidden', null, '試し');
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  begin update public.contexts set status = 'public' where id = ca; raise exception 'BC_TEST_NG 10：隠したものを戻せた';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 11. 止めた編集者は、もう公開できない
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  update public.editors set status = 'suspended' where id = 'bct16-a';
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  begin
    insert into public.contexts (slug, work_a_id, work_b_id, route_name, headline, editor_id, status)
    values ('bct16-a-stop', wa, wb, 'x', 'x', 'bct16-a', 'public');
    raise exception 'BC_TEST_NG 11：止めた編集者が書けた';
  exception when insufficient_privilege then ok := ok + 1; end;

  raise exception 'BC_TEST_OK 16_no_review：% 項目すべて通った（この例外で全体を取り消す。何も残らない）', ok;
end $$;
