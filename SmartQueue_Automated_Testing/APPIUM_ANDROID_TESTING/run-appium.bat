@echo off
setlocal
cd /d "%~dp0"
if not exist reports mkdir reports
if not exist .env (
  echo Please copy .env.example to .env and configure APK or package/activity.
  pause
  exit /b 1
)
call npm install
if errorlevel 1 exit /b 1
call npx appium driver install uiautomator2
if errorlevel 1 exit /b 1
echo Starting Appium server in a separate window...
start "SmartQueue Appium Server" cmd /k "cd /d ""%~dp0"" && npx appium"
timeout /t 8 /nobreak >nul
call npm test
set TEST_EXIT=%ERRORLEVEL%
echo Appium finished with exit code %TEST_EXIT%.
pause
exit /b %TEST_EXIT%
