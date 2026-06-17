@echo off
echo === 停止所有 Strapi 进程 ===
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":1337.*LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
    echo 已杀进程 %%a
)
timeout /t 3 /nobreak >nul

echo === 启动 Strapi CMS ===
cd /d %~dp0..\cms
npm run dev
