@echo off
echo ============================================
echo   TTK Deploy to NAS - Full Output
echo ============================================
echo.

cd /d E:\Documents\TTK
set LOGFILE=E:\Documents\TTK\tmp\deploy-output.txt

echo [%date% %time%] Starting deploy... > %LOGFILE%

echo [1/5] Building...
echo [1/5] Building... >> %LOGFILE%
D:\AI\node\node.exe node_modules\astro\astro.js build >> %LOGFILE% 2>&1
echo Build exit code: %ERRORLEVEL% >> %LOGFILE%

echo [2/5] Packaging dist...
echo [2/5] Packaging dist... >> %LOGFILE%
D:\AI\node\node.exe -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'});console.log('OK')" >> %LOGFILE% 2>&1

echo [3/5] Creating remote directory...
echo [3/5] Creating remote directory... >> %LOGFILE%
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "mkdir -p ~/ttk-deploy/frontend" >> %LOGFILE% 2>&1
echo mkdir exit code: %ERRORLEVEL% >> %LOGFILE%

echo [4/5] Uploading files...
echo [4/5] Uploading files... >> %LOGFILE%
echo   Uploading dist.tar.gz... 
scp -o StrictHostKeyChecking=no E:\Documents\TTK\ttk-dist.tar.gz mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz >> %LOGFILE% 2>&1
echo   dist upload exit: %ERRORLEVEL% >> %LOGFILE%

scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\frontend.Dockerfile mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile >> %LOGFILE% 2>&1
echo   Dockerfile upload exit: %ERRORLEVEL% >> %LOGFILE%

scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\docker-compose.yml mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml >> %LOGFILE% 2>&1
echo   compose upload exit: %ERRORLEVEL% >> %LOGFILE%

echo [5/5] Deploying on NAS...
echo [5/5] Deploying on NAS... >> %LOGFILE%
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && mkdir -p frontend && cd frontend && tar -xzf ../dist.tar.gz && cd .. && rm -f dist.tar.gz && echo DEPLOY_START && docker compose down 2>/dev/null; docker compose up -d --build && docker compose ps && echo DEPLOY_DONE" >> %LOGFILE% 2>&1
echo   deploy exit: %ERRORLEVEL% >> %LOGFILE%

echo [%date% %time%] Done >> %LOGFILE%
echo.
echo ============================================
echo   DONE! Output saved to deploy-output.txt
echo ============================================
echo.
type %LOGFILE%
pause