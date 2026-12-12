@echo off
setlocal
cd /d "%~dp0"
title VidyaVerse - Offline VR Science Lab

echo ==================================================
echo   VidyaVerse - Offline VR Science Lab Launcher
echo ==================================================
echo.

:: Check if port 8765 is already listening
netstat -ano | findstr ":8765 " | findstr "LISTENING" >nul 2>&1
if %errorlevel%==0 (
    echo [OK] VidyaVerse server is already running on http://localhost:8765
    echo Opening VidyaVerse in your default browser...
    start "" "http://localhost:8765"
    echo.
    echo You can close this window anytime.
    pause
    exit /b 0
)

:: Verify Python is available
where python >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python was not found in PATH.
    echo Please install Python 3 or run a static server in this folder on port 8765.
    pause
    exit /b 1
)

echo Starting local offline server on http://localhost:8765 ...
echo Opening your default browser in 2 seconds...
echo.
echo ==================================================
echo   VidyaVerse is live at: http://localhost:8765
echo   To stop the server: Press Ctrl + C or close this window.
echo ==================================================
echo.

:: Open browser after 2 seconds while keeping server in this window
start "" /min cmd /c "timeout /t 2 /nobreak >nul & start "" "http://localhost:8765""
python -m http.server 8765
