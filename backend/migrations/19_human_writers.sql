-- @migration 19_human_writers
-- （2026-12-11 に書いた。まだ流していない）
--
-- 人の編集者（先生・CTO を含む）が、自分で AI に初稿を頼み、自分の名前で公開するための直し。表は増やさない。
--   1. 書き手の名前：運営者が、自分の編集者として書いたものも、その編集者の名前にする。
--      15 では運営者を丸ごと素通しにしていたので、運営者で編集者でもある人（先生・CTO）が公開すると、名前が既定の「編集部」になり、
--      しかも「編集部」は編集長のページに並ぶ名前なので、別の人のページに載ってしまっていた。
--      運営者がほかの人の分を直すとき・見本（legacy_id のある行）は、いままでどおり送った名前のまま。
--   2. お知らせの言葉：先生のパソコンは、ChatGPT の利用枠が尽きると Claude に書かせる（tools/gpt-pipe/lib/writers.mjs）。
--      書いたのが GPT とは限らないので、「GPT の初稿」を「AI の初稿」に。

-- ---------- 1. 書き手の名前 ----------
-- 15 と同じく definer にしない（is_backend() は current_user で見る）
create or replace function private.contexts_author()
returns trigger language plpgsql set search_path = '' as $$
declare
  v_name text;
begin
  -- バックエンド（取り込み・pipe_sync・ほかのトリガーの中）は、送った名前のまま
  if pg_trigger_depth() > 1 or private.is_backend() then return new; end if;
  -- 運営者も同じ。ただし、自分の編集者として書いたものは、その編集者の名前にする
  if private.is_operator() and (new.legacy_id is not null or new.editor_id is distinct from private.my_editor_id()) then return new; end if;
  select e.name into v_name from public.editors e where e.id = new.editor_id;
  if v_name is not null then new.author_name := left(v_name, 30); end if;
  return new;
end $$;
revoke all on function private.contexts_author() from public, anon;

-- ---------- 2. お知らせの言葉 ----------
-- 14 と同じもの。変えたのは notifications の title の三つだけ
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
            case p_status when 'done' then 'AI の初稿ができました'
                          when 'no_connection' then 'AI は、つながりを見つけられませんでした'
                          else 'AI は、初稿を書き上げられませんでした' end,
            left(r.a_title || case when r.b_title <> '' then ' × ' || r.b_title else '' end, 1000),
            'editor.html?req=' || r.id);
  end if;
end $$;
