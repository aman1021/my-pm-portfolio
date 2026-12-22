@echo off
setlocal
cd /d "%~dp0"
echo ===========================================
echo   Aman Chandel - Product Manager Portfolio
echo ===========================================
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Install Node.js 20 or newer from https://nodejs.org/ and run this file again.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing project dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo Dependency installation failed. Check your internet connection and try again.
    pause
    exit /b 1
  )
)
echo.
echo Checking bundled project PDFs...
call npm.cmd run download:projects
if errorlevel 1 (
  echo PDF check failed, but the bundled PDFs should still be available.
)
echo.
echo Starting the portfolio...
call npm.cmd run dev
pause
