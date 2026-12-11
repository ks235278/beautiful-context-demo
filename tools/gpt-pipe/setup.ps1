# gpt-pipe を、いまの Windows アカウントで動くようにする。何度走らせてもよい（済んでいるところは飛ばす）。管理者でなくてよい。
#   はじめてのアカウントでは、PowerShell に次の一行を貼る（プログラムを新しくしてから、このファイルを走らせる）：
#   irm https://raw.githubusercontent.com/ks235278/beautiful-context-demo/main/tools/gpt-pipe/join.ps1 | iex
# やること：必要なソフト → ChatGPT（Codex）にログイン →（お持ちなら）Claude にログイン → GitHub にログイン（先生のアカウント） → 合言葉
#          → ログオンしたら自動で動くように登録 → 動き出したか確かめる
# ログイン（ChatGPT・GitHub）と自動で動かす登録は、Windows のアカウントごとに要る。
# プログラムは、そのアカウントのフォルダ（%USERPROFILE%\BC-GPT）に入る。前のアカウントのフォルダ（C:\BC-GPT）からは、
# 名前・合言葉・これまで試した組だけを取り出す。プログラムも、ほかの設定も写さない（ほかのアカウントが変えられるものを動かさない）。
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $here

function Have($cmd) { return [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function Step($t) { Write-Host ''; Write-Host "== $t ==" -ForegroundColor Cyan }
function Update-BcPath { $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') + ';' + (Join-Path $env:APPDATA 'npm') }
# 外のプログラムを、途中で止まらずに走らせて、終了コードだけ見る（PowerShell 5.1 は、警告の文が出ただけで止まることがある）
function Test-Run([scriptblock]$b) { $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'; try { & $b 2>&1 | Out-Null; return ($LASTEXITCODE -eq 0) } catch { return $false } finally { $ErrorActionPreference = $old } }

Write-Host "BC のプログラムを、Windows のアカウント「$env:USERNAME」で動くようにします。" -ForegroundColor Green
Update-BcPath

# 前の形のプログラムが別のアカウントで動いたままだと、二つが同時に書いてしまう。一度再起動してもらう
$mine = (Get-Process -Id $PID).SessionId
$other = @(Get-Process -Name node -ErrorAction SilentlyContinue | Where-Object { $_.SessionId -ne $mine })
if ($other.Count -gt 0) {
  Write-Host ''
  Write-Host '前のアカウントで、BC のプログラムがまだ動いています。' -ForegroundColor Yellow
  Write-Host 'パソコンを一度「再起動」して、このアカウントでログインしてから、もう一度同じ一行を貼ってください。' -ForegroundColor Yellow
  exit 1
}

Step '1. 必要なソフト（Node.js / Git / Python / Chrome）'
if (-not (Have node)) { winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements }
if (-not (Have git))  { winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements }
Update-BcPath
# Python は、アカウントごとに入ることが多い。py が動かなければ、このアカウントに入れる
if (-not ((Have py) -and (Test-Run { py -c 'import sys' }))) { winget install -e --id Python.Python.3.12 --scope user --accept-source-agreements --accept-package-agreements }
if (-not (Test-Path 'C:\Program Files\Google\Chrome\Application\chrome.exe') -and -not (Test-Path "$env:LOCALAPPDATA\Google\Chrome\Application\chrome.exe")) { winget install -e --id Google.Chrome --accept-source-agreements --accept-package-agreements }
Update-BcPath
if (-not (Test-Run { py -c 'import PIL' })) { py -m pip install --user --quiet --disable-pip-version-check pillow }
if (-not (Test-Run { py -c 'import PIL' })) { Write-Host 'Python の準備ができませんでした。この画面をそのまま CTO に送ってください。' -ForegroundColor Red; exit 1 }
node -v; git --version; py --version

Step '2. ChatGPT（先生のアカウントで GPT を使う入口：Codex CLI）'
New-Item -ItemType Directory -Force (Join-Path $env:APPDATA 'npm') | Out-Null   # 新しいアカウントではこのフォルダが無く、npm が止まる
$codex = Join-Path $env:APPDATA 'npm\codex.cmd'
if (-not (Test-Path $codex) -and -not (Have 'codex.cmd')) { npm.cmd install -g '@openai/codex' }
if (-not (Test-Path $codex)) { $codex = 'codex.cmd' }
if (-not (Test-Run { & $codex login status })) {
  Write-Host 'ブラウザが開きます。先生の ChatGPT のアカウントでログインしてください（ログインが終わったら、この画面に戻ります）。' -ForegroundColor Yellow
  & $codex login
  if (-not (Test-Run { & $codex login status })) { Write-Host 'ChatGPT のログインが終わっていません。もう一度同じ一行を貼ると、ここから続けられます。' -ForegroundColor Red; exit 1 }
}
Write-Host 'ChatGPT：ログインできています' -ForegroundColor Green

Step '2の2. Claude（ChatGPT の利用枠が尽きたときの代わり。なくてもよい）'
# 使うのは、このパソコンを使う本人の Claude の契約だけ（ログインの貸し借りは、Claude の利用規約で禁じられている）。API の鍵は使わない（lib/claude.mjs）
$claude = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
if (-not (Test-Path $claude)) { $c = Get-Command claude.exe -ErrorAction SilentlyContinue; if ($c) { $claude = $c.Source } }
if ((Test-Path $claude) -and (Test-Run { & $claude auth status })) { Write-Host 'Claude：ログインできています' -ForegroundColor Green }
else {
  Write-Host 'ChatGPT の枠が尽きたとき、先生ご自身の Claude の有料プラン（Pro など）に代わりに書かせることができます。' -ForegroundColor Yellow
  $yes = Read-Host 'いま用意しますか？（用意する = y ／ しない = そのまま Enter。あとから同じ一行を貼っても用意できます）'
  if ($yes -match '^[yYｙＹ]') {
    if (-not (Test-Path $claude)) {
      powershell -NoProfile -ExecutionPolicy Bypass -Command 'irm https://claude.ai/install.ps1 | iex'
      $claude = Join-Path $env:USERPROFILE '.local\bin\claude.exe'
    }
    if (Test-Path $claude) {
      Write-Host 'ブラウザが開きます。先生ご自身の Claude のアカウントでログインしてください。' -ForegroundColor Yellow
      $old = $ErrorActionPreference; $ErrorActionPreference = 'Continue'
      & $claude auth login
      $ErrorActionPreference = $old
    }
    if ((Test-Path $claude) -and (Test-Run { & $claude auth status })) { Write-Host 'Claude：ログインできています' -ForegroundColor Green }
    else { Write-Host 'Claude の用意はできませんでした。ChatGPT だけで続けます（あとからでも用意できます）。' -ForegroundColor Yellow }
  } else { Write-Host 'ChatGPT だけで続けます。' }
}

# 前のアカウントからの引き継ぎ（まだ無いときだけ）。ほかのアカウントも書き換えられる場所なので、ファイルごとは写さない。
# 要る三つ（コミットの名前・メール・合言葉）だけを、形を確かめてから取り出す。プログラムの場所などの設定は読まない
$oldDir = 'C:\BC-GPT\app\tools\gpt-pipe'
if ($here -ne $oldDir) {
  New-Item -ItemType Directory -Force (Join-Path $here 'state') | Out-Null
  $to = Join-Path $here 'config.json'; $from = Join-Path $oldDir 'config.json'
  if (-not (Test-Path $to) -and (Test-Path $from)) {
    try {
      $o = Get-Content $from -Raw -Encoding UTF8 | ConvertFrom-Json
      $n = [pscustomobject]@{}
      $gn = [string]$o.gitUser.name; $ge = [string]$o.gitUser.email; $tk = [string]$o.requests.token
      if ($gn -match '^[A-Za-z0-9][A-Za-z0-9-]{0,38}$' -and $ge -match '^[^\s@"'']{1,64}@[A-Za-z0-9.-]{3,100}$') { $n | Add-Member -NotePropertyName gitUser -NotePropertyValue ([pscustomobject]@{ name = $gn; email = $ge }) }
      if ($tk -match '^bcp_[A-Za-z0-9_-]{40,60}$') { $n | Add-Member -NotePropertyName requests -NotePropertyValue ([pscustomobject]@{ enabled = $true; token = $tk }) }
      ($n | ConvertTo-Json -Depth 6) | Set-Content -Path $to -Encoding UTF8
      Write-Host '前のアカウントから、名前と合言葉を引き継ぎました'
    } catch { Write-Host '前のアカウントの設定は引き継げませんでした（ここから新しく作ります）' }
  }
  # これまで試した組（同じ組を二度書かないため）。文字のデータとしてだけ使い、動かすものは入っていない
  $to = Join-Path $here 'state\history.json'; $from = Join-Path $oldDir 'state\history.json'
  if (-not (Test-Path $to) -and (Test-Path $from)) {
    node -e "const fs=require('fs');const[f,t]=process.argv.slice(1);const s=(v,n)=>typeof v==='string'?v.slice(0,n):'';const h=JSON.parse(fs.readFileSync(f,'utf8')).slice(0,6000).map(j=>({id:s(j.id,40),a:s(j.a,200),b:s(j.b,200),aSlug:s(j.aSlug,80),bSlug:s(j.bSlug,80),pairKey:s(j.pairKey,300),editor:s(j.editor,40),status:s(j.status,20),code:s(j.code,20),startedAt:s(j.startedAt,30),finishedAt:s(j.finishedAt,30)}));fs.writeFileSync(t,JSON.stringify(h,null,1));console.log('これまで試した組を引き継ぎました：'+h.length+' 件')" $from $to
  }
}

Step '3. GitHub（先生のアカウントで BC に載せる）'
git config --global credential.helper manager
$cfgPath = Join-Path $here 'config.json'
if (Test-Path $cfgPath) { $cfg = Get-Content $cfgPath -Raw -Encoding UTF8 | ConvertFrom-Json } else { $cfg = [pscustomobject]@{} }
if (-not (($cfg.PSObject.Properties.Name -contains 'gitUser') -and $cfg.gitUser.name -and $cfg.gitUser.email)) {
  $name = Read-Host 'コミットに出す名前（先生の GitHub のユーザー名、例 mdkh）'
  $mail = Read-Host 'GitHub のメールアドレス（GitHub の noreply アドレスでも可）'
  $cfg | Add-Member -Force -NotePropertyName gitUser -NotePropertyValue ([pscustomobject]@{ name = $name; email = $mail })
  ($cfg | ConvertTo-Json -Depth 6) | Set-Content -Path $cfgPath -Encoding UTF8
}
Write-Host 'BC の写しを新しくして、書き込めるか確かめます（GitHub のログイン画面が出たら、先生のアカウントで入ってください）' -ForegroundColor Yellow
node -e "import('./lib/publish.mjs').then(m=>{const c=JSON.parse(require('fs').readFileSync('config.json','utf8').replace(/^[^{]*/,''));console.log(m.syncSite(c, require('path').join(process.cwd(),'state','site')))}).catch(e=>{console.error(e.message);process.exit(1)})"
if ($LASTEXITCODE -ne 0) { Write-Host 'BC の写しを作れませんでした。この画面をそのまま CTO に送ってください。' -ForegroundColor Red; exit 1 }
$push = Test-Run { git -C (Join-Path $here 'state\site') push --dry-run origin HEAD:refs/heads/gpt-pipe-check }
if (-not $push) { Write-Host 'GitHub に書き込めません。ログインしたのが先生のアカウント（mdkh）か確かめて、もう一度同じ一行を貼ってください。だめなら、この画面をそのまま CTO に送ってください。' -ForegroundColor Red; exit 1 }
Write-Host 'GitHub：書き込めます' -ForegroundColor Green

Step '4. BC の編集者の依頼を受ける合言葉'
# 合言葉はこのパソコンの config.json にだけ置く。BC（Supabase）には、その指紋（sha256）だけを運営が入れる
$cfg = Get-Content $cfgPath -Raw -Encoding UTF8 | ConvertFrom-Json
$tok = $null
if (($cfg.PSObject.Properties.Name -contains 'requests') -and $cfg.requests.token) { $tok = $cfg.requests.token }
if ($tok) { Write-Host '前に作ったものを、そのまま使います' }
else {
  $bytes = New-Object byte[] 32
  [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  $tok = 'bcp_' + ([Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_'))
  $cfg | Add-Member -Force -NotePropertyName requests -NotePropertyValue ([pscustomobject]@{ enabled = $true; token = $tok })
  ($cfg | ConvertTo-Json -Depth 6) | Set-Content -Path $cfgPath -Encoding UTF8
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $hash = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($tok)) | ForEach-Object { $_.ToString('x2') })
  $sql = "insert into private.pipe_tokens (token_hash, label) values ('$hash', '先生のパソコン（$env:USERNAME）') on conflict do nothing;"
  New-Item -ItemType Directory -Force (Join-Path $here 'state') | Out-Null
  Set-Content -Path (Join-Path $here 'state\pipe-token.sql') -Value $sql -Encoding UTF8
  Write-Host '次の一行を BC の運営（CTO）に送ってください。合言葉そのものではなく指紋なので、送っても安全です（state\pipe-token.sql にも保存しました）：'
  Write-Host $sql -ForegroundColor Yellow
}

Step '5. ログオンしたら自動で動くように登録'
node run.mjs --check
if ($LASTEXITCODE -ne 0) { Write-Host 'プログラムの確かめに通りませんでした。この画面をそのまま CTO に送ってください。' -ForegroundColor Red; exit 1 }
# 窓を出さずに動かす（窓があると、うっかり閉じて止めてしまう）
$node = (Get-Command node).Source
$exe = "$env:SystemRoot\System32\conhost.exe"
$argline = "--headless `"$node`" `"$here\run.mjs`""
$task = "BC-GPT-pipe ($env:USERNAME)"
$how = ''
try {
  $me = "$env:USERDOMAIN\$env:USERNAME"
  $action = New-ScheduledTaskAction -Execute $exe -Argument $argline -WorkingDirectory $here
  $trigger = New-ScheduledTaskTrigger -AtLogOn -User $me
  $settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 99 -RestartInterval (New-TimeSpan -Minutes 5) -ExecutionTimeLimit (New-TimeSpan -Seconds 0) -MultipleInstances IgnoreNew -StartWhenAvailable
  $principal = New-ScheduledTaskPrincipal -UserId $me -LogonType Interactive -RunLevel Limited
  Register-ScheduledTask -TaskName $task -Action $action -Trigger $trigger -Settings $settings -Principal $principal -Description 'GPT が BC のつながりを作って載せる（gpt-pipe）' -Force | Out-Null
  $how = 'task'
} catch {
  # 管理者でないアカウントでは、タスクの登録を断られることがある。そのときは「スタートアップ」に置く（働きは同じ）
  $lnk = Join-Path ([Environment]::GetFolderPath('Startup')) 'BC-GPT-pipe.lnk'
  $s = (New-Object -ComObject WScript.Shell).CreateShortcut($lnk)
  $s.TargetPath = $exe; $s.Arguments = $argline; $s.WorkingDirectory = "$here"; $s.WindowStyle = 7
  $s.Save()
  $how = 'startup'
}
Write-Host "登録しました（$(if ($how -eq 'task') { "タスク名 $task" } else { 'スタートアップ' })）。"
# 電源につないでいるあいだは眠らせない（眠ると、そのあいだ一本も出ない）。画面は消えてよい
powercfg /change standby-timeout-ac 0
powercfg /change hibernate-timeout-ac 0
Write-Host '電源につないでいるあいだは、スリープしないようにしました（画面は消えても大丈夫です）。'

Step '6. 動き出したか確かめる'
$log = Join-Path $here ("state\log\" + (Get-Date -Format 'yyyy-MM') + '.txt')
$before = 0; if (Test-Path $log) { $before = @(Get-Content $log -Encoding UTF8).Count }
$running = @(Get-CimInstance Win32_Process -Filter "Name='node.exe'" | Where-Object { $_.CommandLine -like "*$here*run.mjs*" })
if ($running.Count -eq 0) {
  if ($how -eq 'task') { Start-ScheduledTask -TaskName $task } else { Start-Process -FilePath $exe -ArgumentList $argline -WorkingDirectory $here -WindowStyle Hidden }
}
$ok = $running.Count -gt 0
for ($i = 0; $i -lt 30 -and -not $ok; $i++) {
  Start-Sleep -Seconds 2
  if (Test-Path $log) { $ok = [bool](@(Get-Content $log -Encoding UTF8) | Select-Object -Skip $before | Select-String 'gpt-pipe を始めた') }
}
Write-Host ''
if ($ok) {
  Write-Host 'できました！ これからは、このアカウントでログインしているあいだ、自動で BC につながりが増えていきます。' -ForegroundColor Green
  Write-Host 'この窓は閉じて大丈夫です。パソコンは、電源につないで、つけたままにしてください。' -ForegroundColor Green
} else {
  Write-Host '登録はできましたが、動き出したのを確かめられませんでした。この画面をそのまま CTO に送ってください。' -ForegroundColor Yellow
  exit 1
}
