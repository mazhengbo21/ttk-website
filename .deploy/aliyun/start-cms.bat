@echo off
echo === 停止所有 Strapi 进程 ===
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":1337.*LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
    echo 已杀进程 %%a (port 1337)
)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr ":1338.*LISTENING"') do (
    taskkill /PID %%a /F >nul 2>&1
    echo 已杀进程 %%a (port 1338)
)
timeout /t 2 /nobreak >nul

echo === 启动 Strapi CMS (端口 1338) ===
cd /d %~dp0..\cms
set PORT=1338
npm run dev
