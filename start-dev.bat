@echo off
title IEA - Dev Server
cd /d "%~dp0"

echo ==========================================
echo  Pulling latest code from GitHub (main)...
echo ==========================================
for /f %%i in ('git rev-parse HEAD') do set OLD_HEAD=%%i
git pull origin main
if errorlevel 1 (
    echo.
    echo [ERROR] git pull failed. Fix the issue above and try again.
    pause
    exit /b 1
)
for /f %%i in ('git rev-parse HEAD') do set NEW_HEAD=%%i

rem Reinstall packages only if dependencies changed or node_modules is missing
set NEED_INSTALL=0
if not exist "node_modules" set NEED_INSTALL=1
if not "%OLD_HEAD%"=="%NEW_HEAD%" (
    git diff --name-only %OLD_HEAD% %NEW_HEAD% | findstr /i "package.json package-lock.json" >nul && set NEED_INSTALL=1
)
if "%NEED_INSTALL%"=="1" (
    echo.
    echo Dependencies changed - running npm install...
    call npm install
    if errorlevel 1 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo.
echo ==========================================
echo  Starting dev server and opening browser...
echo ==========================================
call npm run dev -- --open

pause
