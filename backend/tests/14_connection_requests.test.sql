-- 14_connection_requests の確かめ。何も残さない：最後の行がわざと例外を投げ、全体を取り消す（12・13 と同じ流し方）。
--   node tools/sql-test.mjs 14   → SQL Editor / execute_sql
do $$
declare
  ed  uuid := gen_random_uuid();   -- 編集者
  ed2 uuid := gen_random_uuid();   -- ほかの編集者
  rd  uuid := gen_random_uuid();   -- 読者
  op  uuid := gen_random_uuid();   -- 運営者
  tok text := 'bc-test-14-token-' || md5(random()::text);
  j   jsonb;
  id1 uuid;
  id2 uuid;
  id3 uuid;
  n   int;
  ok  int := 0;
begin
  insert into auth.users (id, email, email_confirmed_at) values
    (ed,  'bc-test-14-ed@example.invalid',  now()), (ed2, 'bc-test-14-ed2@example.invalid', now()),
    (rd,  'bc-test-14-rd@example.invalid',  now()), (op,  'bc-test-14-op@example.invalid',  now());
  update public.profiles set role = 'editor' where id in (ed, ed2);
  update public.profiles set role = 'operator' where id = op;
  insert into public.editors (id, user_id, name) values ('bct14-ed', ed, '試し編集者'), ('bct14-ed2', ed2, '試し編集者二');
  insert into private.pipe_tokens (token_hash, label) values (encode(sha256(convert_to(tok, 'UTF8')), 'hex'), 'bc-test-14');

  -- 1. 読者は頼めない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', rd, 'role', 'authenticated')::text, true);
  begin insert into public.connection_requests (a_title) values ('銀河鉄道の夜'); raise exception 'BC_TEST_NG 1：読者が頼めた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 2. 編集者は頼める。状態・結果・本人・編集者・回数は、送った値ではなく決まった値になる
  perform set_config('request.jwt.claims', json_build_object('sub', ed, 'role', 'authenticated')::text, true);
  insert into public.connection_requests (a_title, b_title, note, status, result, user_id, editor_id, attempts)
  values ('  銀河鉄道の夜 ', '細野晴臣', 'メモ', 'done', '{"x": 1}', ed2, 'bct14-ed2', 5) returning id into id1;
  select count(*) into n from public.connection_requests c
   where c.id = id1 and c.status = 'queued' and c.result is null and c.attempts = 0 and c.user_id = ed
     and c.editor_id = 'bct14-ed' and c.a_title = '銀河鉄道の夜' and c.b_title = '細野晴臣';
  if n <> 1 then raise exception 'BC_TEST_NG 2：決まった値になっていない'; end if; ok := ok + 1;
  -- 3. 題が空白だけなら入らない
  begin insert into public.connection_requests (a_title) values ('   '); raise exception 'BC_TEST_NG 3：空の題が入った';
  exception when check_violation then ok := ok + 1; end;
  -- 4. 待ち・書いている途中は 3 本まで
  insert into public.connection_requests (a_title) values ('二本目') returning id into id2;
  insert into public.connection_requests (a_title, b_title) values ('三本目', 'B') returning id into id3;
  begin insert into public.connection_requests (a_title) values ('四本目'); raise exception 'BC_TEST_NG 4：4 本目が入った';
  exception when program_limit_exceeded then ok := ok + 1; end;

  -- 5. 本人が変えられる列は status だけ（列の権限）
  begin update public.connection_requests set a_title = '書き換え' where id = id1; raise exception 'BC_TEST_NG 5：題を書き換えられた';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 6. 本人は「できた」にできない
  begin update public.connection_requests set status = 'done' where id = id1; raise exception 'BC_TEST_NG 6：自分で done にできた';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 7. 待ちは取り消せる。取り消したものは戻せない
  update public.connection_requests set status = 'canceled' where id = id3;
  get diagnostics n = row_count;
  if n <> 1 then raise exception 'BC_TEST_NG 7：取り消せない'; end if;
  begin update public.connection_requests set status = 'queued' where id = id3; raise exception 'BC_TEST_NG 7b：取り消しを戻せた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 8. ほかの編集者からは見えない・取り消せない
  perform set_config('request.jwt.claims', json_build_object('sub', ed2, 'role', 'authenticated')::text, true);
  select count(*) into n from public.connection_requests;
  if n <> 0 then raise exception 'BC_TEST_NG 8：他人の依頼が見えた'; end if;
  update public.connection_requests set status = 'canceled' where id = id1;
  get diagnostics n = row_count;
  if n <> 0 then raise exception 'BC_TEST_NG 8b：他人の依頼を取り消せた'; end if; ok := ok + 1;
  -- 9. 運営者には見える
  perform set_config('request.jwt.claims', json_build_object('sub', op, 'role', 'authenticated')::text, true);
  select count(*) into n from public.connection_requests c where c.user_id = ed;
  if n <> 3 then raise exception 'BC_TEST_NG 9：運営者に見えない（%）', n; end if; ok := ok + 1;

  -- 10. anon は表を読めない。合言葉の表と pipe_auth にも触れない
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  begin perform 1 from public.connection_requests; raise exception 'BC_TEST_NG 10：anon が読めた';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin perform 1 from private.pipe_tokens; raise exception 'BC_TEST_NG 10b：anon が合言葉の表を読めた';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin perform private.pipe_auth(tok); raise exception 'BC_TEST_NG 10c：anon が pipe_auth を呼べた';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 11. 合言葉が違う・短いと断る
  begin j := public.pipe_claim('bc-test-14-wrong-token-0123456789abcdef'); raise exception 'BC_TEST_NG 11：違う合言葉で通った';
  exception when insufficient_privilege then ok := ok + 1; end;
  begin j := public.pipe_claim('short'); raise exception 'BC_TEST_NG 11b：短い合言葉で通った';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 12. 正しい合言葉で、いちばん古い待ち（id1）を受け取る。次は id2。取り消した id3 は来ない。その次は無い
  j := public.pipe_claim(tok);
  if j is null or (j ->> 'id')::uuid <> id1 or j ->> 'a' <> '銀河鉄道の夜' or j ->> 'b' <> '細野晴臣' or j ->> 'note' <> 'メモ'
     or j ->> 'editorName' <> '試し編集者' or (j ->> 'attempts')::int <> 1 then
    raise exception 'BC_TEST_NG 12：受け取ったものが違う（%）', j;
  end if;
  j := public.pipe_claim(tok);
  if j is null or (j ->> 'id')::uuid <> id2 then raise exception 'BC_TEST_NG 12b：二本目が違う（%）', j; end if;
  j := public.pipe_claim(tok);
  if j is not null then raise exception 'BC_TEST_NG 12c：取り消したものか、無いはずのものが来た（%）', j; end if; ok := ok + 1;

  -- 13. 書いている途中は、本人も取り消せない
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ed, 'role', 'authenticated')::text, true);
  begin update public.connection_requests set status = 'canceled' where id = id1; raise exception 'BC_TEST_NG 13：書いている途中を取り消せた';
  exception when insufficient_privilege then ok := ok + 1; end;

  -- 14. pipe_finish：状態が違う・初稿が無いと断る
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  begin perform public.pipe_finish(tok, id1, 'published', null, ''); raise exception 'BC_TEST_NG 14：知らない状態で通った';
  exception when invalid_parameter_value then ok := ok + 1; end;
  begin perform public.pipe_finish(tok, id1, 'done', null, ''); raise exception 'BC_TEST_NG 14b：初稿なしで done になった';
  exception when invalid_parameter_value then ok := ok + 1; end;
  begin perform public.pipe_finish('bc-test-14-wrong-token-0123456789abcdef', id1, 'failed', null, ''); raise exception 'BC_TEST_NG 14c：違う合言葉で終えられた';
  exception when insufficient_privilege then ok := ok + 1; end;
  -- 15. done で初稿を返す。二度目は断る
  perform public.pipe_finish(tok, id1, 'done', '{"context": {"headline": "試し"}}'::jsonb, '');
  begin perform public.pipe_finish(tok, id1, 'failed', null, 'x'); raise exception 'BC_TEST_NG 15：終わった依頼をまた終えられた';
  exception when no_data_found then ok := ok + 1; end;
  -- 16. queued で返す（ChatGPT の利用枠）：待ちに戻り、試した回数も戻る
  perform public.pipe_finish(tok, id2, 'queued', null, 'ChatGPT の利用枠');

  -- 17. 本人が初稿を読める・待ちに戻ったものが見える・お知らせが届いている
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ed, 'role', 'authenticated')::text, true);
  select count(*) into n from public.connection_requests c
   where c.id = id1 and c.status = 'done' and c.result -> 'context' ->> 'headline' = '試し' and c.finished_at is not null;
  if n <> 1 then raise exception 'BC_TEST_NG 17：初稿が読めない'; end if;
  select count(*) into n from public.connection_requests c
   where c.id = id2 and c.status = 'queued' and c.attempts = 0 and c.started_at is null and c.message = 'ChatGPT の利用枠';
  if n <> 1 then raise exception 'BC_TEST_NG 17b：待ちに戻っていない'; end if;
  select count(*) into n from public.notifications x
   where x.user_id = ed and x.kind = 'system' and x.link = 'editor.html?req=' || id1 and x.title = 'GPT の初稿ができました';
  if n <> 1 then raise exception 'BC_TEST_NG 17c：お知らせが無い'; end if; ok := ok + 1;

  -- 18. 60 分止まった依頼は、次の pipe_claim で待ちに戻ってまた受け取られる。3 回目で failed
  perform set_config('role', 'anon', true);
  perform set_config('request.jwt.claims', '', true);
  j := public.pipe_claim(tok);
  if j is null or (j ->> 'id')::uuid <> id2 then raise exception 'BC_TEST_NG 18：待ちに戻したものが来ない（%）', j; end if;
  perform set_config('role', 'none', true);
  update public.connection_requests set started_at = now() - interval '2 hours' where id = id2;
  perform set_config('role', 'anon', true);
  j := public.pipe_claim(tok);
  if j is null or (j ->> 'id')::uuid <> id2 or (j ->> 'attempts')::int <> 2 then raise exception 'BC_TEST_NG 18b：止まった依頼が戻らない（%）', j; end if;
  perform set_config('role', 'none', true);
  update public.connection_requests set started_at = now() - interval '2 hours', attempts = 3 where id = id2;
  perform set_config('role', 'anon', true);
  j := public.pipe_claim(tok);
  if j is not null then raise exception 'BC_TEST_NG 18c：3 回目のあとも来た（%）', j; end if;
  perform set_config('role', 'none', true);
  select count(*) into n from public.connection_requests c where c.id = id2 and c.status = 'failed' and c.finished_at is not null;
  if n <> 1 then raise exception 'BC_TEST_NG 18d：failed になっていない'; end if; ok := ok + 1;

  -- 19. 24 時間に 10 本まで（いまは 3 本。終わったものを 7 本足して 10 本に）
  insert into public.connection_requests (user_id, editor_id, a_title, status)
  select ed, 'bct14-ed', '足した ' || g, 'done' from generate_series(1, 7) g;
  perform set_config('role', 'authenticated', true);
  perform set_config('request.jwt.claims', json_build_object('sub', ed, 'role', 'authenticated')::text, true);
  begin insert into public.connection_requests (a_title) values ('十一本目'); raise exception 'BC_TEST_NG 19：11 本目が入った';
  exception when program_limit_exceeded then ok := ok + 1; end;
  perform set_config('role', 'none', true);
  perform set_config('request.jwt.claims', '', true);

  -- 20. RLS が有効・policy は三つ・権限の形
  select count(*) into n from pg_class t
   where t.oid = 'public.connection_requests'::regclass and t.relrowsecurity
     and (select count(*) from pg_policies p where p.schemaname = 'public' and p.tablename = 'connection_requests') = 3
     and not has_table_privilege('anon', t.oid, 'select, insert, update, delete')
     and not has_table_privilege('authenticated', t.oid, 'delete')
     and not has_column_privilege('authenticated', t.oid, 'a_title', 'update')
     and not has_column_privilege('authenticated', t.oid, 'result', 'update')
     and has_column_privilege('authenticated', t.oid, 'status', 'update')
     and not has_table_privilege('anon', 'private.pipe_tokens', 'select, insert, update, delete')
     and not has_table_privilege('authenticated', 'private.pipe_tokens', 'select, insert, update, delete')
     and not has_function_privilege('anon', 'private.pipe_auth(text)', 'execute')
     and not has_function_privilege('authenticated', 'private.pipe_auth(text)', 'execute')
     and has_function_privilege('anon', 'public.pipe_claim(text)', 'execute')
     and has_function_privilege('anon', 'public.pipe_finish(text, uuid, text, jsonb, text)', 'execute');
  if n <> 1 then raise exception 'BC_TEST_NG 20：RLS・policy・権限が違う'; end if; ok := ok + 1;

  raise exception 'BC_TEST_OK 14_connection_requests：% 項目すべて通った（この例外で全体を取り消す。何も残らない）', ok;
end $$;
