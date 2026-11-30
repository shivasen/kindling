@echo off
title Kindling
cd /d "%~dp0"

where node >nul 2>nul
if %errorlevel% equ 0 goto usenode

echo Node.js was not found, so Kindling will use the server built into Windows.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1"
goto done

:usenode
node serve.mjs

:done
echo.
echo Kindling has stopped.
pause
