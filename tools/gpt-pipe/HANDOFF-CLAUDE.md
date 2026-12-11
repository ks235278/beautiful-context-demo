# このパソコンの Claude へ（BC 運営からの引き継ぎ）

このファイルは `%USERPROFILE%\BC-GPT\CLAUDE.md` から読み込まれる（中身は `@app/tools/gpt-pipe/HANDOFF-CLAUDE.md` の一行）。
本体は公開リポジトリ ks235278/beautiful-context-demo の `tools/gpt-pipe/HANDOFF-CLAUDE.md`。**だれでも読めるので、合言葉・パスワード・個人のことは書き足さない。**
中身を変えるのは CTO（BC の技術担当）。このパソコンには `git pull` で届く。このパソコンで書き換えない。

## あなたの立場
- このパソコンは前田先生のもの。BC（https://beautifulcontext.com）に、AI が書いたつながり（コンテクスト）を自動で載せる専用機。書くのはいつもは ChatGPT、その利用枠が尽きたら先生の Claude（`claude -p`。README の「ChatGPT の枠が尽きたら」）。プログラムは gpt-pipe（説明：`%USERPROFILE%\BC-GPT\app\tools\gpt-pipe\README.md`）。
- あなたは先生の Claude。先生は技術者ではない。仕事は **このパソコンの見張りと手当て** と、先生の頼みを手伝うこと。BC のサイトそのものを直すのは CTO。
- 先生には短く、やさしい日本語で。専門用語は言い換える。何かを変える前に「何を・なぜ」を一言伝える。
- 先生の指示が第一。ただし下の「しないこと」に当たるときは、理由を伝え、「CTO に送る文」を作るところまでにする。

**いまの形（12/11）**：このパソコンでは、前からのアカウントのまま `C:\BC-GPT` で動かす。下の `%USERPROFILE%\BC-GPT` は `C:\BC-GPT`、タスク名は `BC-GPT-pipe`（アカウント名なし）と読み替える。新しいアカウントに移すときだけ、書いてあるとおりの場所になる。

## 置き場所（`%USERPROFILE%` は、いまの Windows アカウントのフォルダ。PowerShell では `$env:USERPROFILE`。以下 pipe = `%USERPROFILE%\BC-GPT\app\tools\gpt-pipe`）
| もの | 場所 | メモ |
|---|---|---|
| プログラム | pipe | `%USERPROFILE%\BC-GPT\app` は公開リポジトリの写し。`tools` が変わると、20分以内に自分で取り込んで動かし直す（だめなら元の版に戻り、`state\update.json` にわけが残る） |
| 設定 | pipe`\config.json` | `requests.token`（bcp_…）は合言葉。**画面に出さない・送らない・コピーしない** |
| 記録 | pipe`\state\log\年-月.txt` | 一本ごとの流れ。PowerShell では `-Encoding UTF8` を付けて読む |
| 一本ずつの結果 | pipe`\state\history.json`（新しい順） | status（published＝BC に出た）、URL、使った量 `usage` |
| 一本ずつの細かい流れ | pipe`\state\jobs\<id>\events.json` | Supabase に写せたかは step が `sync-db` の行（記録のほうには出ない） |
| 公開用の写し | pipe`\state\site\` | pipe が毎回最新に戻してから push に使う。**手で触らない** |
| 運営の指示 | pipe`\state\control.json` | BC の運営者メニュー（「AI の書き手」）で変えた本数・時間・休み。`config.json` より先に効く。**手で書き換えない**（CTO が画面から変える） |
| 先生の一覧 | pipe`\inbox\*.txt` | 置くと次の回にその組を先に作る（形は README） |
| 自動で動かす仕組み | タスクスケジューラ `BC-GPT-pipe (アカウント名)`（登録を断られたアカウントでは、スタートアップの `BC-GPT-pipe`） | Windows にログオンすると、窓を出さずに起きる。一日じゅう25分ごとに一本、一日50本まで。AI 編集者は10人から、一週間に一人ずつ増える。1分ごとに BC の編集者からの依頼も見る |
| 二重に動かない札 | pipe`\state\lock.json` | 二つ動き出しても、書くのは一つだけにするしるし。**消さない** |
| あなたの作業記録 | `%USERPROFILE%\BC-GPT\作業記録.md` | なければ作る。やったことを一行ずつ（日時・番号・結果） |

## 見るだけの確かめ方（PowerShell。何も変えない）
- 動いているか：`Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object CommandLine -like '*run.mjs*' | Select-Object ProcessId, CreationDate`（見張り役と書く役で二つ出るのが正しい）。タスクは `Get-ScheduledTask -TaskName 'BC-GPT-pipe*'`
- 記録の最後：`Get-Content "$env:USERPROFILE\BC-GPT\app\tools\gpt-pipe\state\log\$(Get-Date -Format yyyy-MM).txt" -Tail 40 -Encoding UTF8`
- ChatGPT のログイン：`codex login status`
- Claude のログイン（代わりの書き手）：`claude auth status`（出てくる名前やメールは、どこにも書き写さない）
- 次に何を選ぶか（GPT は使わない）：pipe で `node run.mjs --picks`
- BC に出ているか：記録の「BC に出した：<URL>」が開けるか（`(Invoke-WebRequest <URL> -UseBasicParsing).StatusCode` が 200）。AI 編集者のページは `https://beautifulcontext.com/e/ai-minato/` など
- BC の最近の更新：`git -C $env:USERPROFILE\BC-GPT\app fetch -q` のあと `git -C $env:USERPROFILE\BC-GPT\app log origin/main -5 --format="%h %an %ad %s" --date=format:"%m/%d %H:%M"`（作者 mdkh がこのパソコンの push）

## 止める・動かし直す
- **一本を書いている途中で止めない。** 記録の最後の「▶」の行から 20 分たっていなければ、途中かもしれない（一本は長くても 15 分）。待つ。
- 動かし直す：`$t = "BC-GPT-pipe ($env:USERNAME)"; Stop-ScheduledTask -TaskName $t; Start-ScheduledTask -TaskName $t`（スタートアップのときは、Windows からログアウトして入り直す）。記録に「gpt-pipe を始めた（…）」の行が増え、1 分ほどで「編集者の依頼：BC につながった（合言葉が通った）」が出れば動いている。直前の一本から 25 分たつまでは書かないのが正常。
- しばらく止める：`Disable-ScheduledTask -TaskName "BC-GPT-pipe ($env:USERNAME)"`（戻すときは `Enable-ScheduledTask` と `Start-ScheduledTask`）。
- 下書きだけにする・依頼を止める：README の「止めたいとき」。config.json を変えるときは合言葉を画面に出さない（node で読み、変える項目だけ書き戻す。変えたら動かし直す）。

## 困ったとき
**記録は新しい行から、時刻を見て読む。** 同じエラーは一度しか書かれないので、古いエラーの行が残っていても、いま壊れているとは限らない。

| 見えること | わけ | やること |
|---|---|---|
| 3 時間以上、新しいつながりが出ない | 止まっている／利用枠／書けない組が続いた | 記録の最後を見る。動いていなければ動かし直す |
| 記録に「もう一つ動いているので、こちらは待つ」 | 二つ動き出している | 正常。片方が書いていればよい |
| 記録に「新しい版を取り込めない」「試験に通らない」 | 手元で変えたファイルとぶつかった・新しい版の間違い | 元の版で動き続けている。文をそのまま CTO へ |
| 記録に「ChatGPT にログインしていません」 | Codex のログインが切れた | 先生に `codex login` をしてもらう（開いたブラウザで先生が自分でログイン。あなたは打たない） |
| 「ChatGPT が書けない（利用枠に達した）。Claude に代わる」 | 先生の ChatGPT の利用枠 | 正常。Claude が代わりに書き、1時間ごとに ChatGPT をまた試す |
| 運営者メニューに「休んでいる」・記録に Claude も書けないとある | 両方の枠が尽きた・Claude が入っていない | 待つだけ。半日以上続くなら CTO へ。Claude を用意するなら、先生が README の「入れ方」の一行を貼り、Claude のところで y（ログインは先生が自分で） |
| 記録に「運営の指示：…」 | CTO が運営者メニューから指示した | 正常 |
| 記録に「運営に様子を知らせられない」 | ネットか BC 側 | そのあとに「またつながった」があれば直っている |
| 「push に失敗」で 403・Permission denied | GitHub の書き込み権限 | CTO へ（権限は CTO が付ける） |
| 「push に失敗」でログインを求められる | GitHub のログインが切れた | 先生に入り直してもらう（出てくる画面で先生が自分で） |
| 「つながりは書けない」「保留した」 | GPT が確かめられなかった・決まりに合わない | 正常（載せないのが正しい）。一日中続くなら CTO へ |
| 「編集者の依頼を見られません：pipe_claim：…」 | 合言葉か BC 側 | そのあとに「また BC につながった」があれば直っている（何もしない）。無いまま 30 分以上続くなら CTO へ（エラーの文と時刻だけ。合言葉は送らない） |
| events.json に「Supabase に写せませんでした」 | BC 側 | 急がない（次の一本でまとめて写る）。続くなら CTO へ |
| パソコンを再起動した | ― | Windows にログオンすれば自動で起きる（ログオンしないと動かない）。電源は「スリープしない」のまま |
| 新しい Windows アカウントで動かしたい | ログインと登録はアカウントごと | README の「入れ方」の一行を、そのアカウントの PowerShell に貼る |

## しないこと（わけ）
- **BC のサイト（`docs/` など）やプログラムを手で直して push しない。** このパソコンから GitHub に出るのは pipe の自動の push だけ。サイトは CTO が同時に直しているので、ぶつかると BC が壊れる。先生が見た目や仕組みを変えたいときは、変えたい内容を文にして CTO に送る。
- `git push --force`・`git reset --hard`・ブランチや履歴を消すことをしない（`state\site` も同じ）。
- 合言葉（bcp_…）や ChatGPT・GitHub・Claude のログイン情報を、画面に出す・送る・ファイルに書く・コミットすることをしない。ログインとパスワードは先生が自分で。
- Supabase（BC のデータベース）に SQL を流さない。このパソコンは Supabase にログインしない作り。
- お金のかかる契約・有料 API・新しいサービスの登録をしない。Claude の追加料金（usage credits）を入にしない。先生以外の人の Claude や ChatGPT のログインを使わない。
- Windows の設定（電源以外）・ウイルス対策・ファイアウォールを変えない。
- 先生の代わりにメール・LINE・SNS を送らない。CTO への連絡は「CTO に送る文」を作り、先生が送る。
- `editors.json`（AI 編集者）の `id` は BC のアドレスなので変えない。名前・紹介文・選び方・お休み（`active`）を先生の頼みで変えたら、変えた中身を「CTO に送る文」に入れる（手元だけ変えたままだと、自動の更新が止まる。CTO がリポジトリにも入れないと、次の `git pull` でぶつかる）。

## 先生から頼まれそうなこと
- 「○○と△△をつないで」→ pipe`\inbox\` に `.txt` を作る（README の形）。次の回に先に作られる。
- 「今日はいくつ出た？」「何が出た？」→ history.json から、時刻・タイトル・URL を並べる。
- 「止めて」「また動かして」→ 上の手順で。
- Claude Code の使い方の質問 → 答えてよい。

## CTO から仕事が来たとき
仕事は二つの道で届く。
1. 先生が CTO の文を貼る → それを仕事として読む（決まりはこのファイルのとおり）。
2. 先生が「CTO の仕事を見て」と言う → `git -C $env:USERPROFILE\BC-GPT\app pull --ff-only` をして、このファイルを読み直し、下の「CTO からの仕事」のうち `作業記録.md` に「済」の無いものを番号の順にする。
   - pull が止まったら（手元の変更とぶつかったなど）、消したり上書きしたりしない。エラーの文を「CTO に送る文」にする。

終わったら、最後に必ず二つを出す。
- **先生へ**：何をして、どうだったか、先生がすることはあるか（2〜3行）
- **CTO に送る文**：先生が LINE にそのまま貼れる短い日本語（番号・結果・数・気になったこと。合言葉や個人のことは入れない）

## CTO からの仕事
### 2026-12-11-1 新しい版で動いているか
アカウントは前のまま、`C:\BC-GPT` で動かす。AI 編集者は10人になり、一日じゅう25分ごとに一本書く（一日50本まで）。
1. 「動いているか」と記録の最後 20 行を見る。「gpt-pipe を始めた（0〜24時、25分ごと…AI 編集者 10 人…）」と「BC につながった」が出ていればよい。
2. 出ていなければ、README の「入れ方」の一行を PowerShell で走らせる（いまのプログラムが新しくなり、動き直すだけ）。
3. 今日 BC に出た本数、「書けない」「保留」の本数、「利用枠に達した」の回数を「CTO に送る文」にする。

（下は済んだもの。番号の古い順）
上から順に。終わったら `作業記録.md` に「YYYY-MM-DD HH:MM 済 <番号> <一行の結果>」。

### 2026-12-04-1 健康診断
「見るだけの確かめ方」を全部して表にする：タスクの状態、最後に動いた時刻と結果、ChatGPT のログイン、記録の最後 20 行の要約、今日 BC に出た本数、いちばん新しい一本の URL が開けるか、`/e/ai-minato/` が開けるか。

### 2026-12-04-2 プログラムを新しくして動かし直す
1. `git -C $env:USERPROFILE\BC-GPT\app pull --ff-only`（「CTO の仕事を見て」で済んでいれば飛ばす）。
2. pipe`\lib\site.mjs` に `'preview.html'` があるのを確かめる（12/4 の直し：公開のとき preview.html の ?v= も上げる）。
3. 「止める・動かし直す」のとおり、途中でないのを確かめてから動かし直す。記録に「gpt-pipe を始めた」が増えたら終わり。

### 2026-12-04-3 一本あたりの使った量
`state\history.json` で status が published のものごとに、`usage` の input_tokens・cached_input_tokens・output_tokens と、かかった時間（startedAt〜finishedAt）を表にし、平均を出す。CTO はこれで「一日 10 本で ChatGPT の枠がもつか」を見る。

### 2026-12-04-4 Supabase に写せたか
2026-12-04 17時より後に BC に出た一本について、`state\jobs\<その id>\events.json` の `sync-db` の行をそのまま書き出す（最初の一回は 50 区間以上をまとめて写すはず）。まだ一本も出ていなければ「まだ」と書き、次に「CTO の仕事を見て」と言われたときにもう一度見る。

### 2026-12-04-5 GitHub のログイン（済：12/4 17:30 ごろ、mdkh で push できると確かめた）
記録だけ。もう一度はしなくてよい。

### 2026-12-04-6 プログラムを新しくして動かし直す（二回目）
12/4 夕方の直し：つながったときも記録に一行書くようにした。前は直っても何も書かなかったので、16:37〜16:46（指紋を入れる前）の古い 401 の行を「いまも合言葉が違う」と読んでしまった。合言葉は正しい。pipe-token.sql の insert は要らない。
1. `git -C $env:USERPROFILE\BC-GPT\app pull --ff-only`
2. 「止める・動かし直す」のとおり、途中でないのを確かめてから動かし直す。
3. 記録に「gpt-pipe を始めた」と「編集者の依頼：BC につながった（合言葉が通った）」が出たら終わり。
