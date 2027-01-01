# Video Studio installer for Windows 10/11 with an NVIDIA card. Safe to run again.
# Usage: install.ps1 [-Wan]     -Wan also downloads the Wan 2.2 video models.
param([switch]$Wan)
$ErrorActionPreference = 'Stop'
$Root = Split-Path -Parent $PSScriptRoot
$ComfyCommit = '507b58302b1a4c466d64be50aca5173c88c30da6'
$IpCommit = 'a0f451a5113cf9becb0847b92884cb10cbdec0ef'

function Step($text) { Write-Host ''; Write-Host "== $text" -ForegroundColor Cyan }
function Invoke-Tool {
    # Runs a program and stops the installer if it fails.
    $exe = $args[0]
    $rest = @($args | Select-Object -Skip 1)
    & $exe @rest
    if ($LASTEXITCODE -ne 0) { throw "$exe failed (code $LASTEXITCODE)." }
}
function Test-Tool {
    # True if a program succeeds. Windows PowerShell 5.1 treats hidden error text as fatal, so relax that here.
    $ErrorActionPreference = 'Continue'
    $exe = $args[0]
    $rest = @($args | Select-Object -Skip 1)
    & $exe @rest *> $null
    return $LASTEXITCODE -eq 0
}
function Update-SessionPath {
    $env:Path = @([Environment]::GetEnvironmentVariable('Path', 'Machine'), [Environment]::GetEnvironmentVariable('Path', 'User'), $env:Path) -join ';'
}
function Install-App($command, $id, $name) {
    if (Get-Command $command -ErrorAction SilentlyContinue) { Write-Host "have $name"; return }
    Write-Host "installing $name"
    & winget install --id $id -e --source winget --accept-package-agreements --accept-source-agreements
    Update-SessionPath
    if (-not (Get-Command $command -ErrorAction SilentlyContinue)) {
        throw "$name was not found after installing. Restart the computer, then run the installer again."
    }
}
function Get-Repo($url, $commit, $folder) {
    if (-not (Test-Path "$folder\.git")) {
        Invoke-Tool git init -q $folder
        Invoke-Tool git -C $folder remote add origin $url
    }
    Invoke-Tool git -C $folder fetch -q --depth 1 origin $commit
    Invoke-Tool git -C $folder checkout -q $commit
}

Step 'Checking this computer'
$smi = Get-Command nvidia-smi -ErrorAction SilentlyContinue
if (-not $smi) {
    throw 'No NVIDIA graphics card was found. On a Surface Book, attach the screen to the keyboard base, because the card is in the base. Also check the NVIDIA driver is installed.'
}
$card = & nvidia-smi --query-gpu=name,memory.total,driver_version --format=csv,noheader
Write-Host "Graphics card: $card"
$ram = [math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)
Write-Host "Memory: $ram GB"
if ($ram -lt 16) { Write-Warning 'Under 16 GB of memory. Pictures may be very slow or fail.' }
$free = [math]::Round((Get-Item $Root).PSDrive.Free / 1GB)
Write-Host "Free disk space: $free GB"
$installed = Test-Path "$Root\tools\ComfyUI\models\checkpoints\sd_xl_base_1.0.safetensors"
if (-not $installed -and $free -lt 30) { throw 'About 30 GB of free disk space is needed. Make room, then run the installer again.' }

Step 'Programs'
if (-not (Get-Command winget -ErrorAction SilentlyContinue)) { throw 'winget is missing. Install "App Installer" from the Microsoft Store, then run this again.' }
Install-App 'git' 'Git.Git' 'Git'
Install-App 'ffmpeg' 'Gyan.FFmpeg' 'FFmpeg'
Install-App 'ollama' 'Ollama.Ollama' 'Ollama'
Install-App 'uv' 'astral-sh.uv' 'uv (sets up Python)'

Step 'Studio'
Set-Location $Root
$studioPy = "$Root\.venv\Scripts\python.exe"
if (-not (Test-Path $studioPy)) { Invoke-Tool uv venv --python 3.12 "$Root\.venv" }
Invoke-Tool uv pip install --python $studioPy -r "$Root\requirements.txt"
Invoke-Tool $studioPy "$Root\setup\fetch.py" voices

Step 'ComfyUI (a large download)'
$comfy = "$Root\tools\ComfyUI"
Get-Repo 'https://github.com/comfyanonymous/ComfyUI' $ComfyCommit $comfy
Get-Repo 'https://github.com/cubiq/ComfyUI_IPAdapter_plus' $IpCommit "$comfy\custom_nodes\ComfyUI_IPAdapter_plus"
Invoke-Tool $studioPy "$Root\setup\patch_ipadapter.py" "$comfy\custom_nodes\ComfyUI_IPAdapter_plus"
$comfyPy = "$comfy\.venv\Scripts\python.exe"
if (-not (Test-Path $comfyPy)) { Invoke-Tool uv venv --python 3.12 "$comfy\.venv" }
if (-not (Test-Tool $comfyPy -c 'import torch, sys; sys.exit(0 if torch.version.cuda else 1)')) {
    Invoke-Tool uv pip install --python $comfyPy torch torchvision torchaudio --index-url https://download.pytorch.org/whl/cu130
}
Invoke-Tool uv pip install --python $comfyPy -r "$comfy\requirements.txt"
if (-not (Test-Tool $comfyPy -c 'import torch, sys; sys.exit(0 if torch.cuda.is_available() else 1)')) { throw 'The graphics card is not usable yet. Update the NVIDIA driver from nvidia.com, restart, then run the installer again.' }

Step 'Picture models (about 11 GB)'
Invoke-Tool $studioPy "$Root\setup\fetch.py" pictures
if ($Wan) {
    Step 'Wan 2.2 video models (about 17 GB)'
    Invoke-Tool $studioPy "$Root\setup\fetch.py" wan
}

Step 'Writing model'
if (-not (Test-Tool ollama list)) { Start-Process ollama -ArgumentList 'serve' -WindowStyle Hidden; Start-Sleep -Seconds 6 }
Invoke-Tool ollama pull qwen3:4b

Write-Host ''
Write-Host 'Finished. Double-click START.bat to open the studio.' -ForegroundColor Green
