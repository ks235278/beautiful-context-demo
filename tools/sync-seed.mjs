// 見本（docs/js/seed.js）を Supabase に写す。写した区間は DB の contexts（legacy_id = seed の id）になり、
// どの端末で押した共感・コメントも同じ数に入る（写していない区間の共感・コメントは、押した端末の中だけ）。
//
//   node tools/sync-seed.mjs            … 写す（足りない区間を足し、変わった区間を直す）
//   node tools/sync-seed.mjs --dry      … 試し：何が変わるかだけ数えて、何も書かない（DB の中で取り消す）
//   node tools/sync-seed.mjs --full     … 見本から外した区間を DB でも一時非表示にする（消さない）
//
// 合言葉（backend/migrations/14 の pipe_tokens。gpt-pipe と同じもの）は、環境変数 BC_PIPE_TOKEN か --token-file <path> で渡す。
// 画面にもログにも出さない。DB に書くのは pipe_sync（backend/migrations/15）だけ：
//   ・見本の編集者（user_id の無い行）だけを直す。人に結びついた編集者には触らない
//   ・作品は見本が作ったもの（created_by の無い行）だけを直す。人が足した作品はそのまま使う
//   ・区間は legacy_id で一つ。同じ slug の区間を人がもう公開していれば、足さずに知らせる
// URL と publishable key は docs/js/config.js から読む。service_role（secret key）は使わない。
// gpt-pipe（tools/gpt-pipe/lib/pipe.mjs）も、公開して push したあとにこの syncSeed を呼ぶ。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/* ブラウザ用のファイルを、そのまま読む */
function loadScripts(docsDir, files) {
  const window = {};
  const ctx = vm.createContext({ window, location: { search: '' } });
  for (const f of files) {
    const p = path.join(docsDir, 'js', f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: p });
  }
  return window;
}

/* store.js の slugify と同じ */
const slugify = (s) => (s || '').toString().trim().toLowerCase().replace(/['’"『』「」]/g, '')
  .replace(/[^a-z0-9぀-ヿ一-龯]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);

/* seed.js → pipe_sync に渡す三つの配列 */
export function payloadFrom(docsDir) {
  const W = loadScripts(docsDir, ['seed.js']);
  const seed = W.BC_SEED || [];
  if (!seed.length) throw new Error(`${path.join(docsDir, 'js', 'seed.js')} に BC_SEED がありません`);
  const editors = (W.BC_EDITORS || []).map((e) => ({ id: e.id, name: e.name, mark: e.mark || '', role: e.role || 'EDITOR',
    photo: e.photo || '', note: e.note || '', bio: e.bio || '', authors: e.authors || [] }));
  /* 作品は slug で一つ。先に出てきたものを使い、空の項目だけ後のもので埋める */
  const works = new Map();
  const rows = seed.map((e) => {
    const side = (w) => {
      const slug = w.slug || slugify(w.title);
      const o = { slug, title: w.title, type: w.type || '', year: w.year == null ? '' : String(w.year), creator: w.creator || '',
        summary: w.summary || '', image: w.image || '', credit: w.credit || '', creditUrl: w.creditUrl || '', order: w.order ?? null };
      const hit = works.get(slug);
      if (!hit) works.set(slug, o);
      else for (const k of Object.keys(o)) if ((hit[k] === '' || hit[k] == null) && o[k] !== '' && o[k] != null) hit[k] = o[k];
      return slug;
    };
    const c = Object.assign({}, e.context);
    c.slug = c.slug || slugify(c.routeName) || e.id;
    delete c.sources;   // 出典は sources.js のまま（DB には持たない）
    return { id: e.id, status: e.status || 'public', createdAt: e.createdAt, updatedAt: e.updatedAt || e.createdAt,
      reactions: +e.reactions || 0, a: side(e.a || {}), b: side(e.b || {}), context: c };
  });
  return { editors, works: [...works.values()], rows };
}

/* 写す。返り値は pipe_sync の { editors, works_new, works_updated, contexts_new, contexts_updated, contexts_hidden, skipped, dry } */
export async function syncSeed({ docsDir = path.join(ROOT, 'docs'), token, url, key, full = false, dry = false, timeoutMs = 120000 } = {}) {
  if (!token) throw new Error('合言葉がありません（BC_PIPE_TOKEN か --token-file）');
  if (!url || !key) {
    const C = loadScripts(docsDir, ['config.js']).BC_CONFIG || {};
    url = url || C.supabaseUrl; key = key || C.supabaseAnonKey;
  }
  if (!url || !key) throw new Error('Supabase の URL と publishable key がありません（docs/js/config.js）');
  if (/^sb_secret_|service_role/.test(key)) throw new Error('secret key は使いません。publishable key を渡してください');
  const p = payloadFrom(docsDir);
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), timeoutMs);
  let res;
  try {
    res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/rpc/pipe_sync`, {
      method: 'POST', signal: ctl.signal,
      headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ p_token: token, p_editors: p.editors, p_works: p.works, p_rows: p.rows, p_full: !!full, p_dry: !!dry })
    });
  } finally { clearTimeout(t); }
  const text = await res.text();
  if (!res.ok) {
    let msg = text;
    try { const j = JSON.parse(text); msg = j.message || text; } catch (e) {}
    throw new Error(`pipe_sync：${res.status} ${msg}`.slice(0, 600));
  }
  return Object.assign({ sent: { editors: p.editors.length, works: p.works.length, rows: p.rows.length } }, JSON.parse(text));
}

/* 結果を一行ずつ（合言葉は出さない） */
export function describe(r) {
  const lines = [`${r.dry ? '試し（書いていない）' : '写した'}：区間 ${r.sent.rows}・作品 ${r.sent.works}・編集者 ${r.sent.editors} を送った`,
    `  区間 新しく ${r.contexts_new}・直した ${r.contexts_updated}・一時非表示 ${r.contexts_hidden}`,
    `  作品 新しく ${r.works_new}・直した ${r.works_updated}／編集者 直した ${r.editors}`];
  (r.skipped || []).forEach((s) => lines.push(`  飛ばした ${s.id}：${s.why}`));
  return lines.join('\n');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const at = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
  let token = process.env.BC_PIPE_TOKEN || '';
  if (at('--token-file')) token = fs.readFileSync(at('--token-file'), 'utf8').trim();
  syncSeed({ token, full: args.includes('--full'), dry: args.includes('--dry') })
    .then((r) => { console.log(describe(r)); })
    .catch((e) => { console.error(e.message); process.exit(1); });
}
