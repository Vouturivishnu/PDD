@echo off
setlocal
cd /d "%~dp0"
if not exist reports mkdir reports
if not exist .env (
  echo Please copy .env.example to .env and set BASE_URL.
  pause
  exit /b 1
)
for /f "tokens=1,* delims==" %%A in ('findstr /b "BASE_URL=" .env') do set BASE_URL=%%B
k6 run -e BASE_URL="%BASE_URL%" --summary-export=reports\load-summary.json scenarios\load.js
pause
