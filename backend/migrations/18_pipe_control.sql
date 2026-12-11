-- @migration 18_pipe_control
-- （2026-12-11 に書いた。まだ流していない）
--
-- 先生のパソコンで動く gpt-pipe と、運営が BC の上で直接やりとりする道（CTO 2026-12-11）。
-- これまでは、様子を見るのも設定を変えるのも、先生に頼むか、そのパソコンの Claude に頼むしかなかった。
--   ・パソコンは一分ごとに pipe_report(合言葉, 様子) を呼ぶ → pipe_status に一行（いつも最新だけ）。答えとして、待っている指示を受け取る
--   ・運営者は manage.html の「AI の書き手」から指示を入れる → pipe_commands に一行。終わったら pipe_command_done で結果が返る
--   ・指示は、決まった種類だけ（下の private.pipe_command_error）。好きな命令を動かす道は作らない。パソコンの側でも同じことを確かめる
--   ・読めるのも指示できるのも運営者だけ（RLS）。パソコンは Supabase にログインせず、14 の合言葉で通る
alter table private.pipe_tokens add column id uuid not null default gen_random_uuid() unique;

create table public.pipe_status (
  machine_id  uuid primary key references private.pipe_tokens (id) on delete cascade,
  label       text not null default '',
  state       jsonb not null default '{}'::jsonb check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 40000),
  reported_at timestamptz not null default now()
);
comment on table public.pipe_status is 'gpt-pipe（先生のパソコン）のいまの様子。一台に一行、一分ごとに上書き。運営者だけが読む。書くのは pipe_report だけ';

create table public.pipe_commands (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid default auth.uid() references public.profiles (id) on delete set null,   -- 指示した運営者（SQL から入れたものは null）
  kind        text not null,
  args        jsonb not null default '{}'::jsonb,
  status      text not null default 'queued' check (status in ('queued', 'running', 'done', 'failed', 'canceled')),
  message     text not null default '' check (char_length(message) <= 2000),
  created_at  timestamptz not null default now(),
  taken_at    timestamptz,
  finished_at timestamptz
);
create index pipe_commands_created_idx on public.pipe_commands (created_at desc);
create index pipe_commands_open_idx on public.pipe_commands (created_at) where status in ('queued', 'running');
create index pipe_commands_user_idx on public.pipe_commands (user_id);
comment on table public.pipe_commands is 'gpt-pipe への指示。入れるのは運営者（種類は決まったものだけ）、運営者ができるのは取り消しまで。終わりを書くのは pipe_command_done';

-- 指示の形が正しければ null、だめならわけ。種類を増やすときは、ここと tools/gpt-pipe/lib/control.mjs の両方に足す
--   write  { a, b?, note?, editor? }                           この組をすぐ書いて BC に出す（b が空なら相手は GPT が探す）
--   now    { editor? }                                         次の当番（か、その人）に、すぐ一本書かせる
--   pause {} / resume {}                                       自動で書くのを止める・また始める
--   limit  { maxPerDay?, everyMinutes?, fromHour?, toHour?, claudePerDay? }    一日の本数・間隔・時間帯・そのうち Claude に書かせる本数
--   editor { id, active }                                      AI 編集者を休ませる・また書かせる
--   update {} / restart {}                                     新しい版をすぐ見る・動かし直す
create or replace function private.pipe_command_error(p_kind text, p_args jsonb)
returns text language plpgsql immutable set search_path = '' as $$
declare
  k text; allowed text[];
begin
  if p_args is null or jsonb_typeof(p_args) <> 'object' or octet_length(p_args::text) > 4000 then return '指示の中身が正しくありません'; end if;
  allowed := case p_kind
    when 'write' then array['a', 'b', 'note', 'editor'] when 'now' then array['editor']
    when 'limit' then array['maxPerDay', 'everyMinutes', 'fromHour', 'toHour', 'claudePerDay'] when 'editor' then array['id', 'active']
    when 'pause' then array[]::text[] when 'resume' then array[]::text[] when 'update' then array[]::text[] when 'restart' then array[]::text[]
  end;
  if allowed is null then return 'その種類の指示はありません'; end if;
  for k in select jsonb_object_keys(p_args) loop
    if not k = any (allowed) then return '指示に知らない項目があります：' || left(k, 40); end if;
  end loop;
  if p_kind = 'write' then
    for k in select unnest(array['a', 'b', 'note']) loop
      if p_args ? k and jsonb_typeof(p_args -> k) <> 'string' then return '作品の名前とメモは文字で書いてください'; end if;
    end loop;
    if char_length(btrim(coalesce(p_args ->> 'a', ''))) not between 1 and 120 then return '一つ目の名前を 1〜120 字で書いてください'; end if;
    if char_length(coalesce(p_args ->> 'b', '')) > 120 then return '二つ目の名前は 120 字までです'; end if;
    if char_length(coalesce(p_args ->> 'note', '')) > 400 then return 'メモは 400 字までです'; end if;
  end if;
  if p_kind in ('write', 'now') and p_args ? 'editor' and coalesce(p_args ->> 'editor', '') !~ '^(ai-[a-z0-9-]{1,36})?$' then return 'AI 編集者の ID が正しくありません'; end if;
  if p_kind = 'editor' and (coalesce(p_args ->> 'id', '') !~ '^ai-[a-z0-9-]{1,36}$' or coalesce(jsonb_typeof(p_args -> 'active'), '') <> 'boolean') then
    return 'AI 編集者の ID と、書くか休むかを入れてください';
  end if;
  if p_kind = 'limit' then
    if p_args = '{}'::jsonb then return '変えるものがありません'; end if;
    for k in select jsonb_object_keys(p_args) loop
      if jsonb_typeof(p_args -> k) <> 'number' or (p_args ->> k) !~ '^[0-9]{1,4}$' then return '数は整数で入れてください'; end if;
    end loop;
    if (p_args ->> 'maxPerDay')::int not between 0 and 60 then return '一日の本数は 0〜60 です'; end if;
    if (p_args ->> 'claudePerDay')::int not between 0 and 60 then return 'Claude の本数は 0〜60 です'; end if;
    if (p_args ->> 'everyMinutes')::int not between 15 and 1440 then return '間隔は 15〜1440 分です'; end if;
    if (p_args ->> 'fromHour')::int not between 0 and 23 or (p_args ->> 'toHour')::int not between 1 and 24
       or (p_args ->> 'fromHour')::int >= (p_args ->> 'toHour')::int then return '時間帯が正しくありません'; end if;
  end if;
  return null;
end $$;
revoke all on function private.pipe_command_error(text, jsonb) from public, anon;
grant execute on function private.pipe_command_error(text, jsonb) to authenticated, service_role;   -- 下のトリガーが、入れた人の権限で呼ぶ

-- definer にしない（is_backend を正しく見るため）
create or replace function private.pipe_commands_guard()
returns trigger language plpgsql set search_path = '' as $$
declare
  e text; n int;
begin
  if tg_op = 'INSERT' then
    e := private.pipe_command_error(new.kind, new.args);
    if e is not null then raise exception '%', e using errcode = '22023'; end if;
    if private.is_backend() then return new; end if;
    if not private.is_operator() then raise exception '指示できるのは運営者だけです' using errcode = '42501'; end if;
    new.id := gen_random_uuid();
    new.user_id := auth.uid();
    new.status := 'queued';
    new.message := '';
    new.created_at := now();
    new.taken_at := null;
    new.finished_at := null;
    select count(*) into n from public.pipe_commands c where c.status in ('queued', 'running');
    if n >= 20 then raise exception '待っている指示が 20 あります。減ってから入れてください' using errcode = '54000'; end if;
    return new;
  end if;
  if private.is_backend() then return new; end if;
  if old.status in ('queued', 'running') and new.status = 'canceled' then
    new.finished_at := now();
    return new;
  end if;
  raise exception '変えられるのは、終わっていない指示の取り消しだけです' using errcode = '42501';
end $$;
revoke all on function private.pipe_commands_guard() from public, anon;
create trigger pipe_commands_guard before insert or update on public.pipe_commands
  for each row execute function private.pipe_commands_guard();

alter table public.pipe_status enable row level security;
alter table public.pipe_commands enable row level security;
create policy pipe_status_select on public.pipe_status for select to authenticated using ((select private.is_operator()));
create policy pipe_commands_select on public.pipe_commands for select to authenticated using ((select private.is_operator()));
create policy pipe_commands_insert on public.pipe_commands for insert to authenticated with check ((select private.is_operator()));
create policy pipe_commands_update on public.pipe_commands for update to authenticated
  using ((select private.is_operator())) with check ((select private.is_operator()));
revoke all on public.pipe_status from anon, authenticated;
revoke all on public.pipe_commands from anon, authenticated;
grant select on public.pipe_status to authenticated;
grant select on public.pipe_commands to authenticated;
grant insert (kind, args) on public.pipe_commands to authenticated;
grant update (status) on public.pipe_commands to authenticated;
grant all on public.pipe_status to service_role;
grant all on public.pipe_commands to service_role;

-- パソコンが一分ごとに呼ぶ。様子を書き、待っている指示を「受け取った」にして返す。
-- p_open は、パソコンが手元で持っている（まだ終えていない）指示。そのうち、こちらで取り消されたものを canceled で知らせる。
-- 一日たっても受け取られなかった「書いて」は、出さない（パソコンが長く止まっていたあとに、古い指示がまとめて動かないように）
create or replace function public.pipe_report(p_token text, p_state jsonb, p_open uuid[] default '{}')
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  m uuid; l text; cmds jsonb; gone jsonb;
begin
  if not private.pipe_auth(p_token) then raise exception '合言葉が違います' using errcode = '42501'; end if;
  select t.id, t.label into m, l from private.pipe_tokens t where t.token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex');
  insert into public.pipe_status (machine_id, label, state, reported_at) values (m, l, coalesce(p_state, '{}'::jsonb), now())
    on conflict (machine_id) do update set label = excluded.label, state = excluded.state, reported_at = excluded.reported_at;
  update public.pipe_commands c set status = 'canceled', finished_at = now(), message = '一日たっても受け取られなかったので、取りやめました'
   where c.status = 'queued' and c.kind in ('write', 'now') and c.created_at < now() - interval '24 hours';
  with next as (
    select c.id from public.pipe_commands c where c.status = 'queued' order by c.created_at limit 10 for update skip locked
  ), took as (
    update public.pipe_commands c set status = 'running', taken_at = now() from next where c.id = next.id
    returning c.id, c.kind, c.args, c.created_at
  )
  select coalesce(jsonb_agg(jsonb_build_object('id', t.id, 'kind', t.kind, 'args', t.args) order by t.created_at), '[]'::jsonb) into cmds from took t;
  select coalesce(jsonb_agg(u.id), '[]'::jsonb) into gone from unnest((coalesce(p_open, '{}'))[1:50]) as u(id)
   where not exists (select 1 from public.pipe_commands c where c.id = u.id and c.status = 'running');
  return jsonb_build_object('commands', cmds, 'canceled', gone);
end $$;
comment on function public.pipe_report(text, jsonb, uuid[]) is 'gpt-pipe：いまの様子を書き、待っている指示を受け取る。合言葉が要る';

create or replace function public.pipe_command_done(p_token text, p_id uuid, p_ok boolean, p_message text default '')
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not private.pipe_auth(p_token) then raise exception '合言葉が違います' using errcode = '42501'; end if;
  update public.pipe_commands c
     set status = case when p_ok then 'done' else 'failed' end, message = left(coalesce(p_message, ''), 2000), finished_at = now()
   where c.id = p_id and c.status = 'running';   -- 取り消されたものは、そのまま
end $$;
comment on function public.pipe_command_done(text, uuid, boolean, text) is 'gpt-pipe：受け取った指示を終える（できた・できなかった）。合言葉が要る';

revoke all on function public.pipe_report(text, jsonb, uuid[]) from public;
revoke all on function public.pipe_command_done(text, uuid, boolean, text) from public;
grant execute on function public.pipe_report(text, jsonb, uuid[]) to anon, authenticated, service_role;
grant execute on function public.pipe_command_done(text, uuid, boolean, text) to anon, authenticated, service_role;
