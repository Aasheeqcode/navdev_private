@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Install Node.js first from https://nodejs.org/
 pause
 exit /b 1
)
echo Open http://127.0.0.1:4173 in your browser once the server is ready.
start "" "http://127.0.0.1:4173"
node preview.mjs
pause
