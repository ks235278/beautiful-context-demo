/* 自分のページ（e/<id>/）のプロフィールを直すシート。編集者の本人にだけ出る（app.js の [data-profile-edit]）。
   写真・名前・紹介文・note のアカウント。決まり（だれが・どの欄を直せるか）は DB の editors_update・editors_guard が守る。
   写真は端末の中で縮めてから送る。app.js が { sheet, closeSheet, toast, track } を渡す */
(() => {
  const MAX = 1600;   // 長い辺。ページの写真（携帯は横いっぱい、パソコンは右半分）に足りる大きさ
  /* 縮めて Blob に。iPhone の Safari は WebP に書き出せず PNG（重い）を返すので、そのときは JPEG にする */
  function shrink(file) {
    return new Promise((resolve, reject) => {
      if (!/^image\//.test(file.type)) return reject(new Error('写真を選んでください'));
      if (file.size > 20 * 1024 * 1024) return reject(new Error('写真は 20MB までにしてください'));
      const url = URL.createObjectURL(file), img = new Image();
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('この写真は開けませんでした。JPG か PNG で試してください')); };
      img.onload = () => {
        const k = Math.min(1, MAX / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
        const x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);   // 透けているところは白に（JPEG では黒くなる）
        x.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => {
          if (b && b.type === 'image/webp') return resolve(b);
          c.toBlob((j) => (j ? resolve(j) : reject(new Error('写真を読み込めませんでした'))), 'image/jpeg', 0.84);
        }, 'image/webp', 0.84);
      };
      img.src = url;
    });
  }
  /* note のアカウント：名前だけでも、アドレス（https://note.com/名前/…）でもよい。読めなければ null、空なら '' */
  const noteId = (v) => {
    const t = String(v || '').trim().replace(/^(https?:\/\/)?(www\.)?note\.com\//i, '').replace(/^@/, '').split(/[/?#]/)[0];
    return t === '' ? '' : /^[A-Za-z0-9_]{1,40}$/.test(t) ? t : null;
  };

  window.BCMyPage = {
    edit(ui) {
      const B = window.BCBackend, R = window.BCRender, me = B && B.mine();
      if (!me) return null;
      const v = (s) => R.esc(s || '');
      const initial = v(String(me.mark || me.name || '?').charAt(0));
      let photo;   // undefined：そのまま ／ null：外す ／ Blob：置き換える
      let preview = '';
      const face = (src) => (src ? `<img src="${v(src)}" alt="">` : `<span class="ava big" aria-hidden="true">${initial}</span>`);
      const el = ui.sheet(`
        <p class="meta">MY PAGE</p>
        <h2>プロフィールを直す</h2>
        <form data-profile novalidate>
          <div class="pf-photo">
            <span class="pf-face" data-pf-face>${face(R.safeImg(me.photo))}</span>
            <span class="pf-acts"><label class="follow">写真を選ぶ<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label>
            <button type="button" data-pf-drop${me.photo ? '' : ' hidden'}>写真を外す</button></span>
          </div>
          <label>名前<input name="name" maxlength="30" required autocomplete="nickname" value="${v(me.name)}"></label>
          <label>紹介文<textarea name="bio" rows="4" maxlength="400" placeholder="どんなつながりを選んでいるか">${v(me.bio)}</textarea></label>
          <label>note のアカウント（なくてもよい）<input name="note" maxlength="80" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="note.com/ のあとの名前" value="${v(me.note)}"></label>
          <button type="submit" class="sheet-go">保存する</button>
          <button type="button" class="sheet-later" data-sheet-close>やめる</button>
        </form>
        <p class="sheet-demo" data-pf-msg role="status" aria-live="polite">保存すると、すぐにだれにでも見えます。</p>`);
      el.setAttribute('aria-label', 'プロフィールを直す');
      const $ = (s) => el.querySelector(s), form = $('[data-profile]'), f = form.elements;
      const say = (t) => { $('[data-pf-msg]').textContent = t; };
      const free = () => { if (preview) URL.revokeObjectURL(preview); preview = ''; };
      f.photo.addEventListener('change', async () => {
        const file = f.photo.files[0];
        if (!file) return;
        try {
          const b = await shrink(file);
          free(); photo = b; preview = URL.createObjectURL(b);
          $('[data-pf-face]').innerHTML = face(preview);
          $('[data-pf-drop]').hidden = false;
          say('「保存する」を押すと、この写真に替わります。');
        } catch (err) { say(err.message); }
        f.photo.value = '';
      });
      $('[data-pf-drop]').addEventListener('click', () => {
        free(); photo = null;
        $('[data-pf-face]').innerHTML = face('');
        $('[data-pf-drop]').hidden = true;
        say('「保存する」を押すと、写真が外れます。');
      });
      form.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        const name = f.name.value.trim(), note = noteId(f.note.value);
        if (!name) { say('名前を入れてください'); f.name.focus(); return; }
        if (note === null) { say('note のアカウントは、note.com/ のあとの英数字を入れてください'); f.note.focus(); return; }
        const b = form.querySelector('button[type=submit]');
        b.disabled = true; b.textContent = '保存しています…';
        try {
          await B.saveProfile({ name, bio: f.bio.value, note, photo });
          if (ui.track) ui.track('profile_save', { photo: photo ? 'new' : photo === null ? 'removed' : 'same' });
          ui.closeSheet(); free();
          ui.toast('プロフィールを保存しました');
        } catch (err) {
          say(B.message(err));
          b.disabled = false; b.textContent = '保存する';
        }
      });
      return el;
    }
  };
})();
