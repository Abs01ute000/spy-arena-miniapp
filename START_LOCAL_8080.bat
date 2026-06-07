@echo off
cd /d "%~dp0"
echo Starting SpyArena Mini App on http://localhost:8080
python -m http.server 8080
pause
