// 一台のパソコンで gpt-pipe が二つ動かないようにする札と、プログラムを自分で新しくする仕組み。
//
// 札（state/lock.json）：自動の登録が二つになったり、手でもう一つ動かしたりしても、書くのは一つだけ。
//   持っている方は 30 秒ごとに時刻を書き直す。持ち主のプロセスがもういない・パソコンを立ち上げ直した・45 分書き直されない、
//   のどれかなら、待っている方が引き継ぐ（静的ページの書き出し中は何分も書き直せないので、時刻だけでは決めない）。
// 新しくする：20 分ごとに BC のリポジトリを見て、tools が変わっていれば取り込み、試験（run.mjs --check）に通ったら動かし直す。
//   通らなければ元の版に戻し、その版は二度と試さない。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { spawnSync } from 'node:child_process';

const STALE = 45 * 60000;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
/* そのプロセスが生きているか。触れない（EPERM）と返るのは、ほかの人のもので、生きている */
const alive = (pid) => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };
const bootedAt = () => Date.now() - os.uptime() * 1000;
const read = (f) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return null; } };

export function lock(file, { stale = STALE, beat = 30000 } = {}) {
  const me = randomUUID();
  const write = () => { try { fs.writeFileSync(file, JSON.stringify({ id: me, user: os.userInfo().username, pid: process.pid, at: Date.now() })); return true; } catch { return false; } };
  const holder = () => { const h = read(file); return h && h.id !== me && Date.now() - h.at < stale && h.at > bootedAt() && alive(h.pid) ? h : null; };
  let timer = null;
  return {
    holder,
    mine: () => read(file)?.id === me,
    async take() {
      if (holder()) return false;
      if (!write()) throw new Error(`記録の置き場に書けません：${file}`);
      await sleep(400);                                 // 同じ瞬間にもう一つが書いていたら、あとから書いた方が持つ
      if (read(file)?.id !== me) return false;
      clearInterval(timer);
      timer = setInterval(() => { const h = read(file); if (!h || h.id === me) write(); }, beat);
      timer.unref();
      return true;
    },
    release() { clearInterval(timer); if (read(file)?.id === me) fs.rmSync(file, { force: true }); }
  };
}

const git = (app, args, timeout = 180000) => spawnSync('git', args, { cwd: app, encoding: 'utf8', timeout, windowsHide: true });

/* 戻り値：'updated'（動かし直す）／'same'／理由の文 */
export function selfUpdate({ app, branch = 'main', skipFile, entry }) {
  if (!fs.existsSync(path.join(app, '.git'))) return 'same';
  let r = git(app, ['fetch', '-q', 'origin', branch]);
  if (r.status !== 0) return `新しい版を見に行けない：${(r.stderr || '').trim().slice(-200)}`;
  const tree = (rev) => git(app, ['rev-parse', `${rev}:tools`]).stdout.trim();
  const want = tree('FETCH_HEAD'), old = git(app, ['rev-parse', 'HEAD']).stdout.trim();
  if (!want || want === tree('HEAD') || read(skipFile)?.tree === want) return 'same';
  const skip = (why) => { fs.writeFileSync(skipFile, JSON.stringify({ tree: want, why, at: new Date().toISOString() })); return why; };
  r = git(app, ['merge', '-q', '--ff-only', 'FETCH_HEAD']);
  if (r.status !== 0) return skip(`新しい版を取り込めない（手元で変えたファイルとぶつかった）：${(r.stderr || '').trim().slice(-300)}`);
  const c = spawnSync(process.execPath, [entry, '--check'], { cwd: path.dirname(entry), encoding: 'utf8', timeout: 180000, windowsHide: true });
  if (c.status === 0) return 'updated';
  git(app, ['reset', '-q', '--keep', old]);
  return skip(`新しい版が試験に通らないので、元の版に戻した：${(c.stderr || c.stdout || '').trim().slice(-300)}`);
}
