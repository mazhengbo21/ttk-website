@echo off
echo ============================================
echo   TTK Auto Deploy
echo ============================================
echo.

cd /d E:\Documents\TTK

echo [1] Uploading to NAS...
echo Password will be: W3qV9-g@Si

REM Use echo to pipe password to ssh/scp
echo W3qV9-g@Si | ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "mkdir -p ~/ttk-deploy/frontend" 2>nul

echo W3qV9-g@Si | scp -o StrictHostKeyChecking=no E:\Documents\TTK\ttk-dist.tar.gz mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz 2>nul
echo W3qV9-g@Si | scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\frontend.Dockerfile mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile 2>nul
echo W3qV9-g@Si | scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\docker-compose.yml mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml 2>nul

echo [2] Deploying...
echo W3qV9-g@Si | ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && rm -rf frontend/dist && mkdir -p frontend && cd frontend && tar -xzf ../dist.tar.gz && cd .. && rm -f dist.tar.gz && docker compose down && docker compose build --no-cache ttk-website && docker compose up -d && docker compose ps" 2>nul

echo.
echo ============================================
echo   DONE! Visit: http://192.168.6.4:4321
echo ============================================
pause