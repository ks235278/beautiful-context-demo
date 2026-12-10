-- @migration 17_editor_notes
-- （2026-12-10 に書き、同じ日に dev に流した。確かめ：tools/sql-test.mjs --applied 17 で全項目通過）
--
-- 編集者の「自分のページ（e/<id>/）」に、その人が短い文（ひとこと）を置けるようにする（CTO 2026-12-10）。
-- note の記事のアドレスを貼れば、画面でリンクになる（前田先生 2026-10-20「これに note をつなげて My page に」）。
--   ・書くのは、招かれて active な編集者が、自分のページにだけ。審査はなく、その場で見える。数の上限もない。
--   ・送るのは本文だけ。だれの・いつの・隠すかは、ここで決める（名乗れない）。
--   ・消すのは本人。運営者は隠す（hidden）か消す。編集者を止めたら（suspended）、ひとことごと見えなくなる。
--   ・写真・名前・紹介文・note は、01〜05 の editors（editors_update・editors_guard）と Storage の editors バケットのまま使う。
create table public.editor_notes (
  id         uuid primary key default gen_random_uuid(),
  editor_id  text not null references public.editors (id) on delete cascade,
  user_id    uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  body       text not null check (char_length(btrim(body)) between 1 and 600),
  hidden     boolean not null default false,          -- 運営者が隠した（本人には見える）
  created_at timestamptz not null default now()
);
create index editor_notes_editor_idx on public.editor_notes (editor_id, created_at desc);
create index editor_notes_user_idx   on public.editor_notes (user_id);   -- 退会の cascade を速く
comment on table public.editor_notes is '編集者が自分のページ（e/<id>/）に書くひとこと。書けるのは active な編集者が自分のページにだけ。本人が消し、運営者が隠す';

-- *_guard と同じく definer にしない（is_backend() は current_user で見る）
create or replace function private.editor_notes_before_insert()
returns trigger language plpgsql set search_path = '' as $$
begin
  if private.is_backend() then return new; end if;
  new.user_id    := auth.uid();
  new.editor_id  := private.my_editor_id();
  new.hidden     := false;
  new.created_at := now();
  if new.editor_id is null or not private.can_publish() then
    raise exception 'ひとことを書けるのは編集者だけです' using errcode = '42501';
  end if;
  return new;
end $$;
revoke all on function private.editor_notes_before_insert() from public, anon;
create trigger editor_notes_10_before_insert before insert on public.editor_notes
  for each row execute function private.editor_notes_before_insert();

alter table public.editor_notes enable row level security;
-- editors の行は、読む人の RLS で見える（だれにでも見えるのは active な編集者だけ）
create policy editor_notes_select on public.editor_notes for select to anon, authenticated
  using ((not hidden and exists (select 1 from public.editors e where e.id = editor_id and e.status = 'active'))
         or editor_id = (select private.my_editor_id()) or (select private.is_operator()));
create policy editor_notes_insert on public.editor_notes for insert to authenticated
  with check (user_id = (select auth.uid()) and editor_id = (select private.my_editor_id()) and not hidden);
create policy editor_notes_update on public.editor_notes for update to authenticated
  using ((select private.is_operator())) with check ((select private.is_operator()));
create policy editor_notes_delete on public.editor_notes for delete to authenticated
  using (editor_id = (select private.my_editor_id()) or (select private.is_operator()));

revoke all on public.editor_notes from anon, authenticated;
grant select on public.editor_notes to anon, authenticated;
grant insert (body), delete on public.editor_notes to authenticated;
grant update (hidden) on public.editor_notes to authenticated;   -- 運営者だけ（policy）。本文は、だれも書き換えない
grant all on public.editor_notes to service_role;
