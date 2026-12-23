@echo off
setlocal
cd /d "%~dp0"
if not exist reports mkdir reports
if not exist .env (
  echo Please copy .env.example to .env and configure BASE_URL.
  pause
  exit /b 1
)
call npm install
if errorlevel 1 exit /b 1
call npm test
set TEST_EXIT=%ERRORLEVEL%
echo Selenium finished with exit code %TEST_EXIT%.
pause
exit /b %TEST_EXIT%
