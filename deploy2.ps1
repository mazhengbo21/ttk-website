# TTK NAS Deploy - Fixed version
$ErrorActionPreference = "Continue"

Write-Host ""
Write-Host "=== TTK NAS Deploy ===" -ForegroundColor Green
Write-Host ""

# Step 1: Build
Write-Host "[1/4] Building..." -ForegroundColor Cyan
cd E:\Documents\TTK
& "D:\AI\node\node.exe" node_modules/astro/astro.js build 2>&1 | Select-Object -Last 3

# Step 2: Package dist
Write-Host "[2/4] Packaging dist..." -ForegroundColor Cyan
Remove-Item "E:\Documents\TTK\ttk-dist.tar.gz" -Force -ErrorAction SilentlyContinue
& "D:\AI\node\node.exe" -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'})"

# Step 3: Upload via SCP
Write-Host "[3/4] Uploading to NAS (enter password: W3qV9-g@Si when prompted)..." -ForegroundColor Yellow
Write-Host "  Uploading dist..." -ForegroundColor Gray
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\ttk-dist.tar.gz" "mazhengbo21@192.168.6.4:~/ttk-deploy/dist.tar.gz"
Write-Host "  Uploading docker configs..." -ForegroundColor Gray
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\deploy\nas\docker-compose.yml" "mazhengbo21@192.168.6.4:~/ttk-deploy/docker-compose.yml"
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\deploy\nas\frontend.Dockerfile" "mazhengbo21@192.168.6.4:~/ttk-deploy/frontend/Dockerfile"

# Step 4: Deploy on NAS
Write-Host "[4/4] Deploying on NAS..." -ForegroundColor Cyan
ssh -o StrictHostKeyChecking=no "mazhengbo21@192.168.6.4" @"
set -e
cd ~/ttk-deploy

# Extract dist into frontend/
mkdir -p frontend
cd frontend
tar -xzf ../dist.tar.gz
cd ..
rm -f dist.tar.gz

# Show what we have
echo '--- Files in ttk-deploy ---'
ls -la
echo '--- Files in frontend ---'
ls -la frontend/
echo '--- Frontend dist ---'
ls -la frontend/dist/ 2>/dev/null || echo 'No dist/ in frontend'

# Restart containers
docker compose down 2>/dev/null || true
docker compose up -d --build

echo ''
echo '=== Deploy complete ==='
docker compose ps
"@

Write-Host ""
Write-Host "Done! Website: http://192.168.6.4:4321" -ForegroundColor Green