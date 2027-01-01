@echo off
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Run INSTALL.bat first.
  pause
  exit /b 1
)
start "ComfyUI" /min /d "%~dp0tools\ComfyUI" "%~dp0tools\ComfyUI\.venv\Scripts\python.exe" main.py --listen 127.0.0.1 --port 8188
".venv\Scripts\python.exe" -m studio
pause
