/* エディターの「公開ページ プレビュー」（preview.html）。
   editor.html が BCPreview.show({ page, id, status, a, b, context }) を呼ぶたびに、
   公開ページと同じ描き方（render.js の workPage・contextPage・mapMarkup）で描き直す。
   app.js は読まない：絵を運ぶ・払って戻るなどの動きは公開ページで確かめる。
   触れても他のページへは行かない。二枚の絵と路線図の駅は、エディターの A・B・A–B の切り替えと同じ */
(() => {
  const S = window.BCStore, R = window.BCRender;
  const $ = (id) => document.getElementById(id);
  const body = document.body, root = document.documentElement;
  const viewIn = $('viewIn'), map = $('map'), dock = $('dock');
  const STEP = { a: 0, context: 1, b: 2 };
  let shown = '';

  /* まだ書いていない欄は、エディターの見本の言葉で席を見せる（以前のプレビューと同じ） */
  function entryOf(d){
    const now = new Date().toISOString();
    const e = JSON.parse(JSON.stringify({
      id: d.id || 'preview', status: d.status === 'private' ? 'private' : 'public',
      createdAt: now, updatedAt: now, a: d.a || {}, b: d.b || {}, context: d.context || {}, comments: []
    }));
    const c = e.context;
    e.a.title = e.a.title || '作品A';
    e.b.title = e.b.title || '作品B';
    e.a.slug = e.a.slug || S.slugify(e.a.title) || 'a';
    e.b.slug = e.b.slug || S.slugify(e.b.title) || 'b';
    c.routeName = c.routeName || '路線名未入力';
    c.headline = c.headline || 'キャッチコピーを入力';
    c.body = c.body || '<p>長文コンテクストを入力してください。</p>';
    c.slug = c.slug || S.slugify(c.routeName) || 'preview';
    c.author = c.author || '編集部';
    if (!Array.isArray(c.sources) || !c.sources.length) c.sources = ((window.BC_SOURCES || {})[c.slug]) || [];
    c.line = c.line || {};
    return e;
  }
  /* 作品ページ：その作品にもうあるつながり（公開中）に、いま書いているつながりを足す */
  function hitOf(e, side){
    const w = e[side], known = S.workBySlug(w.slug);
    const others = known ? known.contexts.filter(x => x.entry.id !== e.id) : [];
    return { work: w, slug: w.slug, contexts: [{ entry: e, side }].concat(others) };
  }
  /* 広告枠：app.js の pickAd と同じ選び方 */
  function adOf(e){
    const ads = S.activeAds(), every = parseInt(S.settings().adEvery, 10);
    if (!ads.length || !(every > 0)) return null;
    let h = 0; for (const ch of e.context.slug) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return ads[Math.abs(h) % ads.length];
  }

  function show(d){
    const e = entryOf(d || {}), c = e.context;
    const page = STEP[d && d.page] == null ? 'context' : d.page, step = STEP[page];
    viewIn.innerHTML = step === 1
      ? R.contextPage(e, adOf(e), { editor: S.editorOf(e), following: false, me: null, comments: [] })
      : R.workPage(hitOf(e, page), e, {});
    body.classList.toggle('on-work', step !== 1);
    map.innerHTML = `<div class="map-layer">${R.mapMarkup({
      lineName: c.routeName, left: c.leftStation || e.a.title, right: c.rightStation || e.b.title, current: step })}</div>`;
    root.style.setProperty('--dockh', Math.ceil(dock.getBoundingClientRect().height) + 'px');
    /* 打っているあいだは同じ位置のまま。ページを替えたら頭から */
    if (page !== shown){ window.scrollTo(0, 0); body.classList.remove('scrolled-down'); }
    shown = page;
  }

  /* 触れたとき：「このつながりを読む」は本文へ（公開ページと同じ）。絵と駅はエディターの切り替えへ。ほかは何もしない */
  document.addEventListener('click', (ev) => {
    const t = ev.target.closest('a,button');
    if (!t) return;
    ev.preventDefault();
    if (t.closest('[data-read]')){
      const story = $('story');
      if (story) window.scrollTo({ top: story.getBoundingClientRect().top + window.scrollY - 10, behavior: 'smooth' });
      return;
    }
    const st = t.closest('[data-step]');
    if (st && window.parent !== window) window.parent.postMessage({ bcPreview: 'step', step: +st.dataset.step }, location.origin);
  }, true);

  /* 読み下ろしているあいだは ≡ と帯を引っ込める（app.js と同じ決まり。見た目は ux.css） */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY, d = y - lastY;
    if (y < 80 || y + window.innerHeight > root.scrollHeight - 120){ body.classList.remove('scrolled-down'); lastY = y; return; }
    if (Math.abs(d) < 8) return;
    body.classList.toggle('scrolled-down', d > 0);
    lastY = y;
  }, { passive: true });

  window.BCPreview = { show };
})();
