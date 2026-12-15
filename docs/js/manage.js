/* 運営者メニュー。

   代理店がクライアントに納めるとき、最初に問われるのは見た目より
   「何を、誰が、どこまで変えられるか」。ここに運営の手を集める。

     コンテクスト … 公開 / 非公開 / 一時非表示、編集、削除
     広告枠       … 画像・文言・リンク・表示の有無（コンテクストページの読み終わり）
     書き手       … 書き手ごとにまとめて止める
     AI の書き手 … 先生のパソコンで動く gpt-pipe の様子を見て、指示する
     カスタマイズ … サービス名・キャッチ・地の明暗・アクセント色
     データ       … 書き出し / 読み込み / 見本に戻す
     機能一覧     … 構成図の番号ごとに、デモで動くものと本番で要るもの */
(() => {
  const S = window.BCStore, R = window.BCRender;
  const esc = R.esc;
  const $ = (id) => document.getElementById(id);
  const main = $('main'), tabs = $('tabs');
  /* この端末で運営者メニューを開いた印（運営者の端末を見分けるため。アクセス解析から外すときなどに使う） */
  try { localStorage.setItem('bc-operator', '1'); } catch (e) {}
  /* Supabase の窓口。運営者（profiles.role = 'operator'）でログインしていれば、読者のコメントと通報をここで扱う */
  const B = window.BCBackend && window.BCBackend.enabled() ? window.BCBackend : null;
  let remote = null;            // Supabase のコメント（運営者のときだけ）
  let remoteState = B ? 'loading' : 'off';   // 'loading' | 'ok' | 'no'（運営者でない） | 'error' | 'off'
  let reports = null;           // Supabase の、まだ片づいていない通報・削除の依頼（運営者のときだけ）
  let people = null;            // 編集者の一覧（招待中のアドレスつき。運営者のときだけ）

  function toast(msg){
    const t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast.t);
    toast.t = setTimeout(() => t.classList.remove('show'), 1900);
  }

  const STATUS = { public: '公開', private: '非公開', hidden: '一時非表示' };
  const day = (iso) => { try { return new Date(iso).toLocaleDateString('ja-JP'); } catch (e) { return ''; } };
  const thumb = (w) => {
    const s = R.safeImg(w.image);
    return s ? `<img src="${esc(s)}" alt="" loading="lazy">`
      : `<span>${esc((w.title || '?').replace(/[『』]/g, '').charAt(0))}</span>`;
  };

  /* ---------- 見出し（左の列） ---------- */
  const TABS = [
    { id: 'contexts', label: 'コンテクスト', count: () => S.all().length },
    { id: 'comments', label: 'コメント', count: () => (remote ? remote : S.allComments()).length },
    /* 通報（App Store 1.2：知らせを受けて、すぐに対応する）。Supabase のときだけ */
    ...(B ? [{ id: 'reports', label: '通報', count: () => (reports ? reports.filter((r) => r.status === 'open').length : 0) }] : []),
    /* 編集者を招く（migration 15） */
    ...(B ? [{ id: 'editors', label: '編集者', count: () => (people ? people.length : 0) }] : []),
    /* 先生のパソコンの gpt-pipe（migration 18） */
    ...(B ? [{ id: 'pipe', label: 'AI の書き手' }] : []),
    { id: 'ads', label: '広告枠', count: () => S.ads().length },
    { id: 'authors', label: '書き手', count: () => S.authors().length },
    null,
    { id: 'custom', label: 'カスタマイズ' },
    { id: 'data', label: 'データ' },
    { id: 'features', label: '機能一覧' }
  ];
  const tabId = () => {
    const h = location.hash.slice(1);
    return TABS.some((t) => t && t.id === h) ? h : 'contexts';
  };
  function drawTabs(){
    const cur = tabId();
    tabs.innerHTML = TABS.map((t) => t ? `
      <a href="#${t.id}" class="${t.id === cur ? 'on' : ''}"${t.id === cur ? ' aria-current="page"' : ''}>
        <b>${esc(t.label)}</b>${t.count ? `<span>${t.count()}</span>` : ''}</a>` : '<i class="sep"></i>').join('');
    const on = tabs.querySelector('.on');
    if (on && tabs.scrollWidth > tabs.clientWidth) on.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }

  const head = (eyebrow, title, note, tools) => `
    <div class="head"><div><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${note ? `<p class="note">${note}</p>` : ''}</div>${tools || ''}</div>`;

  /* ---------- コンテクスト ---------- */
  let filter = 'all', query = '';
  /* 何千本になっても重くしないよう、並べるのは先頭から。下のボタンで足す（絞り込みを変えたら、また先頭から） */
  const STEP = 200;
  let shown = STEP;
  const isDraft = (e) => e.context.review === 'ai';
  /* 四軸 [意外性, 共感度, コンテンツ性, 世界観近似性] */
  const scoreOf = (c) => Array.isArray(c.score) && c.score.length === 4 ? c.score.map((v) => +v || 0) : null;
  const total = (c) => { const s = scoreOf(c); return s ? s.reduce((x, y) => x + y, 0) : 0; };
  function contexts(){
    const all = S.all();
    const n = (st) => all.filter((e) => e.status === st).length;
    const drafts = all.filter(isDraft).length;
    const q = query.trim().toLowerCase();
    const list = all.filter((e) => (filter === 'all' || (filter === 'ai' ? isDraft(e) : e.status === filter)) &&
      (!q || [e.a.title, e.b.title, e.context.routeName, e.context.headline, e.context.author, e.context.hub, e.context.kind].join(' ').toLowerCase().includes(q)));
    const rows = list.slice(0, shown).map((e) => {
      const c = e.context, sc = scoreOf(c);
      return `
      <div class="item${e.status !== 'public' ? ' dim' : ''}" data-id="${esc(e.id)}"${e.remote ? ' data-remote' : ''}>
        <div class="thumbs">${thumb(e.a)}${thumb(e.b)}</div>
        <div class="info">
          <b>${esc(e.a.title)} ＋ ${esc(e.b.title)}${isDraft(e) ? ' <span class="tag part">AI初稿</span>' : c.review === 'approved' ? ' <span class="tag ok">承認済み</span>' : ''}${e.remote ? ' <span class="tag prod" title="編集者が Supabase に公開したもの。状態は DB で変わる">編集者</span>' : ''}</b>
          <span class="sub">【${esc(c.routeName)}】${esc(c.headline.replace(/\n/g, ''))}</span>
          <span class="meta">${c.kind ? `<span>型 ${esc(c.kind)}</span>` : ''}${c.hub ? `<span>ハブ ${esc(c.hub)}</span>` : ''}${sc
            ? `<span title="意外性・共感度・コンテンツ性・世界観近似性">意外${sc[0]} 共感${sc[1]} 内容${sc[2]} 世界観${sc[3]}（計${total(c)}）</span>` : ''}</span>
          <span class="meta"><span>${esc(c.author)}</span><span>更新 ${esc(day(e.updatedAt))}</span></span>
          ${e.status === 'private' && e.note ? `<span class="meta"><span>メモ：${esc(e.note)}</span></span>` : ''}
        </div>
        <div class="ops">
          ${isDraft(e) ? '<button type="button" data-approve title="生成AIの初稿を、編集者として確かめて通す">承認</button>' : ''}
          <select class="status ${e.status}" data-status aria-label="公開の状態">
            ${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === e.status ? ' selected' : ''}>${v}</option>`).join('')}
          </select>
          <a href="index.html#/c/${encodeURIComponent(e.context.slug)}">表示</a>
          ${e.remote ? '' : `<a href="editor.html?slug=${encodeURIComponent(e.context.slug)}">編集</a>`}
          <a href="editor.html?from=${encodeURIComponent(e.a.slug)}" title="同じ作品に、新しいつながりを足す">つなぐ</a>
          ${e.remote ? '' : '<button type="button" class="warn" data-remove>削除</button>'}
        </div>
        ${e.status === 'hidden' && !e.remote ? `<div class="noteline"><input data-note maxlength="120" value="${esc(e.note)}" placeholder="一時非表示の理由（運営メモ・読者には見えません）"></div>` : ''}
      </div>`;
    }).join('');
    return `<section class="panel">${head('2. コンテクスト情報編集', 'コンテクスト',
      '公開は読者が UniverseIt! から辿れる状態。非公開は書き手の下書き、一時非表示は運営の判断で止めている状態です。どちらもデータは残り、いつでも戻せます。「AI初稿」は生成AIが書いた区間で、編集者が確かめて「承認」すると、ページの表示が「確認済み」に変わります。',
      `<a class="btn primary" href="editor.html?new=1">＋ 新しいコンテクスト</a>`)}
      <div class="body">
        <div class="stats">
          <div class="stat"><small>公開</small><b>${n('public')}</b></div>
          <div class="stat"><small>非公開</small><b>${n('private')}</b></div>
          <div class="stat"><small>一時非表示</small><b>${n('hidden')}</b></div>
          <div class="stat"><small>AI初稿（確認前）</small><b>${drafts}</b></div>
        </div>
        <div class="row-tools">
          ${[['all', 'すべて', all.length], ['public', '公開', n('public')], ['private', '非公開', n('private')], ['hidden', '一時非表示', n('hidden')], ['ai', 'AI初稿', drafts]]
            .map(([k, v, c]) => `<button type="button" class="chip${filter === k ? ' on' : ''}" data-filter="${k}">${v}<b>${c}</b></button>`).join('')}
          <input class="search" type="search" data-query value="${esc(query)}" placeholder="作品名・路線名・書き手で探す" aria-label="絞り込み">
        </div>
        <div class="list">${rows || '<p class="empty">該当するコンテクストはありません。</p>'}</div>
        ${list.length > shown ? `<p class="more-ctx"><button type="button" class="btn" data-more-ctx>さらに ${Math.min(STEP, list.length - shown)} 件を表示（残り ${list.length - shown} 件）</button></p>` : ''}
      </div></section>`;
  }

  /* ---------- コメント ----------
     読者のコメントは、送られたらすぐ、だれにでも見える（CTO 2026-12-10）。ここには新しい順に並べ、問題のあるものを止める。
     運営者でログインしていれば Supabase のもの、そうでなければ、この端末で書かれたもの。「表示しない」にしてもデータは残る */
  function commentsPanel(){
    const list = remote ? remote.map((c) => {
      const x = c.context || {}, e = S.byId(x.legacy_id) || S.byId(x.id) || S.byContextSlug(x.slug);
      return { c, slug: x.slug, title: e ? `${e.a.title} ＋ ${e.b.title}` : (x.route_name || x.slug || ''), at: `data-cm-remote="${esc(c.id)}"` };
    }) : S.allComments().map(({ entry: e, comment: c }) => (
      { c, slug: e.context.slug, title: `${e.a.title} ＋ ${e.b.title}`, at: `data-cm="${esc(c.id)}" data-cm-ctx="${esc(e.id)}"` }));
    const rows = list.map(({ c, slug, title, at }) => `
      <div class="item${c.hidden ? ' dim' : ''}" ${at}>
        <div class="thumbs"><span style="border-radius:50%;width:44px;height:44px">${esc((c.name || '?').charAt(0))}</span></div>
        <div class="info">
          <b>${esc(c.name)}</b>
          <span class="sub" style="white-space:pre-wrap">${esc(c.text)}</span>
          <span class="meta"><span>${esc(title)}</span><span>${esc(day(c.at))}</span>${c.hidden ? '<span>表示していない</span>' : ''}</span>
        </div>
        <div class="ops">
          ${slug ? `<a href="index.html#/c/${encodeURIComponent(slug)}">ページ</a>` : ''}
          ${c.hidden ? '<button type="button" data-cm-ok title="読者に表示する">表示に戻す</button>'
            : '<button type="button" class="warn" data-cm-hide title="表示しない（データは残る）">表示しない</button>'}
        </div>
      </div>`).join('');
    const where = {
      loading: 'Supabase を確かめています…',
      no: '読者のコメント（Supabase）は、運営者のアカウントでログインすると、ここに並びます。サイトの右上の Login からログインしてから、このページを開き直してください。いまは、この端末で書かれたコメントだけを出しています。',
      error: 'Supabase につながりません。いまは、この端末で書かれたコメントだけを出しています。'
    }[remoteState];
    return `<section class="panel">${head('2.4 コメント', 'コメント',
      '読者のコメントは、送られるとすぐに、だれにでも見えます。問題のあるものは「表示しない」で止められます（データは残り、いつでも戻せます）。読者からの知らせは「通報」に届きます。' +
      (where ? '<br>' + esc(where) : ''))}
      <div class="body"><div class="list">${rows || '<p class="empty">コメントはまだありません。</p>'}</div></div></section>`;
  }
  async function loadRemote(){
    try {
      await B.ready();
      if (!B.isOperator()){ remote = null; remoteState = 'no'; }
      else { remote = await B.recentComments(); remoteState = 'ok'; }
    } catch (e) { remote = null; remoteState = 'error'; }
    /* ほかの見出しで書きかけのものは消さない（数だけ直す） */
    if (tabId() === 'comments' || tabId() === 'pipe') draw(); else drawTabs();
  }

  /* ---------- 通報（読者がコメントの「…」から送ったもの・削除の依頼） ----------
     ふつうの依頼が先、後回し（同じ所からたくさん・新しいアカウント）は後ろ。どちらも古い順（v_report_queue）。
     コメントへの通報は、そのコメントをここで「表示しない」にできる（データは残る）。対象のアドレスは送った人が書けるので、リンクにしない */
  const REASON = { copyright: '著作権', portrait: '肖像', privacy: '個人の情報', defamation: '悪口・攻撃', inaccurate: '事実の誤り', spam: '宣伝・スパム', other: 'そのほか' };
  const TARGET = { context: 'コンテクスト', work: '作品', comment: 'コメント', editor: '編集者', image: '画像', other: 'そのほか' };
  function reportsPanel(){
    const where = {
      loading: 'Supabase を確かめています…',
      no: '通報は、運営者のアカウントでログインすると、ここで見られます。サイトの右上の Login からログインしてから、このページを開き直してください。',
      error: 'Supabase につながりません。'
    }[remoteState];
    const rows = (reports || []).map((r) => {
      const cm = r.comment, nt = r.note, ctx = (cm && cm.context) || {};
      const target = r.target_type === 'comment'
        ? (cm ? `${cm.name}「${cm.text.length > 80 ? cm.text.slice(0, 79) + '…' : cm.text}」${cm.status === 'hidden' ? '（いまは表示していない）' : ''}` : '（もう無いコメント）')
        : nt ? `ひとこと「${nt.text.length > 80 ? nt.text.slice(0, 79) + '…' : nt.text}」${nt.hidden ? '（いまは表示していない）' : ''}`
        : (r.target_url || r.target_id || '');
      return `
      <div class="item" data-rp="${esc(r.id)}"${cm ? ` data-rp-cm="${esc(cm.id)}"` : ''}>
        <div class="thumbs"><span style="border-radius:50%;width:44px;height:44px">${r.kind === 'removal' ? '削' : '報'}</span></div>
        <div class="info">
          <b>${esc(TARGET[r.target_type] || r.target_type)}・${esc(REASON[r.reason] || r.reason)}${r.throttled ? ' <span class="tag part">後回し</span>' : ''}${r.is_rights_holder ? ' <span class="tag ok">権利者・本人</span>' : ''}</b>
          <span class="sub" style="white-space:pre-wrap">${esc(r.detail)}</span>
          <span class="meta"><span>対象：${esc(target)}</span></span>
          <span class="meta"><span>${esc(day(r.created_at))}</span><span>${r.status === 'in_progress' ? '確かめ中' : '未対応'}</span>${r.reporter_email ? `<span>${esc(r.reporter_name)} ${esc(r.reporter_email)}</span>` : ''}</span>
        </div>
        <div class="ops">
          ${cm && cm.status !== 'hidden' ? '<button type="button" class="warn" data-rp-hide title="このコメントを読者に表示しない（データは残る）">コメントを表示しない</button>' : ''}
          ${nt && !nt.hidden ? `<button type="button" class="warn" data-rp-note="${esc(nt.id)}" title="このひとことを読者に表示しない（データは残る）">ひとことを表示しない</button>` : ''}
          ${nt ? `<a href="index.html#/e/${encodeURIComponent(nt.editorId)}">ページ</a>` : ''}
          ${ctx.slug ? `<a href="index.html#/c/${encodeURIComponent(ctx.slug)}">ページ</a>` : ''}
          ${r.status === 'open' ? '<button type="button" data-rp-status="in_progress">確かめ中にする</button>' : ''}
          <button type="button" data-rp-status="resolved" title="対応を終えた">対応した</button>
          <button type="button" data-rp-status="rejected" title="問題なしとして閉じる">対応しない</button>
        </div>
      </div>`;
    }).join('');
    return `<section class="panel">${head('2.5 コメント投稿（通報）', '通報',
      '読者がコメントの「…」から「運営に知らせる」で送ったものと、削除の依頼です。まず確かめ、必要ならコメントを表示しないにしてから「対応した」を押します。後回しの印は、同じ所から続けて届いたものや、できたばかりのアカウントからのものです。' +
      (where ? '<br>' + esc(where) : ''))}
      <div class="body"><div class="list">${rows || (reports ? '<p class="empty">片づいていない通報はありません。</p>' : '')}</div></div></section>`;
  }
  async function loadReports(){
    try {
      await B.ready();
      reports = B.isOperator() ? await B.reportQueue() : null;
    } catch (e) { reports = null; }
    if (tabId() === 'reports') draw(); else drawTabs();
  }

  const needOp = (what) => ({
    loading: 'Supabase を確かめています…',
    no: what + 'は、運営者のアカウントでログインすると、ここで見られます。サイトの右上の Login からログインしてから、このページを開き直してください。',
    error: 'Supabase につながりません。'
  }[remoteState]);
  /* ---------- 編集者（招く） ----------
     招いたアドレスの人がアカウントを作る（すでに作っていれば、その場で）と、その人が編集者になり、e/<id>/ が自分のページになる */
  function editorsPanel(){
    const where = needOp('編集者の一覧');
    const rows = (people || []).map((p) => {
      const mails = p.invites.map((i) => i.email + (i.accepted_at ? '' : '（まだ登録していない）')).join('、');
      const kind = p.linked ? '<span class="tag ok">ログインできる</span>' : p.invites.length ? '<span class="tag part">招待中</span>' : '<span class="tag prod">見本の書き手</span>';
      return `
      <div class="item${p.status === 'suspended' ? ' dim' : ''}" data-ed="${esc(p.id)}">
        <div class="thumbs"><span style="border-radius:50%;width:44px;height:44px">${esc(p.mark || (p.name || '?').charAt(0))}</span></div>
        <div class="info">
          <b>${esc(p.name)} ${kind}${p.ai ? ' <span class="tag prod">AI編集部</span>' : ''}</b>
          <span class="sub">e/${esc(p.id)}/${mails ? '　' + esc(mails) : ''}</span>
          ${p.status === 'suspended' ? '<span class="meta"><span>停止中</span></span>' : ''}
        </div>
        <div class="ops">
          <a href="index.html#/e/${encodeURIComponent(p.id)}">ページ</a>
        </div>
      </div>`;
    }).join('');
    return `<section class="panel">${head('2.7 編集者アカウント', '編集者',
      'メールアドレスで編集者を招きます。その人がアカウントを作ると（作ってあれば、すぐに）編集者になり、editor.html の「公開する」が Supabase に届き、その場で自分のページ（e/ID/）に並びます。' +
      (where ? '<br>' + esc(where) : ''))}
      <div class="body">
        ${people ? `<form class="invite" data-invite>
          <div class="grid2">
            <div class="field"><label>メールアドレス</label><input name="email" type="email" required maxlength="200" autocomplete="off"></div>
            <div class="field"><label>表示名</label><input name="name" required maxlength="40" placeholder="例：前田邦宏"></div>
            <div class="field"><label>ページの ID（英小文字・数字・-）</label><input name="id" required pattern="[a-z0-9][a-z0-9-]{1,39}" maxlength="40" placeholder="例：maeda"><small>e/ID/ になります。あとから変えられません</small></div>
          </div>
          <button type="submit" class="btn primary">招く</button>
        </form>` : ''}
        <div class="list" style="margin-top:18px">${rows}</div>
      </div></section>`;
  }
  async function loadPeople(){
    try {
      await B.ready();
      people = B.isOperator() ? await B.editorList() : null;
    } catch (e) { people = null; }
    if (tabId() === 'editors') draw(); else drawTabs();
  }

  /* ---------- AI の書き手（先生のパソコンの gpt-pipe） ----------
     パソコンは一分ごとに様子を知らせ、指示を受け取る（backend/migrations/18）。ここは読むのと、決まった指示を入れるだけ。
     開いているあいだ十秒ごとに読み直す。書きかけの欄を消さないよう、読み直すのは data-pl の中だけ */
  let pipe = null, pipeCmds = [], pipeState = 'loading';      // 'loading' | 'ok' | 'no'（運営者でない） | 'error'
  const hm = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
  const when = (iso) => { const d = new Date(iso); return isNaN(d) ? '' : (d.toDateString() === new Date().toDateString() ? '' : `${d.getMonth() + 1}/${d.getDate()} `) + hm(iso); };
  const ago = (iso) => { const m = Math.floor((Date.now() - new Date(iso)) / 60000); return isNaN(m) ? '' : m < 1 ? 'たったいま' : m < 60 ? `${m}分前` : m < 1440 ? `${Math.floor(m / 60)}時間前` : `${Math.floor(m / 1440)}日前`; };
  const SILENT = 15 * 60000;   // 静的ページの書き出し中は数分だまるので、それより長く
  const silent = () => !!pipe && Date.now() - new Date(pipe.at) > SILENT;
  /* いまの様子を一言で。[色, 見出し, わけ] */
  function pipeNow(){
    if (!pipe) return ['off', 'まだ知らせがありません', '先生のパソコンで新しい版のプログラムが動き出すと、ここに様子が出ます。'];
    const s = pipe.state, r = s.rules || {}, h = new Date().getHours(), next = s.nextAt && new Date(s.nextAt) > new Date() ? `次の一本は ${hm(s.nextAt)} ごろ` : 'まもなく次の一本';
    if (silent()) return ['bad', '知らせが途絶えています', `最後の知らせは ${when(pipe.at)}（${ago(pipe.at)}）。パソコンの電源が切れているか、Windows にログインしていないか、プログラムが止まっています。`];
    if (s.doing) return ['ok', `${s.doing.editor} が書いている`, `${s.doing.pair || '組を選んでいる'}（${hm(s.doing.since)} から${s.doing.by ? `、${s.doing.by}` : ''}）`];
    if (s.rest) return [/ログインしていません/.test(s.rest.why) ? 'bad' : 'wait', '休んでいる', `${s.rest.why}。${hm(s.rest.until)} ごろにまた試す`];
    if (s.paused) return ['wait', '止めてある', '「また始める」を押すまで、自動では書きません。'];
    if ((s.today || {}).published >= r.maxPerDay) return ['ok', '今日の分は書き終えた', `一日 ${r.maxPerDay} 本まで`];
    if (h < r.fromHour || h >= r.toHour) return ['ok', '時間外', `${r.fromHour} 時から書き始める`];
    return ['ok', '待っている', next];
  }
  const KIND = {
    write: (a) => `${a.a || ''}${a.b ? ` × ${a.b}` : ''} を書く`, now: (a) => `${nameOfAi(a.editor) || '次の当番'}に一本書かせる`,
    pause: () => '自動で書くのを止める', resume: () => 'また始める', update: () => '新しい版を見に行かせる', restart: () => '動かし直す',
    limit: (a) => [a.maxPerDay != null && `一日 ${a.maxPerDay} 本`, a.everyMinutes != null && `${a.everyMinutes} 分ごと`, a.fromHour != null && `${a.fromHour}〜${a.toHour} 時`, a.claudePerDay != null && `Claude は ${a.claudePerDay} 本まで`].filter(Boolean).join('・') + ' にする',
    editor: (a) => `${nameOfAi(a.id)}を${a.active ? 'また書かせる' : '休ませる'}`
  };
  /* まだパソコンに届いていない指示（新しい順）。押したばかりのスイッチが、次の読み直しで元に戻って見えないように重ねる */
  const sent = (f) => pipeCmds.find((c) => (c.status === 'queued' || c.status === 'running') && f(c));
  const teamOf = () => (pipe && Array.isArray(pipe.state.team) ? pipe.state.team : []).map((e) => {
    const c = sent((x) => x.kind === 'editor' && x.args.id === e.id);
    return c ? Object.assign({}, e, { active: c.args.active }) : e;
  });
  const pausedSoon = () => { const c = sent((x) => x.kind === 'pause' || x.kind === 'resume'); return c ? c.kind === 'pause' : !!(pipe && pipe.state.paused); };
  const nameOfAi = (id) => (teamOf().find((e) => e.id === id) || {}).name || id || '';
  const CMD = { queued: ['part', '待っている'], running: ['part', '受け取った'], done: ['ok', 'できた'], failed: ['bad', 'できなかった'], canceled: ['prod', '取り消した'] };
  const JOB = { published: ['ok', '出した'], committed: ['prod', '手元だけ'], drafted: ['ok', '初稿を返した'], 'no-connection': ['prod', '結べなかった'], held: ['part', '出さずに保留'], failed: ['bad', '止まった'] };
  const tag = ([c, t]) => `<span class="tag ${c}">${t}</span>`;
  const bcUrl = (u) => (/^https:\/\/beautifulcontext\.com\/[\w\/-]*$/.test(u || '') ? u : '');
  const linked = (text) => esc(text).replace(/https:\/\/beautifulcontext\.com\/[\w\/-]*/g, (u) => `<a href="${u}">ページ</a>`).replace(/\n/g, '　');
  const num = (v) => Number(v) || 0;   // パソコンから来た数は、数にしてから出す
  /* だれが書くか：ChatGPT と、その代わりの Claude。[色, 一言] と、わけ */
  const WRITER = (w, s) => w.missing ? ['prod', '入っていない'] : !w.ok ? ['bad', 'ログインが要る'] : w.rest ? ['part', '休み']
    : w.id === 'claude' && num(w.today) >= num(w.perDay) ? ['part', '今日の分は終わり'] : s.now === w.id ? ['ok', 'いまの書き手'] : ['prod', '控え'];
  const writerWhy = (w) => [w.model, w.rest ? `${w.rest.why}（${hm(w.rest.until)} ごろにまた試す）` : !w.ok ? w.text : '', w.id === 'claude' && w.ok ? `当番で書いたのは今日 ${num(w.today)} 本（${num(w.perDay)} 本まで）` : ''].filter(Boolean).join('・');
  const pipeParts = {
    top(){
      const [c, t, why] = pipeNow(), s = pipe ? pipe.state : {}, d = s.today || {}, r = s.rules || {}, miss = num(d.noConnection) + num(d.held) + num(d.failed);
      const team = teamOf(), on = team.filter((e) => e.active).length, wait = s.next ? Math.max(0, Math.ceil(num(s.next.everyDays) - num(s.next.days))) : 0;
      const notes = [
        num(s.limits24h) ? `この 24 時間に、ChatGPT の利用枠に ${num(s.limits24h)} 回達しました。` : '',
        s.update ? `新しい版を入れられませんでした（${when(s.update.at)}）：${s.update.why}` : ''
      ].filter(Boolean);
      return `<div class="pl-now ${c}"><i></i><div><b>${esc(t)}</b><span>${esc(why)}</span></div>
          ${pipe ? (pausedSoon() ? '<button type="button" class="btn primary" data-pipe="resume">また始める</button>' : '<button type="button" class="btn" data-pipe="pause">止める</button>') : ''}</div>
        ${notes.map((n) => `<p class="pl-note">${esc(n)}</p>`).join('')}
        ${pipe ? `<div class="stats">
          <div class="stat"><small>今日 出した</small><b>${num(d.published)}</b><small>${r.maxPerDay != null ? `一日 ${num(r.maxPerDay)} 本まで` : ''}</small></div>
          <div class="stat"><small>今日 書けなかった</small><b>${miss}</b><small>結べない・保留・失敗</small></div>
          <div class="stat"><small>書いている人</small><b>${on}</b><small>${team.length > on ? `${team.length - on} 人は休み` : '全員'}</small></div>
          ${s.next ? `<div class="stat"><small>次に加わる人</small><b>${esc(s.next.name)}</b><small>${s.next.everyDays > 0 ? (wait ? `早くて ${wait} 日後` : 'まもなく') : '自動では増やさない'}</small></div>` : ''}
        </div>
        ${Array.isArray(s.writers) ? `<ul class="pl-list pl-writers">${s.writers.map((w) => `<li><div><b>${esc(w.name)}</b><span>${esc(writerWhy(w))}</span></div>${tag(WRITER(w, s))}</li>`).join('')}</ul>` : ''}
        <div class="row-tools">
          <button type="button" class="btn primary" data-pipe="now">いますぐ一本書かせる</button>
          <button type="button" class="btn" data-pipe="update">新しい版を見に行かせる</button>
          <button type="button" class="btn" data-pipe="restart">動かし直す</button>
        </div>` : ''}`;
    },
    cmds(){
      if (!pipeCmds.length) return '';
      return `<h3 class="pl-h">指示</h3><ul class="pl-list">${pipeCmds.map((c) => `<li>
        <div><b>${esc((KIND[c.kind] || (() => c.kind))(c.args || {}))}</b><span>${linked(c.message || (c.status === 'queued' ? '一分ほどで受け取ります' : ''))}</span></div>
        <small>${esc(when(c.created_at))}</small>${tag(CMD[c.status] || ['prod', esc(c.status)])}
        ${c.status === 'queued' || (c.status === 'running' && (c.kind === 'write' || c.kind === 'now')) ? `<button type="button" class="btn warn" data-pipe-cancel="${esc(c.id)}">取り消す</button>` : ''}</li>`).join('')}</ul>`;
    },
    recent(){
      const list = pipe && Array.isArray(pipe.state.recent) ? pipe.state.recent : [];
      return list.length ? `<h3 class="pl-h">最近の仕事</h3><ul class="pl-list">${list.map((j) => `<li>
        <div><b>${esc([j.a, j.b].filter(Boolean).join(' × ') || '（組を選べなかった）')}</b><span>${esc(j.editor)}${j.by ? `（${esc(j.by)}）` : ''}${j.status !== 'published' && j.why ? `　${esc(j.why)}` : ''}</span></div>
        <small>${esc(when(j.at))}</small>${tag(JOB[j.status] || ['prod', esc(j.status)])}${bcUrl(j.url) ? `<a class="btn" href="${bcUrl(j.url)}">ページ</a>` : ''}</li>`).join('')}</ul>` : '';
    },
    team(){
      const t = teamOf();
      return t.length ? `<h3 class="pl-h">AI 編集者</h3><p class="pl-sub">外すと、その人は書くのを休みます。書いたものは消えません。</p><div class="pl-team">${t.map((e) => `
        <label class="toggle"><input type="checkbox" data-pipe-editor="${esc(e.id)}"${e.active ? ' checked' : ''}><span><b>${esc(e.name)}</b>${esc(e.how)}・${+e.count || 0}本</span></label>`).join('')}</div>` : '';
    },
    log(){
      const s = pipe ? pipe.state : {}, lines = Array.isArray(s.log) ? s.log : [];
      return lines.length ? `<details class="pl-log"><summary>プログラムの記録（最後の ${lines.length} 行）</summary><pre>${esc(lines.join('\n'))}</pre></details>
        <p class="pl-sub">${esc(pipe.label)}　版 ${esc(s.version)}（${esc(when(s.versionAt))}）　${esc(when(s.startedAt))} から動いている　最後の知らせ ${esc(ago(pipe.at))}</p>` : '';
    }
  };
  const pl = (k) => `<div data-pl="${k}">${pipeParts[k]()}</div>`;
  function pipePanel(){
    const where = needOp('パソコンの様子') || (pipeState === 'loading' ? 'パソコンの様子を読んでいます…' : pipeState === 'error' ? 'パソコンの様子を読めませんでした。' : '');
    const r = (pipe && pipe.state.rules) || {};
    const opts = teamOf().map((e) => `<option value="${esc(e.id)}">${esc(e.name)}（${esc(e.how)}）</option>`).join('');
    const hours = (from, to, cur) => Array.from({ length: to - from + 1 }, (_, i) => from + i).map((n) => `<option value="${n}"${n === cur ? ' selected' : ''}>${n}時</option>`).join('');
    return `<section class="panel">${head('AI 編集者のパソコン', 'AI の書き手',
      '先生のパソコンで動いているプログラムの様子です。一分ごとに知らせが届き、ここからの指示も一分ほどで届きます。' + (where ? '<br>' + esc(where) : ''))}
      <div class="body">${pipeState !== 'ok' ? '' : pl('top') + (pipe ? `
        <form data-pipe-write class="pl-form"><h3 class="pl-h">この組を書かせる</h3>
          <div class="grid2">
            <div class="field"><label for="plA">一つ目</label><input id="plA" name="a" required maxlength="120" placeholder="例：細野晴臣"></div>
            <div class="field"><label for="plB">二つ目（空なら AI が探す）</label><input id="plB" name="b" maxlength="120" placeholder="例：銀河鉄道の夜"></div>
            <div class="field"><label for="plN">メモ（なくてもよい）</label><input id="plN" name="note" maxlength="400"></div>
            <div class="field"><label for="plE">書く人</label><select id="plE" name="editor"><option value="">次の当番</option>${opts}</select></div>
          </div>
          <button type="submit" class="btn primary">書かせる</button>　<small>機械の確かめに通ると、そのまま BC に出ます。</small>
        </form>` + pl('cmds') + pl('recent') + pl('team') + `
        <form data-pipe-limit class="pl-form"><h3 class="pl-h">本数と時間</h3>
          <div class="pl-rules">
            <div class="field"><label for="plM">一日の本数</label><input id="plM" name="maxPerDay" type="number" min="0" max="60" required value="${esc(r.maxPerDay)}"></div>
            <div class="field"><label for="plG">間隔（分）</label><input id="plG" name="everyMinutes" type="number" min="15" max="1440" required value="${esc(r.everyMinutes)}"></div>
            <div class="field"><label for="plF">はじめ</label><select id="plF" name="fromHour">${hours(0, 23, r.fromHour)}</select></div>
            <div class="field"><label for="plT">おわり</label><select id="plT" name="toHour">${hours(1, 24, r.toHour)}</select></div>
            <div class="field"><label for="plC">うち Claude（本）</label><input id="plC" name="claudePerDay" type="number" min="0" max="60" required value="${esc(r.claudePerDay)}"></div>
          </div>
          <button type="submit" class="btn">変える</button>
        </form>` + pl('log') : '')}</div></section>`;
  }
  async function loadPipe(){
    const first = pipeState !== 'ok', had = !!pipe, size = teamOf().length;
    try {
      await B.ready();
      if (!B.isOperator()){ pipe = null; pipeCmds = []; pipeState = 'no'; }
      else { [pipe, pipeCmds] = await Promise.all([B.pipe.status(), B.pipe.commands()]); pipeState = 'ok'; }
    } catch (e) { if (first) pipeState = 'error'; else return; }       // 一度読めていれば、今のままにして次を待つ
    if (tabId() !== 'pipe') return;
    if (first || had !== !!pipe || (!size && teamOf().length)){ draw(); return; }
    main.querySelectorAll('[data-pl]').forEach((box) => {
      const open = box.querySelector('details[open]'), html = pipeParts[box.dataset.pl]();
      if (box.contains(document.activeElement) && document.activeElement.matches('input')) return;
      if (box._html === html) return;
      const top = open ? open.querySelector('pre').scrollTop : 0;
      box._html = html; box.innerHTML = html;
      const d = box.querySelector('details');
      if (open && d){ d.open = true; d.querySelector('pre').scrollTop = top; }
    });
  }
  const order = (kind, args, btn) => {
    if (btn) btn.disabled = true;
    return B.pipe.send(kind, args).then(() => { toast('指示を送りました。一分ほどで届きます'); return loadPipe().then(() => true); })
      .catch((err) => { toast(B.message(err)); return false; })
      .then((ok) => { if (btn) btn.disabled = false; return ok; });
  };

  /* ---------- 広告枠 ---------- */
  function ads(){
    const st = S.settings();
    const every = parseInt(st.adEvery, 10) || 0;
    const rows = S.ads().map((a) => `
      <div class="ad-edit" data-ad="${esc(a.id)}">
        <label class="pic" style="${R.safeImg(a.image) ? `background-image:url('${esc(R.safeImg(a.image))}')` : ''}" title="画像を差し替える">
          ${R.safeImg(a.image) ? '' : '画像を選ぶ'}<input type="file" accept="image/png,image/jpeg,image/webp" data-ad-image hidden></label>
        <div>
          <div class="grid2">
            <div class="field"><label>見出し</label><input data-ad-field="title" value="${esc(a.title)}" maxlength="60"></div>
            <div class="field"><label>小見出し</label><input data-ad-field="sub" value="${esc(a.sub)}" maxlength="80"></div>
          </div>
          <div class="field"><label>リンク先</label><input data-ad-field="url" value="${esc(a.url)}" placeholder="https://… （空き枠の案内は #/ad）"></div>
          <div class="ops" style="justify-content:flex-start">
            <label class="toggle"><input type="checkbox" data-ad-active${a.active ? ' checked' : ''}> この枠を使う</label>
            <button type="button" class="warn" data-ad-remove style="margin-left:auto">この枠を削除</button>
          </div>
        </div>
      </div>`).join('');
    return `<section class="panel">${head('2.3 管理者ページ（広告枠編集機能）', '広告枠',
      'コンテクストページの読み終わりに、映画・音楽・書籍・イベントなど、その区間の世界観と重なる広告を一枠だけ置きます（記事単位の出稿枠）。クレジットカードでの購入と、表示割合・タグ指定による価格設定は本番で実装します。',
      `<button type="button" class="btn primary" data-ad-add>＋ 枠を追加</button>`)}
      <div class="body">
        <label class="toggle" style="margin-bottom:16px"><input type="checkbox" data-ad-every${every > 0 ? ' checked' : ''}>
          コンテクストページの読み終わりに広告枠を表示する</label>
        ${rows || '<p class="empty">広告枠はありません。</p>'}
      </div></section>`;
  }

  /* ---------- 書き手 ---------- */
  function authors(){
    const rows = S.authors().map((a) => `
      <div class="item${a.status !== 'public' ? ' dim' : ''}" data-author="${esc(a.name)}">
        <div class="thumbs"><span style="border-radius:50%;width:44px;height:44px">${esc(a.name.charAt(0))}</span></div>
        <div class="info"><b>${esc(a.name)}</b><span class="sub">コンテクスト ${a.count}件</span></div>
        <div class="ops">
          <select class="status ${a.status}" data-author-status aria-label="書き手の状態">
            <option value="public"${a.status === 'public' ? ' selected' : ''}>公開</option>
            <option value="hidden"${a.status === 'hidden' ? ' selected' : ''}>一時非表示</option>
          </select>
        </div>
      </div>`).join('');
    return `<section class="panel">${head('2.1 ユーザー一覧（表示・非表示・一時非表示）', '書き手',
      '書き手を一時非表示にすると、その人のコンテクストがまとめて読者の画面から外れます。本番ではログインと結びつけ、ユーザー単位で管理します。')}
      <div class="body"><div class="list">${rows || '<p class="empty">書き手はいません。</p>'}</div></div></section>`;
  }

  /* ---------- カスタマイズ ---------- */
  const ACCENTS = ['#ee8232', '#1f3a68', '#b23a2e', '#2f7d4f', '#7a4bb3', '#c9a227', '#111111'];
  function custom(){
    const st = S.settings();
    return `<section class="panel">${head('ホワイトラベル', 'カスタマイズ',
      'クライアントごとに、サービスの名前・ひとこと・地の明暗・アクセント色を変えられます。保存すると右のプレビューと、この端末の画面にすぐ反映されます。')}
      <div class="body custom">
        <form data-custom>
          <div class="grid2">
            <div class="field"><label for="cBrand">サービス名</label><input id="cBrand" name="brand" maxlength="40" value="${esc(st.brand)}" required>
              <small>表紙の題名とブラウザのタイトルになります</small></div>
            <div class="field"><label for="cTag">ひとこと</label><input id="cTag" name="tagline" maxlength="60" value="${esc(st.tagline)}">
              <small>UniverseIt! の見出しの下に出ます</small></div>
          </div>
          <div class="field"><label>地の明暗</label>
            <div class="themes">
              ${[['charcoal', 'チャコール（標準）'], ['white', 'ホワイト']].map(([k, v]) => `
                <label class="theme-opt${st.theme === k ? ' on' : ''}"><input type="radio" name="theme" value="${k}"${st.theme === k ? ' checked' : ''}>
                  <i class="${k}"></i><b>${v}</b></label>`).join('')}
            </div>
          </div>
          <div class="field"><label>アクセント色</label>
            <div class="swatches">
              ${ACCENTS.map((c) => `<button type="button" class="sw${c === st.accent ? ' on' : ''}" data-sw="${c}" style="background:${c}" aria-label="${c}"></button>`).join('')}
              <input type="color" name="accent" value="${esc(st.accent)}" aria-label="色を選ぶ" style="width:44px;height:36px;padding:2px;border:1px solid var(--rule-field);border-radius:6px">
            </div>
            <small>「つながりを創る（ReMixIt!）」のボタンの色です</small>
          </div>
          <div class="ops" style="justify-content:flex-start;margin-top:8px">
            <button type="submit" class="btn primary">保存して反映</button>
            <button type="button" class="btn" data-custom-reset>標準に戻す</button>
          </div>
        </form>
        <div class="preview">
          <div class="phone"><iframe id="pv" src="index.html" title="プレビュー" loading="lazy"></iframe></div>
          <div class="ops" style="justify-content:center">
            <button type="button" class="btn" data-pv="0">表紙</button>
            <button type="button" class="btn" data-pv="net">UniverseIt!</button>
            <button type="button" class="btn" data-pv="stream">作品ページ</button>
          </div>
          <small>この端末のブラウザに保存された内容で表示しています</small>
        </div>
      </div></section>`;
  }

  /* ---------- データ ---------- */
  function data(){
    const kb = Math.round(S.usage() / 1024);
    return `<section class="panel">${head('持ち運び', 'データ',
      'このデモにはサーバーがありません。作ったものはこの端末のブラウザにだけ保存されます。パソコンで準備した内容を携帯で見せたいときは、書き出したファイルを携帯で読み込んでください。')}
      <div class="body">
        <div class="stats">
          <div class="stat"><small>コンテクスト</small><b>${S.all().length}</b></div>
          <div class="stat"><small>使用量</small><b>${kb}<span style="font-size:12px"> KB</span></b></div>
          <div class="stat"><small>目安の上限</small><b>5<span style="font-size:12px"> MB</span></b></div>
        </div>
        <div class="ops" style="justify-content:flex-start">
          <button type="button" class="btn primary" data-export>書き出す（.json）</button>
          <label class="btn" style="cursor:pointer">読み込む<input type="file" accept="application/json,.json" data-import hidden></label>
          <button type="button" class="btn" data-csv>つながり一覧（.csv・Excel 用）</button>
        </div>
        <div class="danger">
          <h3>見本に戻す</h3>
          <p class="note" style="margin:0 0 10px;color:var(--muted);font-size:12px">この端末で作ったコンテクスト・コメント・設定をすべて消し、最初の見本に戻します。元には戻せません。</p>
          <button type="button" class="btn warn" data-reset>見本に戻す</button>
        </div>
      </div></section>`;
  }

  /* ---------- 機能一覧 ----------
     前田先生の構成図（flowchart2）の番号どおりに並べる。 */
  const OK = '<span class="tag ok">デモで動作</span>';
  const PART = '<span class="tag part">一部</span>';
  const PROD = '<span class="tag prod">本番で実装</span>';
  const FEATURES = [
    ['グループ', '読者の画面（flow0921-2）'],
    ['—', '起動画面（BEAUTIFUL CONTEXT）→ UniverseIt!', OK, '数秒で、または触れると UniverseIt! へ（構成図の「一定時間もしくはクリックで次へ」）'],
    ['—', '背景：墨と和紙の絵（A / 白・B / 炭）', OK, 'Beautiful Context のために制作した絵。≡ のメニューで二つの地を切り替えられる'],
    ['—', 'UniverseIt!：「# 言葉」に触れると、つながる作品が一緒に光る', OK, '先生の一覧の順に並ぶ。光った中から選び直し、つながりを辿る で路線へ'],
    ['—', 'つながりの路線（フィード）', OK, '選んだ作品から枝分かれの順に辿る。何も選ばなければ毎回ちがう作品から始まる。全駅を一度ずつ通る'],
    ['—', '作品ページ A ⇄ コンテクストページ A―B ⇄ 作品ページ B', OK, '下の路線図・「コンテクストを見る」・左右の払い・← → キーで移る。同じ作品の絵はページをまたいで運ばれる'],
    ['—', 'UNIverseIt! で UniverseIt! へ戻る', OK, 'どのページからでも一度で戻る'],
    ['—', 'ReMixIt! でエディターへ', OK, 'いま立っている作品を A に入れた状態で開く'],
    ['—', '美しいつながりを象徴する手書き風のライン（基本要素.pdf）', PART, '公開ページは flow0921-2／demo-1 のとおり ↔ でつなぐ。線はエディターの見本に残す'],
    ['—', '同じ A／B をルーツに共有するコンテクストへのリンク', OK, 'コンテクストページの末尾に文字だけで表示'],
    ['—', 'ランディングページとしての広告スペース', OK, 'コンテクストページの読み終わりに一枠。購入は本番'],
    ['9.1', '検索結果', OK, '作品名・路線名・本文から'],
    ['9.2', 'Our Mission', OK, ''],
    ['9.3', '利用規約・プライバシーポリシー', PART, 'デモの取り扱いのみ掲示。正式な文面は公開時に'],
    ['9.4', '404 ページ', OK, ''],
    ['9.5', 'エラーページ', PART, '画面が描けないときも地色だけで止まらない作り。専用ページは本番'],
    ['グループ', '編集者の操作'],
    ['1.0', 'コンテクスト作成（A・B・関係・生成AIの URL）', OK, 'エディター。プレビューは公開ページと同じ形'],
    ['2.4', 'コンテクスト編集', OK, '公開後も何度でも編集できる'],
    ['2.6', '既存の A／B に B コンテンツを追加', OK, 'ReMixIt! と作品ページから'],
    ['—', '125タイトルのつながり（事実・ハブ・似ている・作者と作品）', OK, '先生の一覧 124 タイトルすべてを 129 区間でつないだ。124 区間は生成AIの初稿（11 区間は先生の note の読みが骨組み）'],
    ['—', 'フィードの区間の見出しからコンテクストへ', OK, '見出しに下線と「››」。触れるとコンテクストページ'],
    ['—', 'コンテクストページの絵から作品ページへ', OK, 'A・B それぞれの絵に触れると、その作品のページ'],
    ['—', 'すべての言葉（起動直後の画面）へ戻る', OK, '光らせた状態のヒントの「すべての言葉に戻る」、または UniverseIt! の見出し'],
    ['—', '「つながりを創る」を作品ページ以外で半透明に', OK, '前田先生のご指示（9/30）'],
    ['—', 'ロゴ（BEAUTIFUL ◉ CONTEXT）', OK, 'flow1002。表紙と、コンテンツ詳細・コンテクスト詳細の上。詳細のロゴに触れると TOP（UniverseIt! のすべての言葉）へ'],
    ['—', 'アイコン：黒地に丸いマークだけ', OK, '前田先生のご指示（10/2）'],
    ['—', 'UniverseIt! ⇄ ReMixIt! の左右スライド', OK, 'flow1002。左が ReMixIt!（白）、右が UniverseIt!（墨）。背景と見出しが指に付いて入れ替わり、ボタンは片方が半透明に'],
    ['—', 'ReMixIt!：二つの言葉を選んでつながりを創る', OK, '選んだ A と B を入れた状態でエディターを開き、コンテクスト A–B から書き始める'],
    ['—', 'エディターの順路 A → B → A–B', OK, 'flow1002 の矢印どおり。各カードの下の「次へ進む」で順に'],
    ['—', '開くときの流れ', OK, 'アイコン（黒地にマーク）→ 起動画面（黒地に同じマーク、表紙と同じ位置）→ マークはそのまま、墨の山と文字がまわりに灯る。手元の控え（App Shell）から描き、ネットを待たない'],
    ['—', 'つながりを辿るの行き先のルール', OK, 'コンテクスト詳細 ＞ 他の区間 ＞ ランダム（前田先生のご指示）。作品ページはその作品のまだ読んでいないコンテクストへ、コンテクストページは B から延びる他の区間へ。近くを読み終えたときだけ、見えている作品とつながっていない作品から次の路線へ'],
    ['—', 'AGM：生成AIが初稿を書き、編集者が確かめて通す', OK, '運営者メニューの「承認」。ページには「確認前／確認済み」と出る'],
    ['—', '四軸評価（意外性・共感度・コンテンツ性・世界観近似性）', PART, '区間ごとに採点を表示。採点そのものの自動化は本番'],
    ['—', 'ReMixIt!：生成AIが接続の候補を示し、四軸で採点して下書きを作る', PROD, '事業計画書の中核。いまは初稿をまとめて作って載せている'],
    ['2.5', 'コメント投稿（リアクション）', PART, 'つながりの下のコメント欄。送るとすぐに、だれにでも見える。問題のあるものは運営者メニュー「コメント」で止める。ログインした読者のコメントは Supabase に入る。コメントの「…」から運営に知らせる・その人を表示しない（運営者メニュー「通報」）'],
    ['2.7–2.8', '友達招待・招待状況確認', PROD, 'メール送信とアカウントが必要'],
    ['グループ', 'アカウント'],
    ['1.1–1.4', 'サインアップ・ログイン・パスワード再設定', PART, '中身を見せてから、フォロー・コメントのときに名前を作る流れはデモで動作。本番は Google ログイン（Firebase Authentication）'],
    ['1.5', 'ユーザー詳細・編集者プロフィール', PART, '編集者のページ・フォロー・フォローした編集者の Today\'s Editor\'s Choice はデモで動作（見本の編集者二人）'],
    ['グループ', 'マネジメント'],
    ['2', 'コンテクスト情報編集（表示・非表示・一時非表示）', OK, 'この画面'],
    ['2.1', 'ユーザー一覧（表示・非表示・一時非表示）', OK, '書き手単位でまとめて止める'],
    ['2.3', '管理者ページ（広告枠編集機能）', OK, '画像・文言・リンク・表示の有無'],
    ['グループ', '販売のための仕組み'],
    ['—', 'カスタマイズ（サービス名・ひとこと・地の明暗・アクセント色）', OK, 'クライアントごとの見た目'],
    ['—', '構造化データ（JSON-LD）による LLMO／GEO 対策', OK, 'コンテクストページごとに Article と作品の種類を出力。本番はサーバー側で出力'],
    ['—', 'リンクを開くだけで動く（携帯・パソコン）', OK, 'ホーム画面に追加すると全画面になる'],
    ['—', '書き出し／読み込み', OK, 'サーバーの代わりの持ち運び。つながり一覧は Excel 用の CSV でも出せる'],
    ['—', '検索ボリューム・広告単価の照会、ハブを主題とするページ', PROD, '事業計画書の第一・第二・第四工程'],
    ['—', 'サーバー・データベース・画像の保存先', PROD, 'いまは端末の localStorage のみ'],
    ['—', '広告のクレジットカード決済・表示割合／タグ指定の価格設定', PROD, '']
  ];
  function features(){
    const rows = FEATURES.map((f) => f[0] === 'グループ'
      ? `<tr class="grp"><td colspan="4">${esc(f[1])}</td></tr>`
      : `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td><td>${f[2]}</td><td>${esc(f[3])}</td></tr>`).join('');
    const ok = FEATURES.filter((f) => f[2] === OK).length;
    const all = FEATURES.filter((f) => f[0] !== 'グループ').length;
    return `<section class="panel">${head('構成図 flow0921-2 ／ flowchart2 ／ 事業計画書', '機能一覧',
      `構成図にある機能と、このデモで実際に動くものの対応です。全 ${all} 項目のうち ${ok} 項目がデモで動作します。`)}
      <div class="body">
        <div class="legend">${OK} そのまま触れる　${PART} 一部を先に実装　${PROD} サーバーやアカウントが要る</div>
        <div class="feat-wrap"><table class="feat">
          <thead><tr><th>番号</th><th>機能</th><th>このデモ</th><th>補足</th></tr></thead>
          <tbody>${rows}</tbody></table></div>
      </div></section>`;
  }

  /* ---------- 描く ---------- */
  const PANELS = { contexts, comments: commentsPanel, reports: reportsPanel, editors: editorsPanel, pipe: pipePanel, ads, authors, custom, data, features };
  function draw(keepFocus){
    const f = keepFocus && document.activeElement && document.activeElement.matches('[data-query]');
    const pos = f ? document.activeElement.selectionStart : 0;
    $('brandName').textContent = S.settings().brand;
    drawTabs();
    main.innerHTML = PANELS[tabId()]();
    if (f){ const q = main.querySelector('[data-query]'); q.focus(); q.setSelectionRange(pos, pos); }
  }
  window.addEventListener('hashchange', () => { draw(); window.scrollTo(0, 0); if (B && tabId() === 'pipe') loadPipe(); });
  if (B) setInterval(() => { if (tabId() === 'pipe' && document.visibilityState === 'visible' && remoteState === 'ok') loadPipe(); }, 10000);
  window.addEventListener('storage', (ev) => { if (ev.key === S.KEY) draw(); });

  /* ---------- つながり一覧（Excel で開ける CSV） ----------
     先生や編集者が表計算で確かめ、書き直せるように。BOM を付けて文字化けを防ぐ。 */
  async function downloadCSV(){
    const cell = (v) => {
      const s = String(v == null ? '' : v);
      return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
    };
    const head = ['作品A', '作品B', '路線名', '見出し', '型', 'ハブ', '意外性', '共感度', 'コンテンツ性', '世界観近似性', '合計',
      '状態', 'AGM', '書き手', '関係', '本文', 'ページ'];
    const base = location.href.replace(/manage\.html.*$/, 'index.html');
    await S.loadAll();          /* 本文は、一覧には入っていない。書き出すときに全部を読む */
    const rows = S.all().map((e) => {
      const c = e.context, sc = scoreOf(c) || ['', '', '', ''];
      return [e.a.title, e.b.title, c.routeName, c.headline.replace(/\n/g, ''), c.kind || '', c.hub || '',
        sc[0], sc[1], sc[2], sc[3], scoreOf(c) ? total(c) : '', STATUS[e.status] || e.status,
        c.review === 'ai' ? 'AI初稿' : c.review === 'approved' ? '承認済み' : '', c.author, c.relation || '',
        S.plain(c.body), base + '#/c/' + encodeURIComponent(c.slug)];
    });
    const text = '﻿' + [head].concat(rows).map((r) => r.map(cell).join(',')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/csv;charset=utf-8' }));
    a.download = `beautiful-context-connections-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* ---------- 画像は端末の中で縮めてから持つ ---------- */
  function readImage(file, max){
    return new Promise((resolve, reject) => {
      if (!/^image\/(png|jpeg|webp)$/.test(file.type)) return reject(new Error('JPG・PNG・WebP を選んでください'));
      if (file.size > 8 * 1024 * 1024) return reject(new Error('画像は 8MB 以下にしてください'));
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        resolve(c.toDataURL('image/webp', 0.84));
      };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('画像を読み込めませんでした')); };
      img.src = url;
    });
  }

  /* ---------- 操作 ---------- */
  main.addEventListener('change', async (ev) => {
    const t = ev.target;
    const row = t.closest('[data-id]');
    if (t.matches('[data-status]') && row && row.hasAttribute('data-remote') && B){
      t.disabled = true;
      B.review(row.dataset.id, t.value, '運営が状態を変えた')
        .then(() => { toast(`「${STATUS[t.value]}」にしました`); setTimeout(draw, 600); })
        .catch((err) => { toast(B.message(err)); t.disabled = false; });
    } else if (t.matches('[data-status]') && row){
      S.setStatus(row.dataset.id, t.value);
      toast(`「${STATUS[t.value]}」にしました`);
      draw();
    } else if (t.matches('[data-note]') && row){
      S.setStatus(row.dataset.id, 'hidden', t.value);
      toast('メモを保存しました');
    } else if (t.matches('[data-pipe-editor]') && B){
      order('editor', { id: t.dataset.pipeEditor, active: t.checked }, t);
    } else if (t.matches('[data-author-status]')){
      const name = t.closest('[data-author]').dataset.author;
      S.setAuthorStatus(name, t.value);
      toast(t.value === 'hidden' ? `${name} のコンテクストを一時非表示にしました` : `${name} を公開に戻しました`);
      draw();
    } else if (t.matches('[data-ad-every]')){
      S.saveSettings({ adEvery: t.checked ? 1 : 0 });
      toast(t.checked ? 'コンテクストページに広告枠を表示します' : '広告枠の表示を止めました');
    } else if (t.matches('[data-ad-field]')){
      const box = t.closest('[data-ad]');
      const ad = S.ads().find((a) => a.id === box.dataset.ad);
      if (ad){ ad[t.dataset.adField] = t.value.trim(); S.saveAd(ad); toast('広告枠を保存しました'); }
    } else if (t.matches('[data-ad-active]')){
      const ad = S.ads().find((a) => a.id === t.closest('[data-ad]').dataset.ad);
      if (ad){ ad.active = t.checked; S.saveAd(ad); toast(t.checked ? 'この枠を使います' : 'この枠を止めました'); }
    } else if (t.matches('[data-ad-image]') && t.files[0]){
      try {
        const ad = S.ads().find((a) => a.id === t.closest('[data-ad]').dataset.ad);
        ad.image = await readImage(t.files[0], 900);
        if (!S.saveAd(ad)){ toast('保存できませんでした（容量が足りません）'); return; }
        toast('画像を差し替えました'); draw();
      } catch (err){ toast(err.message); }
    } else if (t.matches('[data-import]') && t.files[0]){
      if (!confirm('読み込んだ内容で、この端末のデータをすべて置き換えます。よろしいですか？')){ t.value = ''; return; }
      try { S.importJSON(await t.files[0].text()); toast('読み込みました'); draw(); }
      catch (err){ toast(err.message || '読み込めませんでした'); }
    } else if (t.name === 'accent'){
      main.querySelectorAll('.sw').forEach((b) => b.classList.toggle('on', b.dataset.sw === t.value));
    } else if (t.name === 'theme'){
      main.querySelectorAll('.theme-opt').forEach((l) => l.classList.toggle('on', l.contains(t)));
    }
  });

  main.addEventListener('input', (ev) => {
    if (ev.target.matches('[data-query]')){ query = ev.target.value; shown = STEP; draw(true); }
  });

  main.addEventListener('click', (ev) => {
    const t = ev.target;
    const row = t.closest('[data-id]');
    if (t.closest('[data-filter]')){ filter = t.closest('[data-filter]').dataset.filter; shown = STEP; draw(); return; }
    if (t.matches('[data-more-ctx]')){ shown += STEP; const y = window.scrollY; draw(); window.scrollTo(0, y); return; }
    if (t.matches('[data-approve]') && row){
      S.approve(row.dataset.id); toast('承認しました。ページの表示が「確認済み」になります'); draw(); return;
    }
    if (t.matches('[data-csv]')){
      t.disabled = true; toast('書き出しています…');
      downloadCSV().then(() => toast('つながり一覧を書き出しました'), () => toast('読み込めませんでした。通信を確かめてください'))
        .then(() => { t.disabled = false; });
      return;
    }
    const rc = t.closest('[data-cm-remote]');
    if (rc && (t.matches('[data-cm-ok]') || t.matches('[data-cm-hide]'))){
      const ok = t.matches('[data-cm-ok]');
      t.disabled = true;
      B.moderate(rc.dataset.cmRemote, ok ? 'approved' : 'hidden')
        .then(() => { toast(ok ? 'コメントを表示しました' : '表示しないことにしました'); return loadRemote(); })
        .catch((err) => { toast(B.message(err)); t.disabled = false; });
      return;
    }
    if (B && t.matches('[data-pipe]')){
      const k = t.dataset.pipe;
      if (k === 'restart' && !confirm('先生のパソコンのプログラムを動かし直します。書いている途中なら、書き終えてからになります。')) return;
      order(k, {}, t); return;
    }
    if (B && t.matches('[data-pipe-cancel]')){
      t.disabled = true;
      B.pipe.cancel(t.dataset.pipeCancel).then(() => toast('取り消しました'), (err) => toast(B.message(err))).then(loadPipe);
      return;
    }
    const rp = t.closest('[data-rp]');
    if (rp && B && t.matches('[data-rp-hide],[data-rp-note],[data-rp-status]')){
      t.disabled = true;
      const hide = t.matches('[data-rp-hide]'), hideNote = t.dataset.rpNote || '';
      const status = hide || hideNote ? 'resolved' : t.dataset.rpStatus;
      const note = hide ? 'コメントを表示しないことにした' : hideNote ? 'ひとことを表示しないことにした' : { in_progress: '', resolved: '対応した', rejected: '対応しない' }[status];
      (hide ? B.moderate(rp.dataset.rpCm, 'hidden') : hideNote ? B.hideNote(hideNote) : Promise.resolve())
        .then(() => B.setReport(rp.dataset.rp, status, note))
        .then(() => { toast(hide ? 'コメントを表示しないことにし、通報を片づけました' : hideNote ? 'ひとことを表示しないことにし、通報を片づけました' : status === 'in_progress' ? '確かめ中にしました' : '通報を片づけました'); return loadReports(); })
        .catch((err) => { toast(B.message(err)); t.disabled = false; });
      return;
    }
    const cm = t.closest('[data-cm]');
    if (cm && t.matches('[data-cm-ok]')){ S.setCommentHidden(cm.dataset.cmCtx, cm.dataset.cm, false); toast('コメントを表示しました'); draw(); return; }
    if (cm && t.matches('[data-cm-hide]')){ S.setCommentHidden(cm.dataset.cmCtx, cm.dataset.cm, true); toast('表示しないことにしました'); draw(); return; }
    if (t.matches('[data-remove]') && row){
      const e = S.byId(row.dataset.id);
      if (e && confirm(`「${e.a.title} ＋ ${e.b.title}」を削除します。元には戻せません。よろしいですか？`)){
        S.remove(e.id); toast('削除しました'); draw();
      }
      return;
    }
    if (t.matches('[data-ad-add]')){
      S.saveAd({ title: '新しい広告枠', sub: '', image: 'img/ad-hands.jpg', url: '#/ad', active: false });
      toast('枠を追加しました（まだ表示していません）'); draw(); return;
    }
    if (t.matches('[data-ad-remove]')){
      if (confirm('この広告枠を削除します。よろしいですか？')){ S.removeAd(t.closest('[data-ad]').dataset.ad); toast('削除しました'); draw(); }
      return;
    }
    if (t.matches('[data-sw]')){
      const input = main.querySelector('input[name="accent"]');
      input.value = t.dataset.sw;
      main.querySelectorAll('.sw').forEach((b) => b.classList.toggle('on', b === t));
      return;
    }
    if (t.matches('[data-custom-reset]')){
      const d = S.DEFAULT_SETTINGS;
      S.saveSettings({ brand: d.brand, tagline: d.tagline, theme: d.theme, accent: d.accent });
      toast('標準に戻しました'); draw(); return;
    }
    if (t.matches('[data-pv]')) { previewAt(t.dataset.pv); return; }
    if (t.matches('[data-export]')){
      const blob = new Blob([S.exportJSON()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `beautiful-context-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      toast('書き出しました'); return;
    }
    if (t.matches('[data-reset]')){
      if (confirm('この端末のデータをすべて消して、見本に戻します。元には戻せません。よろしいですか？')){
        S.reset(); toast('見本に戻しました'); draw();
      }
    }
  });

  main.addEventListener('submit', (ev) => {
    /* 編集者を招く（invite_editor）。'linked'：登録済みの人がすぐ編集者に。'invited'：登録して確かめたときに */
    if (ev.target.matches('[data-invite]') && B){
      ev.preventDefault();
      const f = ev.target, btn = f.querySelector('[type=submit]');
      btn.disabled = true;
      B.inviteEditor({ email: f.elements.email.value, id: f.elements.id.value, name: f.elements.name.value })
        .then((r) => { toast(r === 'linked' ? 'このアドレスの人は登録済みでした。いまから編集者です' : '招きました。この人がアカウントを作ると編集者になります'); return loadPeople(); })
        .catch((err) => { toast(B.message(err)); btn.disabled = false; });
      return;
    }
    if (ev.target.matches('[data-pipe-write],[data-pipe-limit]') && B){
      ev.preventDefault();
      const f = ev.target, v = (n) => f.elements[n].value.trim(), btn = f.querySelector('[type=submit]');
      if (f.matches('[data-pipe-write]')){
        const args = { a: v('a') };
        ['b', 'note', 'editor'].forEach((n) => { if (v(n)) args[n] = v(n); });
        order('write', args, btn).then((ok) => { if (ok) f.elements.a.value = f.elements.b.value = f.elements.note.value = ''; });
        return;
      }
      const args = Object.fromEntries(['maxPerDay', 'everyMinutes', 'fromHour', 'toHour', 'claudePerDay'].map((n) => [n, parseInt(v(n), 10)]));
      if (args.fromHour >= args.toHour){ toast('おわりは、はじめより後の時刻にしてください'); return; }
      order('limit', args, btn);
      return;
    }
    if (!ev.target.matches('[data-custom]')) return;
    ev.preventDefault();
    const f = ev.target;
    const accent = /^#[0-9a-f]{6}$/i.test(f.elements.accent.value) ? f.elements.accent.value : '#ee8232';
    S.saveSettings({
      brand: f.elements.brand.value.trim() || 'Beautiful Context',
      tagline: f.elements.tagline.value.trim(),
      theme: f.elements.theme.value === 'white' ? 'white' : 'charcoal',
      accent
    });
    $('brandName').textContent = S.settings().brand;
    toast('保存しました。画面に反映されます');
    previewAt(previewWhere);
  });

  /* プレビューは同じ端末の index.html。読み込み直して、見たい段階まで送る */
  let previewWhere = '0';
  function previewAt(where){
    previewWhere = where;
    const pv = $('pv');
    if (!pv) return;
    const go = () => {
      const w = pv.contentWindow;
      if (!w || !w.BCApp) return;
      if (where === 'net') w.BCApp.toUni();
      else if (where === 'stream') w.BCApp.openFirst();
    };
    pv.addEventListener('load', () => setTimeout(go, 250), { once: true });
    pv.src = 'index.html?pv=' + Date.now();
  }

  draw();
  if (B){ loadRemote(); loadReports(); loadPeople(); if (tabId() === 'pipe') loadPipe(); }
})();
