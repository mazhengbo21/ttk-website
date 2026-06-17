# ============================================
# TTK 快速更新到阿里云（替换版）
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem"
)

$ErrorActionPreference = "Stop"
$Root = "E:\Documents\TTK"

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Quick Update (Replace)" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

# Build
Write-Host "[1/4] Building Astro frontend..." -ForegroundColor Cyan
Set-Location $Root
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { throw "Build failed." }

# Package
Write-Host "[2/4] Packaging dist..." -ForegroundColor Cyan
if (Test-Path "$Root\ttk-dist.tar.gz") { Remove-Item "$Root\ttk-dist.tar.gz" }
& "D:\AI\node\node.exe" -e "require('child_process').execSync('tar -czf ttk-dist.tar.gz -C dist .',{cwd:'E:/Documents/TTK'})"

# Upload & Deploy
Write-Host "[3/4] Uploading and deploying..." -ForegroundColor Cyan
scp -i $KeyPath -o StrictHostKeyChecking=no "$Root\ttk-dist.tar.gz" "${AliUser}@${AliHost}:/tmp/dist.tar.gz"
Remove-Item "$Root\ttk-dist.tar.gz" -Force

ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
cd /tmp
rm -rf /www/wwwroot/ttk-frontend/dist /www/wwwroot/ttk-frontend/server /www/wwwroot/ttk-frontend/client
mkdir -p /www/wwwroot/ttk-frontend/dist
cd /www/wwwroot/ttk-frontend/dist
tar -xzf /tmp/dist.tar.gz
cp -r /www/wwwroot/ttk-frontend/dist/server /www/wwwroot/ttk-frontend/
cp -r /www/wwwroot/ttk-frontend/dist/client /www/wwwroot/ttk-frontend/
rm -f /tmp/dist.tar.gz
"@

# Restart
Write-Host "[4/4] Restarting frontend..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" "pm2 restart ttk-frontend"

Write-Host ""
Write-Host "Update complete!" -ForegroundColor Green
Write-Host "https://wj.ttktex.com" -ForegroundColor Cyan
