-- @migration 16_no_review
-- （2026-12-10 に書き、同じ日に dev に流した。確かめ：tools/sql-test.mjs --applied 16 で全項目通過）
--
-- 審査と確認待ちをやめる（CTO 2026-12-10）。書いた人が「公開する」「送る」を押したら、その場でだれにでも見える。
--   1. 編集者：招かれて active なら、だれでもそのまま公開でき、公開中のものも直せる（editors.can_publish は見ない）。
--      列は残す（invite_editor・pipe_sync・v_editor_stats が触れている）が、値に意味はない。
--      引き受けた生成AIの初稿（assigned_editor_id）も、公開中のまま直せる。直す前は context_revisions に残る。
--   2. コメント：approved で入る。待っていたものは、ここで出す。
-- 問題のあるものは、出たあとで止める：
--   ・コメント … 本人が消す。運営者と、そのコンテクストの書き手が hidden にする。読者は「…」から知らせる・表示しない（12・13）
--   ・コンテクスト … 運営者が hidden にする（書き手は自分で公開に戻せない）
--   ・編集者 … editors.status = 'suspended' で、書いたものごと見えなくなり、書けなくなる
--   コメントの「ログイン・表示名・利用停止でない」はそのまま。「1時間に10件まで」は読者だけ（招いた編集者と運営者には掛けない）。

-- ---------- 1. 編集者は、そのまま公開できる ----------
create or replace function private.can_publish()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.editors e
                  where e.user_id = auth.uid() and e.status = 'active');
$$;
comment on column public.editors.can_publish is '使っていない（migration 16 から、active な編集者はだれでもそのまま公開できる）';
update public.contexts set status = 'public' where status = 'submitted' and deleted_at is null;

-- ---------- 2. コメントは、送ったらすぐ出る ----------
create or replace function private.comments_before_insert()
returns trigger language plpgsql set search_path = '' as $$
declare
  v_name   text;
  v_recent int;
begin
  if private.is_backend() then return new; end if;   -- 見本のコメントの引っ越し
  new.user_id := auth.uid();
  select p.display_name into v_name from public.profiles p where p.id = new.user_id and p.status = 'active';
  if v_name is null then
    raise exception 'コメントには表示名が要ります' using errcode = '22023';
  end if;
  new.display_name  := v_name;
  new.status        := 'approved';
  new.reject_reason := '';
  new.moderated_by  := null;
  new.moderated_at  := null;
  new.created_at    := now();
  -- 送りすぎ止めは、だれでも作れる読者のアカウントだけ（審査がないので、荒らしを自動で止めるのはここだけ）
  if private.my_editor_id() is null and not private.is_operator() then
    select count(*) into v_recent from public.comments c
     where c.user_id = new.user_id and c.created_at > now() - interval '1 hour';
    if v_recent >= 10 then
      raise exception '短い時間にたくさん送られています。しばらくしてから送ってください' using errcode = '54000';
    end if;
  end if;
  return new;
end $$;
alter table public.comments alter column status set default 'approved';
drop policy comments_insert on public.comments;
create policy comments_insert on public.comments for insert to authenticated
  with check (user_id = (select auth.uid()) and status = 'approved' and private.context_is_visible(context_id));
update public.comments set status = 'approved' where status = 'pending';
