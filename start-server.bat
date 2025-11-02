@echo off
echo サーバーを起動しています...
taskkill /f /im node.exe /t >nul 2>&1
timeout /t 2 /nobreak >nul
npm run dev
pause

