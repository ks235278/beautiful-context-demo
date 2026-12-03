-- @migration 14_connection_requests
-- （2026-12-03 に書き、同じ日に dev に流した。確かめ：tools/sql-test.mjs --applied 14 15 で全項目通過）
--
-- 編集者が「GPT に初稿を頼む」道。書くのは先生のパソコンで動く gpt-pipe（tools/gpt-pipe/。先生の ChatGPT を使う）。
--   ・編集者（と運営者）は editor.html から、作品を二つ（片方だけでもよい）とメモを送る → connection_requests に一行。
--   ・先生のパソコンは Supabase にログインしない。合言葉（token）を一つ持ち、次の二つの関数だけを呼ぶ（anon キーで）：
--       pipe_claim(token)                                  … いちばん古い待ちの依頼を「書いている」にして受け取る
--       pipe_finish(token, id, status, result, message)    … 書けた初稿（JSON）か、書けなかった理由を返す
--     合言葉そのものは DB に置かない。sha256 だけを private.pipe_tokens に置く（API からは見えない）。
--   ・初稿が見えるのは、頼んだ本人と運営者だけ（RLS）。本人は editor.html で開き、手を入れてから自分の名前で公開する。
--     できあがったら、本人のお知らせ（notifications、kind 'system'）にも一行入れる。
-- ・頼めるのは編集者（my_editor_id）か運営者だけ。待ち・書いている途中の依頼は一人 3 本まで、24 時間で 10 本まで。
-- ・本人が変えられるのは「待ち → 取り消し」だけ（列の権限は status だけ。移り方はトリガーで見る）。消せない（記録に残す）。
-- ・パソコンが途中で止まったら：60 分たっても「書いている」のままの依頼は、次の pipe_claim が待ちに戻す（3 回目で failed）。
create table public.connection_requests (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  editor_id   text references public.editors (id) on delete set null,     -- 頼んだときの編集者（運営者だけなら null）
  a_title     text not null check (char_length(btrim(a_title)) between 1 and 120),
  b_title     text not null default '' check (char_length(b_title) <= 120),   -- 空なら、相手は GPT が探す
  note        text not null default '' check (char_length(note) <= 400),
  status      text not null default 'queued'
              check (status in ('queued', 'running', 'done', 'no_connection', 'held', 'failed', 'canceled')),
  result      jsonb check (result is null or octet_length(result::text) <= 200000),   -- 初稿 { a, b, context, sources, … }
  message     text not null default '' check (char_length(message) <= 4000),        -- 書けなかった理由など
  attempts    int not null default 0,
  created_at  timestamptz not null default now(),
  started_at  timestamptz,
  finished_at timestamptz
);
create index connection_requests_user_idx on public.connection_requests (user_id, created_at desc);
create index connection_requests_queue_idx on public.connection_requests (created_at) where status in ('queued', 'running');
comment on table public.connection_requests is
  '編集者が GPT（先生のパソコンの gpt-pipe）に頼んだ初稿。本人と運営者だけが読める。本人ができるのは待ちの取り消しだけ。書くのは pipe_claim / pipe_finish';

-- 入れるとき：頼める人か・本数を見て、本人が決められない列（状態・結果など）を決まった値にする。
-- 変えるとき：本人・運営者は「待ち → 取り消し」だけ。pipe_claim / pipe_finish（definer）は is_backend() で通る。
-- definer にしない（is_backend を正しく見るため。数えるのは本人の行なので RLS の内で足りる）。
create or replace function private.connection_requests_guard()
returns trigger language plpgsql set search_path = '' as $$
declare
  n int;
begin
  if pg_trigger_depth() > 1 or private.is_backend() then return new; end if;
  if tg_op = 'INSERT' then
    if auth.uid() is null or not (private.my_editor_id() is not null or private.is_operator()) then
      raise exception 'GPT に初稿を頼めるのは、編集者と運営者だけです' using errcode = '42501';
    end if;
    new.id := gen_random_uuid();
    new.user_id := auth.uid();
    new.editor_id := private.my_editor_id();
    new.a_title := btrim(new.a_title);
    new.b_title := btrim(coalesce(new.b_title, ''));
    new.note := btrim(coalesce(new.note, ''));
    new.status := 'queued';
    new.result := null;
    new.message := '';
    new.attempts := 0;
    new.created_at := now();
    new.started_at := null;
    new.finished_at := null;
    select count(*) into n from public.connection_requests r
     where r.user_id = new.user_id and r.status in ('queued', 'running');
    if n >= 3 then
      raise exception '待っている依頼が 3 本あります。できあがってから次を頼んでください' using errcode = '54000';
    end if;
    select count(*) into n from public.connection_requests r
     where r.user_id = new.user_id and r.created_at > now() - interval '24 hours';
    if n >= 10 then
      raise exception 'GPT に頼めるのは 24 時間に 10 本までです' using errcode = '54000';
    end if;
    return new;
  end if;
  if old.status = 'queued' and new.status = 'canceled' then
    new.finished_at := now();
    return new;
  end if;
  raise exception '変えられるのは、待っている依頼の取り消しだけです' using errcode = '42501';
end $$;
revoke all on function private.connection_requests_guard() from public;
create trigger connection_requests_guard before insert or update on public.connection_requests
  for each row execute function private.connection_requests_guard();

alter table public.connection_requests enable row level security;
create policy connection_requests_select on public.connection_requests for select to authenticated
  using (user_id = (select auth.uid()) or (select private.is_operator()));
create policy connection_requests_insert on public.connection_requests for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy connection_requests_update on public.connection_requests for update to authenticated
  using (user_id = (select auth.uid()) or (select private.is_operator()))
  with check (user_id = (select auth.uid()) or (select private.is_operator()));

revoke all on public.connection_requests from anon, authenticated;
grant select, insert on public.connection_requests to authenticated;
grant update (status) on public.connection_requests to authenticated;
grant all on public.connection_requests to service_role;

-- 先生のパソコンの合言葉（の sha256）。入れるのは運営が SQL Editor で（setup.ps1 が、その一行を出す）：
--   insert into private.pipe_tokens (token_hash, label) values ('<64 桁>', '先生のパソコン');
-- やめるときは、その行を消す（パソコンは何も読めなくなる）。
create table private.pipe_tokens (
  token_hash   text primary key check (token_hash ~ '^[0-9a-f]{64}$'),
  label        text not null default '' check (char_length(label) <= 80),
  created_at   timestamptz not null default now(),
  last_used_at timestamptz
);
revoke all on private.pipe_tokens from public, anon, authenticated;
comment on table private.pipe_tokens is 'gpt-pipe（先生のパソコン）の合言葉の sha256。合言葉そのものは持たない。行を消せば、その合言葉は使えなくなる';

create or replace function private.pipe_auth(p_token text)
returns boolean language plpgsql set search_path = '' as $$
begin
  if p_token is null or char_length(p_token) < 32 then return false; end if;
  update private.pipe_tokens t set last_used_at = now()
   where t.token_hash = encode(sha256(convert_to(p_token, 'UTF8')), 'hex');
  return found;
end $$;
revoke all on function private.pipe_auth(text) from public, anon, authenticated;

-- 待ちの依頼を一本受け取る（無ければ null）。止まったままの依頼を待ちに戻してから選ぶ。
-- anon キーで呼ばれるので security definer。守りは合言葉（pipe_auth）。search_path は空、名前はすべてスキーマ付き。
create or replace function public.pipe_claim(p_token text)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  r public.connection_requests;
begin
  if not private.pipe_auth(p_token) then
    raise exception '合言葉が違います' using errcode = '42501';
  end if;
  update public.connection_requests c
     set status      = case when c.attempts >= 3 then 'failed' else 'queued' end,
         message     = case when c.attempts >= 3 then '3 回試しても書き終わりませんでした（先生のパソコンが途中で止まったようです）' else c.message end,
         finished_at = case when c.attempts >= 3 then now() else null end,
         started_at  = null
   where c.status = 'running' and c.started_at < now() - interval '60 minutes';
  select * into r from public.connection_requests c
   where c.status = 'queued'
     and exists (select 1 from public.profiles p where p.id = c.user_id and p.status = 'active')
   order by c.created_at
   limit 1
   for update skip locked;
  if not found then return null; end if;
  update public.connection_requests c
     set status = 'running', started_at = now(), attempts = c.attempts + 1
   where c.id = r.id
  returning * into r;
  return jsonb_build_object(
    'id', r.id, 'a', r.a_title, 'b', r.b_title, 'note', r.note, 'attempts', r.attempts,
    'editorId', r.editor_id,
    'editorName', coalesce((select e.name from public.editors e where e.id = r.editor_id), ''));
end $$;
comment on function public.pipe_claim(text) is
  'gpt-pipe：いちばん古い待ちの依頼を「書いている」にして返す（無ければ null）。60 分止まった依頼は待ちに戻す（3 回目で failed）。合言葉が要る';

-- 書き終えた依頼を返す。status：done（result に初稿）・no_connection・held・failed、
-- queued（ChatGPT の利用枠などで今は書けない。待ちに戻し、試した回数も戻す）。
create or replace function public.pipe_finish(p_token text, p_id uuid, p_status text, p_result jsonb default null, p_message text default '')
returns void language plpgsql security definer set search_path = '' as $$
declare
  r public.connection_requests;
begin
  if not private.pipe_auth(p_token) then
    raise exception '合言葉が違います' using errcode = '42501';
  end if;
  if p_status is null or p_status not in ('done', 'no_connection', 'held', 'failed', 'queued') then
    raise exception '終わりの状態が違います：%', p_status using errcode = '22023';
  end if;
  if p_status = 'done' and (p_result is null or jsonb_typeof(p_result) <> 'object') then
    raise exception '初稿（result）がありません' using errcode = '22023';
  end if;
  update public.connection_requests c
     set status      = p_status,
         result      = case when p_status = 'queued' then c.result else p_result end,
         message     = left(coalesce(p_message, ''), 4000),
         started_at  = case when p_status = 'queued' then null else c.started_at end,
         finished_at = case when p_status = 'queued' then null else now() end,
         attempts    = case when p_status = 'queued' then greatest(c.attempts - 1, 0) else c.attempts end
   where c.id = p_id and c.status = 'running'
  returning * into r;
  if not found then
    raise exception 'その依頼は、書いている途中ではありません（取り消されたか、見つかりません）' using errcode = 'P0002';
  end if;
  if p_status <> 'queued' then
    insert into public.notifications (user_id, kind, title, body, link)
    values (r.user_id, 'system',
            case p_status when 'done' then 'GPT の初稿ができました'
                          when 'no_connection' then 'GPT は、つながりを見つけられませんでした'
                          else 'GPT は、初稿を書き上げられませんでした' end,
            left(r.a_title || case when r.b_title <> '' then ' × ' || r.b_title else '' end, 1000),
            'editor.html?req=' || r.id);
  end if;
end $$;
comment on function public.pipe_finish(text, uuid, text, jsonb, text) is
  'gpt-pipe：書いている途中の依頼を終える（done・no_connection・held・failed）か、待ちに戻す（queued）。本人にお知らせを一行。合言葉が要る';

revoke all on function public.pipe_claim(text) from public;
revoke all on function public.pipe_finish(text, uuid, text, jsonb, text) from public;
grant execute on function public.pipe_claim(text) to anon, authenticated, service_role;
grant execute on function public.pipe_finish(text, uuid, text, jsonb, text) to anon, authenticated, service_role;
