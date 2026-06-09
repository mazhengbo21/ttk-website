@echo off
echo ========================================
echo   TTK Deployment to NAS
echo ========================================
echo.

cd /d E:\Documents\TTK

echo [1/4] Building...
D:\AI\node\node.exe node_modules\astro\astro.js build
if %ERRORLEVEL% NEQ 0 (
    echo Build failed!
    pause
    exit /b 1
)

echo [2/4] Packaging...
D:\AI\node\node.exe -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'});console.log('Packaged')"

echo [3/4] Upload to NAS (enter password: W3qV9-g@Si when prompted)...
scp -o StrictHostKeyChecking=no E:\Documents\TTK\ttk-dist.tar.gz mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\frontend.Dockerfile mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\docker-compose.yml mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml

echo [4/4] Deploy on NAS...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && mkdir -p frontend && cd frontend && tar -xzf ../dist.tar.gz && cd .. && rm -f dist.tar.gz && docker compose down && docker compose up -d --build && docker compose ps"

echo.
echo ========================================
echo   Deploy complete!
echo   Website: http://192.168.6.4:4321
echo   CMS: http://192.168.6.4:1337/admin
echo ========================================
pause