// 新しい作品の絵：GPT が挙げた Wikimedia Commons のファイルを、Commons の記録（ライセンス・作者）で確かめてから取る。
// 自由に使えるライセンス（パブリックドメイン、CC0、CC BY、CC BY-SA）だけ。だめなら絵なし（頭文字の札になる）で出す。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const UA = 'BC-GPT-pipe/1.0 (+https://github.com/ks235278/beautiful-context-demo)';
const FREE = /^(public domain|pd\b|pd-|cc0|cc[ -]by(-sa)?(?:[ -][\d.]+)?)/i;
const strip = (s) => String(s || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

export function pythonCmd(cfg) {
  if (cfg.python) return cfg.python;
  for (const c of process.platform === 'win32' ? ['py', 'python'] : ['python3', 'python']) {
    const r = spawnSync(c, ['-c', 'import PIL'], { encoding: 'utf8' });
    if (r.status === 0) return c;
  }
  return null;
}

/* file：「File:○○.jpg」。outFile に 720×1080 で書き、{ image, credit, creditUrl } を返す。使えなければ { skip: 理由 } */
export async function fetchCommonsImage({ cfg, file, slug, title, outFile }) {
  if (!file) return { skip: '画像の候補なし' };
  const name = /^(file|ファイル):/i.test(file) ? file.replace(/^[^:]+:/, 'File:') : `File:${file}`;
  const api = 'https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo'
    + '&iiprop=url|mime|size|extmetadata&iiurlwidth=1200&titles=' + encodeURIComponent(name);
  const r = await fetch(api, { headers: { 'user-agent': UA } });
  if (!r.ok) return { skip: `Commons に聞けませんでした（${r.status}）` };
  const page = Object.values((await r.json()).query?.pages || {})[0];
  const info = page?.imageinfo?.[0];
  if (!info) return { skip: `Commons に「${name}」がありません` };
  if (!/^image\/(jpeg|png|webp|tiff)$/.test(info.mime)) return { skip: `絵の形式が使えません（${info.mime}）` };
  const meta = info.extmetadata || {};
  const license = strip(meta.LicenseShortName?.value);
  if (!FREE.test(license)) return { skip: `自由に使えるライセンスではありません（${license || '不明'}）` };
  if (Math.min(info.width, info.height) < 300) return { skip: '絵が小さすぎます' };
  const artist0 = strip(meta.Artist?.value).slice(0, 60);
  const lic0 = /^(public domain|pd)/i.test(license) ? 'Public domain' : license;
  const credit = `${artist0 && !/unknown|anonymous|不明|作者不詳/i.test(artist0) ? `作者 ${artist0}` : `${title}の画像`}／${lic0}／Wikimedia Commons`;
  /* outFile が無い：取ってこず、Commons の絵の URL を返す（人の編集者への下書き） */
  if (!outFile) return { image: info.thumburl || info.url, credit, creditUrl: info.descriptionurl };
  const img = await fetch(info.thumburl || info.url, { headers: { 'user-agent': UA } });
  if (!img.ok) return { skip: `絵を取れませんでした（${img.status}）` };
  const tmp = path.join(os.tmpdir(), `bc-img-${Date.now()}`);
  fs.writeFileSync(tmp, Buffer.from(await img.arrayBuffer()));
  const py = pythonCmd(cfg);
  if (!py) return { skip: 'Python（Pillow）がないので絵を整えられません' };
  const dest = outFile;
  const fit = spawnSync(py, [path.join(import.meta.dirname, '..', 'fit-image.py'), tmp, dest], { encoding: 'utf8' });
  fs.rmSync(tmp, { force: true });
  if (fit.status !== 0) return { skip: `絵を整えられませんでした：${(fit.stderr || '').slice(-200)}` };
  return { image: `img/works/${slug}.jpg`, credit, creditUrl: info.descriptionurl };
}
