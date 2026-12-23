@echo off
setlocal
cd /d "%~dp0"
if not exist .env (
  echo Copy .env.example to .env and configure APP_PATH or package/activity.
  pause
  exit /b 1
)
call npm install
if errorlevel 1 exit /b 1
call npx mocha tests/01-launch.test.js --timeout 90000 --reporter spec
pause
