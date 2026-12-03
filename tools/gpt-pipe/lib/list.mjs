// 先生の一覧（2026.11.23 の形）から、つながりを作る組を取り出す。
//   ＜タイタニック号つながり＞      … 組の見出し（路線名の候補になる）
//   タイタニック号                  … 見出しの下の項目。隣どうしを一組にする
//   映画『タイタニック』
//   細野正文 × 細野晴臣             … 「×」で書いた行は、その二つを一組にする
export function parseList(text) {
  const pairs = [];
  let route = '', items = [];
  const flush = () => {
    for (let i = 0; i + 1 < items.length; i++) pairs.push({ a: items[i], b: items[i + 1], route });
    items = [];
  };
  for (let line of String(text || '').split(/\r?\n/)) {
    line = line.trim();
    if (!line) continue;
    const head = line.match(/^[＜<〈《【［\[](.+?)[＞>〉》】］\]]\s*$/);
    if (head) { flush(); route = head[1].replace(/\s*つながり\s*$/, '').trim(); continue; }
    line = line.replace(/^(?:[・\-*•●○◯◆■□▶︎→]|\d+[.．、)）]|[０-９]+[.．、)）])\s*/, '').trim();
    if (!line) continue;
    const two = line.split(/\s*[×✕✖]\s*|\s+[xX]\s+/);
    if (two.length === 2 && two[0] && two[1]) { pairs.push({ a: two[0].trim(), b: two[1].trim(), route }); continue; }
    items.push(line);
  }
  flush();
  return pairs;
}
