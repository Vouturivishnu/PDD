@echo off
setlocal
cd /d "%~dp0"
if not exist reports mkdir reports

if not exist .env (
  echo ERROR: Copy .env.example to .env and configure APP_PATH or APP_PACKAGE/APP_ACTIVITY.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not on PATH.
  pause
  exit /b 1
)

where adb >nul 2>nul
if errorlevel 1 (
  echo ERROR: Android platform-tools are not on PATH. Install Android SDK platform-tools.
  pause
  exit /b 1
)

echo Checking connected Android device...
adb devices
echo.
call npm install
if errorlevel 1 exit /b 1

echo Installing Appium UiAutomator2 driver...
call npx appium driver install uiautomator2
if errorlevel 1 exit /b 1

echo Starting Appium server in a separate window...
start "SmartQueue Appium Server" cmd /k "cd /d ""%~dp0"" && npx appium"
timeout /t 8 /nobreak >nul

echo Running Appium test suite...
call npm test
set TEST_EXIT=%ERRORLEVEL%
echo.
echo Appium test exit code: %TEST_EXIT%
pause
exit /b %TEST_EXIT%
