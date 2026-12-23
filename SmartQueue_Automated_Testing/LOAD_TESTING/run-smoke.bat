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
if "%BASE_URL%"=="" (
  echo BASE_URL is missing from .env
  pause
  exit /b 1
)
k6 run -e BASE_URL="%BASE_URL%" --summary-export=reports\smoke-summary.json scenarios\smoke.js
pause
