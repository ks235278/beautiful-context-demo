# gpt-pipe : install the BC program for the current Windows account (no administrator rights needed).
# Paste this one line into PowerShell:
#   irm https://raw.githubusercontent.com/ks235278/beautiful-context-demo/main/tools/gpt-pipe/join.ps1 | iex
# (This file stays in ASCII: PowerShell 5.1 may garble other characters when it is piped into iex.
#  Everything the reader sees is printed by setup.ps1, which is saved with a BOM.)
$ErrorActionPreference = 'Stop'
function Update-BcPath { $env:Path = [Environment]::GetEnvironmentVariable('Path', 'Machine') + ';' + [Environment]::GetEnvironmentVariable('Path', 'User') + ';' + (Join-Path $env:APPDATA 'npm') }
Update-BcPath
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  winget install -e --id Git.Git --accept-source-agreements --accept-package-agreements
  Update-BcPath
}
$repo = 'https://github.com/ks235278/beautiful-context-demo.git'

# The program lives inside this account's own folder, so no other account on this PC can change the code it runs.
$base = Join-Path $env:USERPROFILE 'BC-GPT'
New-Item -ItemType Directory -Force $base | Out-Null
$app = Join-Path $base 'app'

if (Test-Path (Join-Path $app '.git')) {
  git -C $app fetch -q origin main
  if ($LASTEXITCODE -ne 0) { throw 'git fetch failed. Check the internet connection.' }
  git -C $app merge -q --ff-only origin/main
  if ($LASTEXITCODE -ne 0) { throw 'Could not update the program. Please send this whole window to the CTO.' }
} else {
  git clone $repo $app
  if ($LASTEXITCODE -ne 0) { throw 'git clone failed. Check the internet connection.' }
}
# One line so that Claude, opened in this folder, reads the hand-over note.
$note = Join-Path $base 'CLAUDE.md'
if (-not (Test-Path $note)) { Set-Content -Path $note -Value '@app/tools/gpt-pipe/HANDOFF-CLAUDE.md' -Encoding ASCII }
powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $app 'tools\gpt-pipe\setup.ps1')
