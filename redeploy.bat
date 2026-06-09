@echo off
echo ============================================
echo   TTK Redeploy (Force Rebuild)
echo ============================================
echo.
cd /d E:\Documents\TTK

echo [1/3] Uploading updated configs...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "mkdir -p ~/ttk-deploy/frontend"
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\frontend.Dockerfile mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile
scp -o StrictHostKeyChecking=no E:\Documents\TTK\deploy\nas\docker-compose.yml mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml

echo [2/3] Uploading new dist...
scp -o StrictHostKeyChecking=no E:\Documents\TTK\ttk-dist.tar.gz mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz

echo [3/3] Force rebuild on NAS (no cache)...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && rm -rf frontend/dist && mkdir -p frontend && cd frontend && tar -xzf ../dist.tar.gz && cd .. && rm -f dist.tar.gz && docker compose down && docker compose build --no-cache ttk-website && docker compose up -d && docker compose ps"

echo.
echo ============================================
echo   DONE! Visit: http://192.168.6.4:4321
echo ============================================
pause