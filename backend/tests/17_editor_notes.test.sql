-- 17_editor_notes の確かめ。最後に必ず例外を投げて、まるごと取り消す（tools/sql-test.mjs 17）
do $$
declare
  ua uuid := gen_random_uuid(); ub uuid := gen_random_uuid(); rd uuid := gen_random_uuid(); op uuid := gen_random_uuid();
  na uuid; s text; n int; i int; ok int := 0;
begin
  insert into auth.users (id, email, email_confirmed_at) values
    (ua, 'bc-test-17-a@example.invalid', now()), (ub, 'bc-test-17-b@example.invalid', now()),
    (rd, 'bc-test-17-rd@example.invalid', now()), (op, 'bc-test-17-op@example.invalid', now());
  update public.profiles set role = 'operator' where id = op;
  update public.profiles set display_name = '試し読者' where id = rd;
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  perform public.invite_editor('bc-test-17-a@example.invalid', 'bct17-a', '試し編集者A');
  perform public.invite_editor('bc-test-17-b@example.invalid', 'bct17-b', '試し編集者B');

  -- 1. 編集者が本文だけ送る → 自分のページに、その場で出る
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  insert into public.editor_notes (body) values ('はじめまして。https://note.com/example/n/abc') returning id, editor_id into na, s;
  if s <> 'bct17-a' then raise exception 'BC_TEST_NG 1（%）', s; end if; ok := ok + 1;

  -- 2. ログインしていない人にも見える
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.editor_notes t where t.id = na;
  if n <> 1 then raise exception 'BC_TEST_NG 2'; end if; ok := ok + 1;

  -- 3. ログインしていない人は書けない
  begin insert into public.editor_notes (body) values ('だれか'); raise exception 'BC_TEST_NG 3';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 4. 読者は書けない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  begin insert into public.editor_notes (body) values ('読者'); raise exception 'BC_TEST_NG 4';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 5. ほかの編集者のページを名乗って書けない（列の権限）
  perform set_config('request.jwt.claims', json_build_object('sub', ub, 'role', 'authenticated')::text, true);
  begin insert into public.editor_notes (body, editor_id) values ('なりすまし', 'bct17-a'); raise exception 'BC_TEST_NG 5';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 6. 読者も、ほかの編集者も、人のひとことを隠せない・消せない・書き換えられない
  update public.editor_notes set hidden = true where id = na;
  get diagnostics n = row_count;
  delete from public.editor_notes where id = na;
  get diagnostics i = row_count;
  if n + i <> 0 then raise exception 'BC_TEST_NG 6'; end if;
  begin update public.editor_notes set body = '書き換え' where id = na; raise exception 'BC_TEST_NG 6b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 7. 空・長すぎは断る
  begin insert into public.editor_notes (body) values ('   '); raise exception 'BC_TEST_NG 7';
  exception when check_violation then null; end;
  begin insert into public.editor_notes (body) values (repeat('あ', 601)); raise exception 'BC_TEST_NG 7b';
  exception when check_violation then ok := ok + 1; end;

  -- 8. 数の上限はない（20 本続けて書ける）
  for i in 1..20 loop insert into public.editor_notes (body) values ('ひとこと ' || i); end loop;
  select count(*) into n from public.editor_notes t where t.editor_id = 'bct17-b';
  if n <> 20 then raise exception 'BC_TEST_NG 8（%）', n; end if; ok := ok + 1;

  -- 9. 運営者が隠すと、ほかの人には見えず、本人には見える。本人は戻せない
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  update public.editor_notes set hidden = true where id = na;
  get diagnostics n = row_count;
  if n <> 1 then raise exception 'BC_TEST_NG 9'; end if;
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  update public.editor_notes set hidden = false where id = na;
  get diagnostics i = row_count;
  select count(*) into n from public.editor_notes t where t.id = na and t.hidden;
  if n <> 1 or i <> 0 then raise exception 'BC_TEST_NG 9b（%・%）', n, i; end if;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.editor_notes t where t.id = na;
  if n <> 0 then raise exception 'BC_TEST_NG 9c'; end if; ok := ok + 1;

  -- 10. 本人は消せる
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ua, 'role', 'authenticated')::text, true);
  delete from public.editor_notes where id = na;
  get diagnostics n = row_count;
  if n <> 1 then raise exception 'BC_TEST_NG 10'; end if; ok := ok + 1;

  -- 11. プロフィール：自分の写真・名前・紹介文・note は直せる。肩書き（role_label）と人の行は直せない
  update public.editors set name = '改めた名前', photo = 'https://example.invalid/a.jpg', bio = '紹介', note = 'example' where id = 'bct17-a';
  get diagnostics n = row_count;
  update public.editors set bio = '人の行' where id = 'bct17-b';
  get diagnostics i = row_count;
  if n <> 1 or i <> 0 then raise exception 'BC_TEST_NG 11（%・%）', n, i; end if;
  begin update public.editors set role_label = 'EDITOR IN CHIEF' where id = 'bct17-a'; raise exception 'BC_TEST_NG 11b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 12. 編集者を止めたら、ひとことごと見えなくなり、書けない
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  update public.editors set status = 'suspended' where id = 'bct17-b';
  perform set_config('request.jwt.claims', json_build_object('sub', ub, 'role', 'authenticated')::text, true);
  begin insert into public.editor_notes (body) values ('止められたあと'); raise exception 'BC_TEST_NG 12';
  exception when insufficient_privilege then null; end;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  select count(*) into n from public.editor_notes t where t.editor_id = 'bct17-b';
  if n <> 0 then raise exception 'BC_TEST_NG 12b（%）', n; end if; ok := ok + 1;

  raise exception 'BC_TEST_OK 17_editor_notes：% 項目', ok;
end $$;
