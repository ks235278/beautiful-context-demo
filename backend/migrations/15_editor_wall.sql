-- @migration 15_editor_wall
-- （2026-12-03 に書き、同じ日に 14 のあとで dev に流した。確かめ：tools/sql-test.mjs --applied 14 15 で全項目通過）
--
-- 編集者の「自分のページ（e/<id>/）」を、本当に人が書いたもので埋めるための三つ。
--   1. 書き手名の固定：編集者が書いたコンテクストの author_name は、いつもその編集者の名前にする
--      （ほかの人の名前・「編集部」を名乗って、別の人のページに載ることがないように）。名前を変えたら、書いたものの名前も揃える。
--   2. 招く：運営者が invite_editor(メール, id, 名前, 公開してよいか) を呼ぶと、編集者の行と招待ができる。
--      そのアドレスのアカウントがもうあれば（確認済み）、その場で結びつく。まだ無ければ、作って確かめた時点で結びつく（schema.sql の link_editor_invite）。
--   3. サイトの見本（seed.js）を DB に写す：pipe_sync(合言葉, 編集者, 作品, コンテクスト)。
--      読者の共感・コメントは contexts の行に付くので、DB に無い区間（10/24 より後に足した区間、gpt-pipe が書いた区間）は、
--      押しても書いても、その端末の中にしか残らなかった。サイトを公開したあとに、公開した側（CTO のパソコン・先生のパソコン）が呼ぶ。
--      合言葉は 14 の private.pipe_tokens（sha256 だけ）。見本の編集者（user_id の無い行）と、見本が作った作品（created_by の無い行）だけを直し、
--      人が書いたもの・人が足した作品には触れない。同じ slug の区間を人がもう使っていたら、その見本は飛ばす（結果に理由）。
--      p_full = true のときは、送られなかった見本（サイトから外した区間）を一時非表示にする（消さない。共感とコメントは残る）。
--      p_dry = true のときは、全部書いてから取り消し、結果だけ返す。

-- ---------- 0. 自分が足した作品を、足したその場で読めるように ----------
-- works_select は can_see_work(id) だけを見ていた。この関数は表を引き直すので、いま入れている行はまだ見えず、
-- 編集者の insert … returning（supabase-js の .insert().select()）が「RLS に反する」で断られていた（2026-12-03 に dev で確かめた）。
-- 足した本人の行は、行そのものの created_by で読めるようにする
drop policy works_select on public.works;
create policy works_select on public.works for select to anon, authenticated
  using (created_by = (select auth.uid()) or private.can_see_work(id));

-- ---------- 1. 書き手名の固定 ----------
-- *_guard と同じく definer にしない（is_backend() は current_user で見るので、definer の中ではいつも true になる）。
-- 自分の編集者の行は RLS（editors_select）で読める
create or replace function private.contexts_author()
returns trigger language plpgsql set search_path = '' as $$
declare
  v_name text;
begin
  -- 運営者・バックエンド（取り込み・pipe_sync・ほかのトリガーの中）は、送った名前のまま
  if pg_trigger_depth() > 1 or private.is_backend() or private.is_operator() then return new; end if;
  select e.name into v_name from public.editors e where e.id = new.editor_id;
  if v_name is not null then new.author_name := left(v_name, 30); end if;
  return new;
end $$;
revoke all on function private.contexts_author() from public, anon;

create trigger contexts_12_author before insert or update of author_name, editor_id on public.contexts
  for each row execute function private.contexts_author();

-- 編集者が名前を変えたら、その人が書いたコンテクストの名前も揃える（見本の編集者は authors で結ぶので触らない）
create or replace function private.editors_rename_contexts()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.user_id is null then return null; end if;
  update public.contexts c set author_name = left(new.name, 30)
   where c.editor_id = new.id and c.legacy_id is null and c.author_name is distinct from left(new.name, 30);
  return null;
end $$;
revoke all on function private.editors_rename_contexts() from public, anon, authenticated;
create trigger editors_25_rename_contexts
  after update of name on public.editors
  for each row when (old.name is distinct from new.name)
  execute function private.editors_rename_contexts();

-- ---------- 2. 招く（運営者だけ） ----------
-- 返り値：'linked'（もうあるアカウントに結びついた）・'invited'（そのアドレスでアカウントを作って確かめたら結びつく）
create or replace function public.invite_editor(p_email text, p_id text, p_name text, p_can_publish boolean default false)
returns text language plpgsql security definer set search_path = '' as $$
declare
  v_mail text := lower(btrim(coalesce(p_email, '')));
  v_user uuid;
begin
  if not private.is_operator() then
    raise exception '編集者を招けるのは運営者だけです' using errcode = '42501';
  end if;
  if v_mail !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'メールアドレスを確かめてください' using errcode = '22023';
  end if;
  if exists (select 1 from public.editors e where e.id = p_id) then
    raise exception 'この id の編集者はもういます（別の id にしてください）' using errcode = '23505';
  end if;
  insert into public.editors (id, name, role_label, can_publish)
  values (p_id, btrim(p_name), 'EDITOR', coalesce(p_can_publish, false));
  insert into public.editor_invites (email, editor_id, invited_by) values (v_mail, p_id, auth.uid())
  on conflict (email) do update set editor_id = excluded.editor_id, invited_by = excluded.invited_by, accepted_at = null, created_at = now();
  select u.id into v_user from auth.users u where lower(u.email) = v_mail and u.email_confirmed_at is not null;
  if v_user is not null then
    -- もう編集者に結びついている人は、二人目の編集者にしない
    if exists (select 1 from public.editors e where e.user_id = v_user) then
      raise exception 'この人は、もう別の編集者に結びついています' using errcode = '23505';
    end if;
    perform private.link_editor_invite(v_user, v_mail);
    return 'linked';
  end if;
  return 'invited';
end $$;
revoke all on function public.invite_editor(text, text, text, boolean) from public, anon;
grant execute on function public.invite_editor(text, text, text, boolean) to authenticated, service_role;

-- ---------- 3. 見本を DB に写す（合言葉） ----------
--   p_editors：[{ id, name, mark, role, photo, note, bio, authors: [...] }]（seed.js の BC_EDITORS）
--   p_works  ：[{ slug, title, type, year, creator, summary, image, credit, creditUrl, order }]（作品は slug で一つ）
--   p_rows   ：[{ id, status, createdAt, updatedAt, reactions, a: slug, b: slug, context: { …seed.js の context… } }]
-- 返り値：{ editors, works_new, works_updated, contexts_new, contexts_updated, contexts_hidden, skipped: [{ id, why }] }
create or replace function public.pipe_sync(p_token text, p_editors jsonb, p_works jsonb, p_rows jsonb,
                                             p_full boolean default false, p_dry boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  out_      jsonb;
  ed        jsonb;
  w         jsonb;
  r         jsonb;
  c         jsonb;
  v_ed      text;
  v_a       uuid;
  v_b       uuid;
  v_id      uuid;
  v_old     public.contexts;
  n_ed      int := 0;
  n_wnew    int := 0;
  n_wupd    int := 0;
  n_cnew    int := 0;
  n_cupd    int := 0;
  n_hide    int := 0;
  v_skip    jsonb := '[]'::jsonb;
  v_seen    text[] := '{}';
  v_status  public.context_status;
  v_review  public.review_state;
  v_score   smallint[];
begin
  if not private.pipe_auth(p_token) then
    raise exception '合言葉が違います' using errcode = '42501';
  end if;
  if jsonb_typeof(p_editors) is distinct from 'array' or jsonb_typeof(p_works) is distinct from 'array' or jsonb_typeof(p_rows) is distinct from 'array' then
    raise exception '編集者・作品・コンテクストは配列で送ってください' using errcode = '22023';
  end if;
  if jsonb_array_length(p_rows) > 5000 or jsonb_array_length(p_works) > 10000 then
    raise exception '一度に送れるのは 5000 区間までです' using errcode = '54000';
  end if;

  begin
    -- 編集者：見本の編集者（user_id の無い行）だけ。人に結びついた編集者は、その人が自分で直す
    for ed in select * from jsonb_array_elements(p_editors) loop
      begin
        insert into public.editors (id, name, mark, role_label, photo, note, bio, authors, can_publish, is_ai_desk)
        values (ed ->> 'id', ed ->> 'name', nullif(ed ->> 'mark', ''), coalesce(nullif(ed ->> 'role', ''), 'EDITOR'),
                nullif(ed ->> 'photo', ''), nullif(ed ->> 'note', ''), nullif(ed ->> 'bio', ''),
                coalesce((select array_agg(x) from jsonb_array_elements_text(ed -> 'authors') x), '{}'), true, (ed ->> 'id') = 'desk')
        on conflict (id) do update set
          name = excluded.name, mark = excluded.mark, role_label = excluded.role_label, photo = excluded.photo,
          note = excluded.note, bio = excluded.bio, authors = excluded.authors
        where public.editors.user_id is null
          and row(public.editors.name, public.editors.mark, public.editors.role_label, public.editors.photo,
                  public.editors.note, public.editors.bio, public.editors.authors)
              is distinct from
              row(excluded.name, excluded.mark, excluded.role_label, excluded.photo, excluded.note, excluded.bio, excluded.authors);
        if found then n_ed := n_ed + 1; end if;
      exception when others then
        v_skip := v_skip || jsonb_build_object('id', 'editor:' || coalesce(ed ->> 'id', '?'), 'why', sqlerrm);
      end;
    end loop;

    -- 作品：見本が作った作品（created_by の無い行）だけを直す。人が足した作品はそのまま使う
    for w in select * from jsonb_array_elements(p_works) loop
      begin
        if exists (select 1 from public.works x where x.slug = w ->> 'slug') then
          update public.works x set
            title = w ->> 'title', type = coalesce(nullif(w ->> 'type', ''), 'その他'), year = coalesce(w ->> 'year', ''),
            creator = coalesce(w ->> 'creator', ''), summary = coalesce(w ->> 'summary', ''), image = coalesce(w ->> 'image', ''),
            credit = coalesce(w ->> 'credit', ''), credit_url = coalesce(w ->> 'creditUrl', ''),
            sort_order = case when w ->> 'order' ~ '^-?[0-9]+(\.[0-9]+)?$' then (w ->> 'order')::numeric else null end
           where x.slug = w ->> 'slug' and x.created_by is null
             and row(x.title, x.type, x.year, x.creator, x.summary, x.image, x.credit, x.credit_url, x.sort_order)
                 is distinct from
                 row(w ->> 'title', coalesce(nullif(w ->> 'type', ''), 'その他'), coalesce(w ->> 'year', ''), coalesce(w ->> 'creator', ''),
                     coalesce(w ->> 'summary', ''), coalesce(w ->> 'image', ''), coalesce(w ->> 'credit', ''), coalesce(w ->> 'creditUrl', ''),
                     case when w ->> 'order' ~ '^-?[0-9]+(\.[0-9]+)?$' then (w ->> 'order')::numeric else null end);
          if found then n_wupd := n_wupd + 1; end if;
        else
          insert into public.works (slug, title, type, year, creator, summary, image, credit, credit_url, sort_order)
          values (w ->> 'slug', w ->> 'title', coalesce(nullif(w ->> 'type', ''), 'その他'), coalesce(w ->> 'year', ''),
                  coalesce(w ->> 'creator', ''), coalesce(w ->> 'summary', ''), coalesce(w ->> 'image', ''),
                  coalesce(w ->> 'credit', ''), coalesce(w ->> 'creditUrl', ''),
                  case when w ->> 'order' ~ '^-?[0-9]+(\.[0-9]+)?$' then (w ->> 'order')::numeric else null end);
          n_wnew := n_wnew + 1;
        end if;
      exception when others then
        v_skip := v_skip || jsonb_build_object('id', 'work:' || coalesce(w ->> 'slug', '?'), 'why', sqlerrm);
      end;
    end loop;

    -- コンテクスト：legacy_id（seed.js の id）で一つ
    for r in select * from jsonb_array_elements(p_rows) loop
      begin
        c := r -> 'context';
        v_seen := v_seen || (r ->> 'id');
        select x.id into v_a from public.works x where x.slug = r ->> 'a';
        select x.id into v_b from public.works x where x.slug = r ->> 'b';
        if v_a is null or v_b is null then
          v_skip := v_skip || jsonb_build_object('id', r ->> 'id', 'why', '作品が DB にありません'); continue;
        end if;
        -- 書き手名から編集者（見本の編集者を先に。見つからなければ編集部）
        select e.id into v_ed from public.editors e
         where coalesce(c ->> 'author', '編集部') = any (e.authors)
         order by (e.user_id is null) desc, e.id limit 1;
        v_ed := coalesce(v_ed, case when exists (select 1 from public.editors where id = 'desk') then 'desk' else 'chief' end);
        v_status := case when r ->> 'status' in ('public', 'private', 'hidden') then (r ->> 'status')::public.context_status else 'public' end;
        v_review := case when c ->> 'review' in ('ai', 'approved') then (c ->> 'review')::public.review_state else null end;
        v_score := case when jsonb_typeof(c -> 'score') = 'array' then (select array_agg(x::smallint) from jsonb_array_elements_text(c -> 'score') x) else null end;
        select * into v_old from public.contexts x where x.legacy_id = r ->> 'id';
        if not found then
          if exists (select 1 from public.contexts x where x.slug = c ->> 'slug') then
            v_skip := v_skip || jsonb_build_object('id', r ->> 'id', 'why', '同じ slug の区間が、もう DB にあります'); continue;
          end if;
          insert into public.contexts (legacy_id, slug, work_a_id, work_b_id, route_name, label, kind, hub, basis, score, headline, relation,
                                       left_station, right_station, body, author_name, editor_id, ai_url, line, status, review, approved_at,
                                       created_at, updated_at)
          values (r ->> 'id', c ->> 'slug', v_a, v_b, c ->> 'routeName', coalesce(nullif(c ->> 'label', ''), 'CONTEXT'), nullif(c ->> 'kind', ''),
                  coalesce(c ->> 'hub', ''), coalesce(c ->> 'basis', ''), v_score, c ->> 'headline', coalesce(c ->> 'relation', ''),
                  coalesce(c ->> 'leftStation', ''), coalesce(c ->> 'rightStation', ''), coalesce(c ->> 'body', ''),
                  left(coalesce(nullif(c ->> 'author', ''), '編集部'), 30), v_ed, coalesce(c ->> 'aiUrl', ''),
                  case when jsonb_typeof(c -> 'line') = 'object' then c -> 'line' else '{}'::jsonb end,
                  v_status, v_review, case when v_review = 'approved' then coalesce((c ->> 'approvedAt')::timestamptz, now()) end,
                  coalesce((r ->> 'createdAt')::timestamptz, now()), coalesce((r ->> 'updatedAt')::timestamptz, now()))
          returning id into v_id;
          if coalesce((r ->> 'reactions')::int, 0) > 0 then perform private.import_set_reactions(v_id, (r ->> 'reactions')::int); end if;
          n_cnew := n_cnew + 1;
        else
          update public.contexts x set
            slug = c ->> 'slug', work_a_id = v_a, work_b_id = v_b, route_name = c ->> 'routeName',
            label = coalesce(nullif(c ->> 'label', ''), 'CONTEXT'), kind = nullif(c ->> 'kind', ''), hub = coalesce(c ->> 'hub', ''),
            basis = coalesce(c ->> 'basis', ''), score = v_score, headline = c ->> 'headline', relation = coalesce(c ->> 'relation', ''),
            left_station = coalesce(c ->> 'leftStation', ''), right_station = coalesce(c ->> 'rightStation', ''), body = coalesce(c ->> 'body', ''),
            author_name = left(coalesce(nullif(c ->> 'author', ''), '編集部'), 30), editor_id = v_ed, ai_url = coalesce(c ->> 'aiUrl', ''),
            line = case when jsonb_typeof(c -> 'line') = 'object' then c -> 'line' else '{}'::jsonb end,
            status = v_status, review = v_review
           where x.id = v_old.id
             and row(x.slug, x.work_a_id, x.work_b_id, x.route_name, x.label, x.kind, x.hub, x.basis, x.score, x.headline, x.relation,
                     x.left_station, x.right_station, x.body, x.author_name, x.editor_id, x.ai_url, x.line, x.status, x.review)
                 is distinct from
                 row(c ->> 'slug', v_a, v_b, c ->> 'routeName', coalesce(nullif(c ->> 'label', ''), 'CONTEXT'), nullif(c ->> 'kind', ''),
                     coalesce(c ->> 'hub', ''), coalesce(c ->> 'basis', ''), v_score, c ->> 'headline', coalesce(c ->> 'relation', ''),
                     coalesce(c ->> 'leftStation', ''), coalesce(c ->> 'rightStation', ''), coalesce(c ->> 'body', ''),
                     left(coalesce(nullif(c ->> 'author', ''), '編集部'), 30), v_ed, coalesce(c ->> 'aiUrl', ''),
                     case when jsonb_typeof(c -> 'line') = 'object' then c -> 'line' else '{}'::jsonb end, v_status, v_review);
          if found then n_cupd := n_cupd + 1; end if;
        end if;
      exception when others then
        v_skip := v_skip || jsonb_build_object('id', coalesce(r ->> 'id', '?'), 'why', sqlerrm);
      end;
    end loop;

    -- サイトから外した見本：一時非表示に（消さない）
    if p_full then
      update public.contexts x set status = 'hidden'
       where x.legacy_id is not null and x.status <> 'hidden' and x.deleted_at is null and not (x.legacy_id = any (v_seen));
      get diagnostics n_hide = row_count;
    end if;

    out_ := jsonb_build_object('editors', n_ed, 'works_new', n_wnew, 'works_updated', n_wupd, 'contexts_new', n_cnew,
                               'contexts_updated', n_cupd, 'contexts_hidden', n_hide, 'skipped', v_skip, 'dry', p_dry);
    if p_dry then raise exception using errcode = 'BCDRY'; end if;
  exception when sqlstate 'BCDRY' then
    -- 試し：ここまでに書いたものは、この begin の中ごと取り消される
    null;
  end;
  return out_;
end $$;
revoke all on function public.pipe_sync(text, jsonb, jsonb, jsonb, boolean, boolean) from public;
grant execute on function public.pipe_sync(text, jsonb, jsonb, jsonb, boolean, boolean) to anon, authenticated, service_role;
