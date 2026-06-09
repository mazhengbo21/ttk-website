# ============================================
# TTK 官网一键部署到飞牛 NAS
# ============================================
# 用法: 在 PowerShell 中运行
#   cd E:\Documents\TTK
#   .\deploy-to-nas.ps1
# ============================================

$NAS_IP   = "192.168.6.4"
$NAS_USER = "mazhengbo21"
$NAS_PASS = "W3qV9-g@Si"

Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  TTK 官网部署到飞牛 NAS" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""

# --- Step 1: Build ---
Write-Host "[1/4] 构建生产版本..." -ForegroundColor Cyan
Set-Location "E:\Documents\TTK"
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) {
    Write-Host "Build 失败!" -ForegroundColor Red
    exit 1
}
Write-Host "  Build 完成" -ForegroundColor Gray

# --- Step 2: Package ---
Write-Host "[2/4] 打包文件..." -ForegroundColor Cyan
Remove-Item "E:\Documents\TTK\ttk-dist.tar.gz" -Force -ErrorAction SilentlyContinue
& "D:\AI\node\node.exe" -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'});console.log('OK')"
$sz = [math]::Round((Get-Item "E:\Documents\TTK\ttk-dist.tar.gz").Length / 1MB, 1)
Write-Host "  dist 包大小: ${sz} MB" -ForegroundColor Gray

# --- Step 3: Upload ---
Write-Host "[3/4] 上传到 NAS (密码: $NAS_PASS)..." -ForegroundColor Cyan

# Upload dist
Write-Host "  上传 dist.tar.gz ..." -ForegroundColor Gray
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\ttk-dist.tar.gz" "${NAS_USER}@${NAS_IP}:~/ttk-deploy/dist.tar.gz"

# Upload Dockerfile
Write-Host "  上传 Dockerfile ..." -ForegroundColor Gray
ssh -o StrictHostKeyChecking=no "${NAS_USER}@${NAS_IP}" "mkdir -p ~/ttk-deploy/frontend"
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\deploy\nas\frontend.Dockerfile" "${NAS_USER}@${NAS_IP}:~/ttk-deploy/frontend/Dockerfile"

# Upload docker-compose
Write-Host "  上传 docker-compose.yml ..." -ForegroundColor Gray
scp -o StrictHostKeyChecking=no "E:\Documents\TTK\deploy\nas\docker-compose.yml" "${NAS_USER}@${NAS_IP}:~/ttk-deploy/docker-compose.yml"

# --- Step 4: Deploy ---
Write-Host "[4/4] 在 NAS 上部署..." -ForegroundColor Cyan
ssh -o StrictHostKeyChecking=no "${NAS_USER}@${NAS_IP}" @"
cd ~/ttk-deploy

echo "=== 解压 dist ==="
mkdir -p frontend
cd frontend
tar -xzf ../dist.tar.gz 2>/dev/null || tar -xf ../dist.tar.gz
cd ..
rm -f dist.tar.gz

echo "=== 文件结构 ==="
ls -la
ls -la frontend/

echo "=== 停止旧容器 ==="
docker compose down 2>/dev/null || true

echo "=== 构建并启动 ==="
docker compose up -d --build

echo ""
echo "=== 容器状态 ==="
docker compose ps

echo ""
echo "========================================"
echo "  部署完成!"
echo "  网站: http://$NAS_IP :4321"
echo "  CMS:  http://$NAS_IP :1337/admin"
echo "========================================"
"@

Write-Host ""
Write-Host "部署完成!" -ForegroundColor Green
Write-Host "网站: http://${NAS_IP}:4321" -ForegroundColor Cyan
Write-Host "CMS:  http://${NAS_IP}:1337/admin" -ForegroundColor Cyan