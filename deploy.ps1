# ============================================
# TTK 官网一键部署到飞牛 NAS
# 在 PowerShell 中运行: .\deploy.ps1
# ============================================
$ErrorActionPreference = "Stop"

$NAS_IP     = "192.168.6.4"
$NAS_USER   = "mazhengbo21"
$NAS_PASS   = "W3qV9-g@Si"
$TTK_ROOT   = "E:\Documents\TTK"
$DEPLOY_DIR = "~/ttk-deploy"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  TTK 官网部署到飞牛 NAS" -ForegroundColor Green  
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# Step 1: Build
Write-Host "[1/5] Building production site..." -ForegroundColor Cyan
Set-Location $TTK_ROOT
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { throw "Build failed" }

# Step 2: Package dist
Write-Host "[2/5] Packaging dist folder..." -ForegroundColor Cyan
if (Test-Path "$TTK_ROOT\ttk-dist.tar.gz") { Remove-Item "$TTK_ROOT\ttk-dist.tar.gz" }
& "D:\AI\node\node.exe" -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'})"
$distSize = [math]::Round((Get-Item "$TTK_ROOT\ttk-dist.tar.gz").Length / 1MB, 1)
Write-Host "  Package size: ${distSize} MB" -ForegroundColor Gray

# Step 3: Package deploy config
Write-Host "[3/5] Packaging Docker config..." -ForegroundColor Cyan
if (Test-Path "$TTK_ROOT\ttk-deploy.tar.gz") { Remove-Item "$TTK_ROOT\ttk-deploy.tar.gz" }
& "D:\AI\node\node.exe" -e "require('child_process').execSync('tar -czf ttk-deploy.tar.gz -C deploy/nas .',{cwd:'E:/Documents/TTK'})"

# Step 4: Upload to NAS via SCP
Write-Host "[4/5] Uploading to NAS (password: $NAS_PASS)..." -ForegroundColor Cyan
Write-Host "  Please enter password when prompted: $NAS_PASS" -ForegroundColor Yellow

# Create remote dirs
scp -o StrictHostKeyChecking=no "$TTK_ROOT\ttk-deploy.tar.gz" "${NAS_USER}@${NAS_IP}:${DEPLOY_DIR}/deploy-config.tar.gz"
scp -o StrictHostKeyChecking=no "$TTK_ROOT\ttk-dist.tar.gz" "${NAS_USER}@${NAS_IP}:${DEPLOY_DIR}/dist.tar.gz"

# Step 5: Deploy on NAS
Write-Host "[5/5] Deploying on NAS..." -ForegroundColor Cyan
ssh -o StrictHostKeyChecking=no "${NAS_USER}@${NAS_IP}" @"
cd ~/ttk-deploy

# Extract deploy config
tar -xzf deploy-config.tar.gz
rm deploy-config.tar.gz

# Extract frontend dist to frontend/
mkdir -p frontend
cd frontend
tar -xzf ../dist.tar.gz
rm ../dist.tar.gz
cd ..

# Build and start Docker containers
docker compose up -d --build

echo ""
echo "========================================"
echo "  Deployment complete!"
echo "  Website: http://${NAS_IP}:4321"
echo "  CMS:     http://${NAS_IP}:1337"
echo "========================================"
"@

Write-Host ""
Write-Host "Deployment complete!" -ForegroundColor Green
Write-Host "Website: http://${NAS_IP}:4321" -ForegroundColor Cyan
Write-Host "CMS Admin: http://${NAS_IP}:1337/admin" -ForegroundColor Cyan