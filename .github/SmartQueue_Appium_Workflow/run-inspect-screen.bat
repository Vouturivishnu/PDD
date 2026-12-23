@echo off
setlocal
cd /d "%~dp0"
call npm install
start "Appium Server" cmd /k "cd /d ""%~dp0"" && npx appium"
timeout /t 8 /nobreak >nul
node tools/inspect-screen.js
pause
