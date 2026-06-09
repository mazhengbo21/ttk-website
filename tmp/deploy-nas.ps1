# ============================================
# TTK 网站部署到飞牛 NAS 脚本
# 在 PowerShell 中运行此脚本
# ============================================

$NAS_IP = "192.168.6.4"
$NAS_USER = "mazhengbo21"
$NAS_PASS = "W3qV9-g@Si"
$LOCAL_DIST = "E:\Documents\TTK\dist"
$LOCAL_DEPLOY = "E:\Documents\TTK\deploy\nas"
$REMOTE_DIR = "~/ttk-deploy"

Write-Host "=== Step 1: Build website ===" -ForegroundColor Cyan
cd E:\Documents\TTK
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { Write-Host "Build failed!" -ForegroundColor Red; exit 1 }

Write-Host "=== Step 2: Create remote directory ===" -ForegroundColor Cyan
# Use plink or ssh with expect-like approach
# Since ssh password auth is tricky in scripts, we'll use scp with winscp or manual approach

Write-Host ""
Write-Host "请手动执行以下步骤部署到 NAS:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. 上传 dist 到 NAS:" -ForegroundColor White
Write-Host "   scp -r E:\Documents\TTK\dist $NAS_USER@${NAS_IP}:$REMOTE_DIR/frontend/" -ForegroundColor Gray
Write-Host ""
Write-Host "2. 上传 docker 配置:" -ForegroundColor White  
Write-Host "   scp -r E:\Documents\TTK\deploy\nas/* $NAS_USER@${NAS_IP}:$REMOTE_DIR/" -ForegroundColor Gray
Write-Host ""
Write-Host "3. SSH 到 NAS 执行:" -ForegroundColor White
Write-Host "   ssh $NAS_USER@${NAS_IP}" -ForegroundColor Gray
Write-Host "   cd ~/ttk-deploy && docker compose up -d --build" -ForegroundColor Gray
Write-Host ""