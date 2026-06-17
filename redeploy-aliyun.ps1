# ============================================
# TTK 快速更新到阿里云（仅更新前端）
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem",
  [string]$RemoteDir = "~/ttk-deploy"
)

$ErrorActionPreference = "Stop"
$Root = "E:\Documents\TTK"

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Quick Update to Alibaba Cloud" -ForegroundColor Green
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

# Upload
Write-Host "[3/4] Uploading..." -ForegroundColor Cyan
scp -i $KeyPath -o StrictHostKeyChecking=no "$Root\ttk-dist.tar.gz" "${AliUser}@${AliHost}:${RemoteDir}/dist.tar.gz"
Remove-Item "$Root\ttk-dist.tar.gz" -Force

# Deploy
Write-Host "[4/4] Deploying..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
cd $RemoteDir
mkdir -p frontend
cd frontend
rm -rf dist
tar -xzf ../dist.tar.gz
rm -f ../dist.tar.gz
cd ..
docker compose up -d --build ttk-website
docker compose ps ttk-website
"@

Write-Host ""
Write-Host "Update complete!" -ForegroundColor Green
Write-Host "HTTPS: https://47.109.62.132" -ForegroundColor Cyan
