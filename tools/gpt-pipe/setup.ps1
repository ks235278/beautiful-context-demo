# gpt-pipe を先生のパソコンに入れる。PowerShell で一度だけ走らせる：
#   powershell -ExecutionPolicy Bypass -File C:\BC-GPT\app\tools\gpt-pipe\setup.ps1
# やること：必要なソフトを入れる → ChatGPT（Codex）にログイン → GitHub にログイン（先生のアカウント）
#          → config.json を作る → パソコンを立ち上げたら自動で動くように登録する
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $here

function Have($cmd) { return [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }
function Step($t) { Write-Host ''; Write-Host "== $t ==" -ForegroundColor Cyan }

Step '1. 必要なソフト（Node.js / Git / Python / Chrome）'
if (-not (Have node))   { winget install -e --id OpenJS.NodeJS.LTS --accept-source-agreements --accept-package-agreements }
if (-not (Have git))    { winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements }
if (-not (Have py))     { winget install -e --id Python.Python.3.12 --accept-source-agreements --accept-package-agreements }
if (-not (Test-Path 'C:\Program Files\Google\Chrome\Application\chrome.exe')) { winget install -e --id Google.Chrome --accept-source-agreements --accept-package-agreements }
$env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User')
py -m pip install --user --quiet pillow
node -v; git --version; py --version

Step '2. Codex CLI（先生の ChatGPT アカウントで GPT を使う入口）'
npm install -g @openai/codex
& codex login status | Out-Null
if ($LASTEXITCODE -ne 0) {
  Write-Host 'ブラウザが開きます。先生の ChatGPT アカウントでログインしてください。'
  codex login
  if ($LASTEXITCODE -ne 0) { Write-Host 'ブラウザが開かないときは：codex login --device-auth'; exit 1 }
}
codex login status

Step '3. GitHub（先生のアカウントで BC に push する）'
git config --global credential.helper manager
$cfgPath = Join-Path $here 'config.json'
if (Test-Path $cfgPath) { $cfg = Get-Content $cfgPath -Raw -Encoding UTF8 | ConvertFrom-Json } else { $cfg = [pscustomobject]@{} }
$name = Read-Host 'コミットに出す名前（先生の GitHub のユーザー名、例 mdkh）'
$mail = Read-Host 'GitHub のメールアドレス（GitHub の noreply アドレスでも可）'
$cfg | Add-Member -Force -NotePropertyName gitUser -NotePropertyValue ([pscustomobject]@{ name = $name; email = $mail })
($cfg | ConvertTo-Json -Depth 6) | Set-Content -Path $cfgPath -Encoding UTF8
Write-Host 'BC の写しを作り、書き込めるか確かめます（GitHub のログイン画面が出たら、先生のアカウントで）'
node -e "import('./lib/publish.mjs').then(m=>{const c=JSON.parse(require('fs').readFileSync('config.json','utf8').replace(/^[^{]*/,''));console.log(m.syncSite(c, require('path').join(process.cwd(),'state','site')))})"
git -C (Join-Path $here 'state\site') push --dry-run origin HEAD:refs/heads/gpt-pipe-check
if ($LASTEXITCODE -ne 0) { Write-Host 'GitHub に書き込めません。先生のアカウントが ks235278/beautiful-context-demo の Collaborator（Write）になっているか確かめてください。' -ForegroundColor Red; exit 1 }
Write-Host 'GitHub：書き込めます' -ForegroundColor Green

Step '4. BC の編集者の依頼を受ける合言葉'
# 合言葉はこのパソコンの config.json にだけ置く。BC（Supabase）には、その指紋（sha256）だけを運営が入れる
$cfg = Get-Content $cfgPath -Raw -Encoding UTF8 | ConvertFrom-Json
$tok = $null
if (($cfg.PSObject.Properties.Name -contains 'requests') -and $cfg.requests.token) { $tok = $cfg.requests.token }
if (-not $tok) {
  $bytes = New-Object byte[] 32
  [System.Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  $tok = 'bcp_' + ([Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_'))
  $cfg | Add-Member -Force -NotePropertyName requests -NotePropertyValue ([pscustomobject]@{ enabled = $true; token = $tok })
  ($cfg | ConvertTo-Json -Depth 6) | Set-Content -Path $cfgPath -Encoding UTF8
}
$sha = [System.Security.Cryptography.SHA256]::Create()
$hash = -join ($sha.ComputeHash([Text.Encoding]::UTF8.GetBytes($tok)) | ForEach-Object { $_.ToString('x2') })
$sql = "insert into private.pipe_tokens (token_hash, label) values ('$hash', '先生のパソコン') on conflict do nothing;"
New-Item -ItemType Directory -Force (Join-Path $here 'state') | Out-Null
Set-Content -Path (Join-Path $here 'state\pipe-token.sql') -Value $sql -Encoding UTF8
Write-Host '次の一行を BC の運営（CTO）に送ってください。合言葉そのものではなく指紋なので、送っても安全です（state\pipe-token.sql にも保存しました）：'
Write-Host $sql -ForegroundColor Yellow

Step '5. パソコンを立ち上げたら自動で動くように登録'
$node = (Get-Command node).Source
$action = New-ScheduledTaskAction -Execute $node -Argument "`"$here\run.mjs`"" -WorkingDirectory $here
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -RestartCount 99 -RestartInterval (New-TimeSpan -Minutes 5) -ExecutionTimeLimit (New-TimeSpan -Days 3650) -StartWhenAvailable
Register-ScheduledTask -TaskName 'BC-GPT-pipe' -Action $action -Trigger $trigger -Settings $settings -Description 'GPT が BC のつながりを作って載せる（gpt-pipe）' -Force | Out-Null
Write-Host '登録しました（タスク名 BC-GPT-pipe）。スリープ中は動かないので、電源設定で「スリープしない」にしてください。'

Step '6. 試しに一本'
$yes = Read-Host '今すぐ一本作って BC に載せてみますか？（y/n）'
if ($yes -eq 'y') { node run.mjs --once }
Start-ScheduledTask -TaskName 'BC-GPT-pipe'
Write-Host ''
Write-Host 'できました。記録は state\log に一日ずつ、BC の上に AI 編集者の名前でつながりが増えていきます。' -ForegroundColor Green
