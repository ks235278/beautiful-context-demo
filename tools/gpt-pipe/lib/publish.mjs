// BC への公開。gpt-pipe 専用の BC の写し（state/site）で、いつも最新の main から始めて、
// 一本足す → ?v= を上げる → 絵の控え → 静的ページ（prerender）→ コミット → push。
// push は、このパソコンでログインした先生の GitHub アカウントで行う（Git Credential Manager）。
// 誰かが先に push していたら、最新の main を取り直して、足すところからやり直す。
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { pythonCmd } from './image.mjs';

export function git(repo, args, { allowFail = false, timeout = 300000 } = {}) {
  const r = spawnSync('git', args, { cwd: repo, encoding: 'utf8', timeout, windowsHide: true });
  if (r.status !== 0 && !allowFail) throw new Error(`git ${args.join(' ')} に失敗：${(r.stderr || r.stdout || '').trim().slice(-400)}`);
  return r;
}

/* 写しを最新の main にそろえる（無ければ作る）。手で変えた所があっても捨てる：ここは gpt-pipe だけの場所 */
export function syncSite(cfg, siteDir) {
  const remote = cfg.repoUrl || 'https://github.com/ks235278/beautiful-context-demo.git';
  const branch = cfg.branch || 'main';
  if (!fs.existsSync(path.join(siteDir, '.git'))) {
    fs.mkdirSync(path.dirname(siteDir), { recursive: true });
    const r = spawnSync('git', ['clone', '-c', 'core.autocrlf=false', '--branch', branch, remote, siteDir], { encoding: 'utf8', timeout: 900000, windowsHide: true });
    if (r.status !== 0) throw new Error(`BC の写しを作れません：${(r.stderr || '').slice(-400)}`);
  }
  // 改行はリポジトリのまま（LF）。Windows の既定（autocrlf）で CRLF にされると、seed.js に差し込めない
  git(siteDir, ['config', 'core.autocrlf', 'false']);
  git(siteDir, ['config', 'core.eol', 'lf']);
  // コミットの名前は先生（config.json の gitUser。setup.ps1 が先生の GitHub から入れる）
  if (cfg.gitUser?.name) git(siteDir, ['config', 'user.name', cfg.gitUser.name]);
  if (cfg.gitUser?.email) git(siteDir, ['config', 'user.email', cfg.gitUser.email]);
  git(siteDir, ['fetch', 'origin', branch]);
  git(siteDir, ['checkout', '-B', branch, `origin/${branch}`]);
  git(siteDir, ['reset', '--hard', `origin/${branch}`]);
  git(siteDir, ['clean', '-fdq', 'docs']);
  if (fs.readFileSync(path.join(siteDir, 'docs', 'js', 'seed.js'), 'utf8').includes('\r\n')) {
    // 前に CRLF で取り出した写し：一度消して LF で取り出し直す
    git(siteDir, ['rm', '-rq', '--cached', '.']);
    git(siteDir, ['reset', '--hard', `origin/${branch}`]);
  }
  return git(siteDir, ['rev-parse', '--short', 'HEAD']).stdout.trim();
}

/* 絵の控え（thumb）と静的ページ。どちらも BC のいつもの道具をそのまま使う */
export function buildSite(cfg, siteDir, onEvent = () => {}) {
  const py = pythonCmd(cfg);
  if (!py) throw new Error('Python（Pillow）が見つかりません。絵の控えを作れません');
  let r = spawnSync(py, [path.join('tools', 'make-thumbs.py')], { cwd: siteDir, encoding: 'utf8', timeout: 600000, windowsHide: true });
  if (r.status !== 0) throw new Error(`絵の控えに失敗：${(r.stderr || r.stdout || '').slice(-400)}`);
  onEvent('build', (r.stdout || '').trim() || '絵の控え：済み');
  for (const f of ['seed.js', 'sources.js']) {
    r = spawnSync(process.execPath, ['--check', path.join('docs', 'js', f)], { cwd: siteDir, encoding: 'utf8', windowsHide: true });
    if (r.status !== 0) throw new Error(`${f} の文法が壊れています：${(r.stderr || '').slice(-400)}`);
  }
  onEvent('build', '静的ページを書き出し中（数分かかります）');
  r = spawnSync(process.execPath, [path.join('tools', 'prerender.mjs'), '--light'], { cwd: siteDir, encoding: 'utf8', timeout: 1800000, windowsHide: true, env: { ...process.env, ...(cfg.chrome ? { CHROME: cfg.chrome } : {}) } });
  if (r.status !== 0) throw new Error(`静的ページの書き出しに失敗：${(r.stderr || r.stdout || '').trim().slice(-600)}`);
  const last = (r.stdout || '').trim().split(/\r?\n/).filter(Boolean).slice(-1)[0] || '';
  onEvent('build', `静的ページ：${last}`);
}

/* コミットして push。push を断られたら false（呼ぶ側が最新を取り直してやり直す） */
export function commitAndPush(cfg, siteDir, message) {
  const branch = cfg.branch || 'main';
  git(siteDir, ['add', '-A', 'docs']);
  const st = git(siteDir, ['status', '--porcelain', 'docs']).stdout.trim();
  if (!st) throw new Error('変わった所がありません');
  const msgFile = path.join(siteDir, '.git', 'GPT_PIPE_MSG');
  fs.writeFileSync(msgFile, message);
  git(siteDir, ['commit', '-q', '-F', msgFile]);
  const sha = git(siteDir, ['rev-parse', '--short', 'HEAD']).stdout.trim();
  if (cfg.publish === false || cfg.dryRun) return { pushed: false, sha, dryRun: true };
  const r = git(siteDir, ['push', 'origin', `HEAD:${branch}`], { allowFail: true, timeout: 600000 });
  if (r.status === 0) return { pushed: true, sha };
  const err = `${r.stderr || ''}${r.stdout || ''}`;
  if (/rejected|non-fast-forward|fetch first/i.test(err)) return { pushed: false, sha, retry: true };
  if (/403|denied|permission|authentication|could not read username/i.test(err)) throw new Error(`GitHub に断られました（先生のアカウントに書き込みの権限があるか、ログインしているか確かめてください）：${err.trim().slice(-300)}`);
  throw new Error(`push に失敗：${err.trim().slice(-400)}`);
}
