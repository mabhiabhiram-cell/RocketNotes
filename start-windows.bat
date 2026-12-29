@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Install Node.js 18 or newer first: https://nodejs.org/
  pause
  exit /b 1
)
start "" http://localhost:8080
node server.cjs
pause
