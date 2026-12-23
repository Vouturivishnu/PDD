@echo off
setlocal
cd /d "%~dp0"
if not exist reports mkdir reports
if not exist .env (
  echo Copy .env.example to .env and configure the app path.
  pause
  exit /b 1
)
where adb >nul 2>nul
if errorlevel 1 (
  echo Android adb not found. Add Android SDK platform-tools to PATH.
  pause
  exit /b 1
)
echo Connected devices:
adb devices
call npm install
if errorlevel 1 exit /b 1
call npx appium driver install uiautomator2
if errorlevel 1 exit /b 1
start "Appium Server" cmd /k "cd /d ""%~dp0"" && npx appium"
timeout /t 8 /nobreak >nul
call npm test
set RESULT=%ERRORLEVEL%
echo Appium workflow finished. Exit code: %RESULT%
pause
exit /b %RESULT%
