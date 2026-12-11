@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Souq Local Server (http://localhost:8080)

echo ==================================================
echo   Souq Digital Market - 100%% Offline Local Server
echo ==================================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Starting Python HTTP server on http://localhost:8080 ...
    start "" "http://localhost:8080"
    python -m http.server 8080
    goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Starting Python launcher HTTP server on http://localhost:8080 ...
    start "" "http://localhost:8080"
    py -m http.server 8080
    goto :eof
)

where php >nul 2>nul
if %errorlevel%==0 (
    echo [OK] Starting PHP built-in server on http://localhost:8080 ...
    start "" "http://localhost:8080"
    php -S localhost:8080
    goto :eof
)

echo [INFO] Python/PHP not found. Opening index.html directly in browser...
start "" "%~dp0index.html"
pause
