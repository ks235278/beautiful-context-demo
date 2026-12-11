-- 18_pipe_control の確かめ。最後に必ず例外を投げて、まるごと取り消す（tools/sql-test.mjs 18）
do $$
declare
  rd uuid := gen_random_uuid(); op uuid := gen_random_uuid();
  tok text := 'bcp_test18_' || repeat('x', 40); r jsonb; c1 uuid; c2 uuid; c3 uuid; s text; n int; ok int := 0;
  bad record;
begin
  insert into auth.users (id, email, email_confirmed_at) values
    (rd, 'bc-test-18-rd@example.invalid', now()), (op, 'bc-test-18-op@example.invalid', now());
  update public.profiles set role = 'operator' where id = op;
  insert into private.pipe_tokens (token_hash, label) values (encode(sha256(convert_to(tok, 'UTF8')), 'hex'), '試しのパソコン');
  delete from public.pipe_commands;

  -- 1. 合言葉が違えば、様子も書けず、指示も受け取れない
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  begin perform public.pipe_report('bcp_' || repeat('y', 43), '{}'); raise exception 'BC_TEST_NG 1';
  exception when insufficient_privilege then null; end;
  begin perform public.pipe_command_done('bcp_' || repeat('y', 43), gen_random_uuid(), true, ''); raise exception 'BC_TEST_NG 1b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 2. ログインしていない人は、読めず、指示できない
  begin perform 1 from public.pipe_status; raise exception 'BC_TEST_NG 2';
  exception when insufficient_privilege then null; end;
  begin insert into public.pipe_commands (kind) values ('pause'); raise exception 'BC_TEST_NG 2b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 3. パソコンが様子を送る（指示はまだ無い）
  r := public.pipe_report(tok, '{"doing":"idle"}');
  if r <> '{"commands": [], "canceled": []}'::jsonb then raise exception 'BC_TEST_NG 3（%）', r; end if; ok := ok + 1;

  -- 4. 読者には見えず、指示もできない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  select count(*) into n from public.pipe_status;
  if n <> 0 then raise exception 'BC_TEST_NG 4'; end if;
  begin insert into public.pipe_commands (kind) values ('pause'); raise exception 'BC_TEST_NG 4b';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 5. 運営者には見える
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  select state ->> 'doing' into s from public.pipe_status where label = '試しのパソコン';
  if s is distinct from 'idle' then raise exception 'BC_TEST_NG 5'; end if; ok := ok + 1;

  -- 6. 運営者の指示：決まった形だけ
  insert into public.pipe_commands (kind, args) values ('write', '{"a":"細野晴臣","b":"銀河鉄道の夜","editor":"ai-gen"}') returning id into c1;
  insert into public.pipe_commands (kind, args) values ('limit', '{"maxPerDay":10,"fromHour":8,"toHour":22,"claudePerDay":5}') returning id into c2;
  insert into public.pipe_commands (kind, args) values ('editor', '{"id":"ai-kai","active":false}') returning id into c3;
  for bad in select * from (values
    ('shell', '{"cmd":"dir"}'), ('write', '{}'), ('write', '{"a":"x","cmd":"dir"}'), ('write', '{"a":["x"]}'), ('write', '{"a":"x","editor":"../x"}'),
    ('limit', '{}'), ('limit', '{"maxPerDay":999}'), ('limit', '{"claudePerDay":61}'), ('limit', '{"everyMinutes":1}'), ('limit', '{"maxPerDay":"10"}'), ('limit', '{"maxPerDay":1.5}'),
    ('limit', '{"fromHour":10,"toHour":9}'), ('editor', '{"id":"ai-kai"}'), ('editor', '{"id":"chief","active":false}'), ('pause', '{"x":1}'), ('pause', '[]')
  ) v(k, a) loop
    begin
      insert into public.pipe_commands (kind, args) values (bad.k, bad.a::jsonb);
      raise exception 'BC_TEST_NG 6（% %）', bad.k, bad.a;
    exception when invalid_parameter_value then null; end;
  end loop;
  ok := ok + 1;

  -- 7. 運営者でも、状態や結果を名乗って入れたり、中身を書き換えたりはできない
  begin insert into public.pipe_commands (kind, status) values ('pause', 'done'); raise exception 'BC_TEST_NG 7';
  exception when insufficient_privilege then null; end;
  begin update public.pipe_commands set args = '{}' where id = c1; raise exception 'BC_TEST_NG 7b';
  exception when insufficient_privilege then null; end;
  begin update public.pipe_commands set status = 'done' where id = c1; raise exception 'BC_TEST_NG 7c';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 8. 取り消した指示は渡らない。残りは一度だけ、入れた順に渡る
  update public.pipe_commands set status = 'canceled' where id = c3;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  r := public.pipe_report(tok, '{"doing":"writing"}');
  if jsonb_array_length(r -> 'commands') <> 2 then raise exception 'BC_TEST_NG 8（%）', r; end if;
  r := public.pipe_report(tok, '{"doing":"writing"}', array[c1, c2]);
  if r <> '{"commands": [], "canceled": []}'::jsonb then raise exception 'BC_TEST_NG 8b（%）', r; end if; ok := ok + 1;

  -- 9. 受け取られたあとでも取り消せて、パソコンに伝わる。あとから「できた」と言われても取り消しのまま
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  update public.pipe_commands set status = 'canceled' where id = c1;
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  r := public.pipe_report(tok, '{}', array[c1, c2]);
  if r -> 'canceled' <> jsonb_build_array(c1) then raise exception 'BC_TEST_NG 9（%）', r; end if;
  perform public.pipe_command_done(tok, c1, true, 'できた');
  perform public.pipe_command_done(tok, c2, true, '一日 10 本まで');
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  select string_agg(c.status, ',' order by c.status) into s from public.pipe_commands c where c.id in (c1, c2);
  if s <> 'canceled,done' then raise exception 'BC_TEST_NG 9b（%）', s; end if; ok := ok + 1;

  -- 10. 一日たった「書いて」は出さない。「止める」は古くても渡る（SQL から入れる形でも、形は確かめる）
  perform set_config('role', 'postgres', true);
  perform set_config('request.jwt.claims', '', true);
  insert into public.pipe_commands (kind, args, created_at) values ('write', '{"a":"古い"}', now() - interval '25 hours'), ('pause', '{}', now() - interval '25 hours');
  begin insert into public.pipe_commands (kind) values ('shell'); raise exception 'BC_TEST_NG 10';
  exception when invalid_parameter_value then null; end;
  perform set_config('role', 'anon', true);
  r := public.pipe_report(tok, '{}');
  if jsonb_array_length(r -> 'commands') <> 1 or r #>> '{commands,0,kind}' <> 'pause' then raise exception 'BC_TEST_NG 10b（%）', r; end if; ok := ok + 1;

  -- 11. 大きすぎる様子は断る
  begin perform public.pipe_report(tok, jsonb_build_object('x', repeat('a', 41000))); raise exception 'BC_TEST_NG 11';
  exception when check_violation then ok := ok + 1; end;

  -- 12. 合言葉の表は API から見えない。合言葉を消すと、様子も消え、もう通らない
  begin perform 1 from private.pipe_tokens; raise exception 'BC_TEST_NG 12';
  exception when insufficient_privilege then null; end;
  perform set_config('role', 'postgres', true);
  delete from private.pipe_tokens where label = '試しのパソコン';
  select count(*) into n from public.pipe_status where label = '試しのパソコン';
  if n <> 0 then raise exception 'BC_TEST_NG 12b'; end if;
  perform set_config('role', 'anon', true);
  begin perform public.pipe_report(tok, '{}'); raise exception 'BC_TEST_NG 12c';
  exception when insufficient_privilege then ok := ok + 1; end;

  raise exception 'BC_TEST_OK 18_pipe_control %/12', ok;
end $$;
