@echo off
echo ============================================
echo   TTK Redeploy - Fixed
echo ============================================
echo.
cd /d E:\Documents\TTK

echo [1/3] Uploading files...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "mkdir -p ~/ttk-deploy/frontend" 2>nul
scp -o StrictHostKeyChecking=no E:\Documents\TTK\ttk-dist.tar.gz mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz 2>nul
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\frontend.Dockerfile mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile 2>nul
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\docker-compose.yml mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml 2>nul
echo   Upload done.

echo [2/3] Extracting dist on NAS...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && rm -rf frontend/dist && mkdir -p frontend/dist && cd frontend/dist && tar -xzf ../../dist.tar.gz && cd ~/ttk-deploy && rm -f dist.tar.gz && echo EXTRACTED && ls frontend/dist/ && ls frontend/dist/server/" 2>nul
echo   Extract done.

echo [3/3] Rebuilding Docker (no cache)...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && docker compose down 2>/dev/null; docker compose build --no-cache ttk-website && docker compose up -d && docker compose ps" 2>nul

echo.
echo ============================================
echo   DONE! Visit: http://192.168.6.4:4321
echo ============================================
pause