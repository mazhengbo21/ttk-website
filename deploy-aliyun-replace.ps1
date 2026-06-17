# ============================================
# TTK 新版替换部署到阿里云
# 替换 wj.ttktex.com 旧版
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem",
  [string]$RemoteDir = "/www/wwwroot"
)

$ErrorActionPreference = "Stop"
$Root = "E:\Documents\TTK"
$Stage = Join-Path $Root ".deploy\aliyun"
$Package = Join-Path $Root "ttk-aliyun.tar.gz"

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Replace Deploy to Alibaba Cloud" -ForegroundColor Green
Write-Host "  Target: wj.ttktex.com" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

# Step 1: Build Astro & CMS locally
Write-Host "[1/7] Building Astro frontend..." -ForegroundColor Cyan
Set-Location $Root
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { throw "Astro build failed." }

Write-Host "[1/7] Building CMS locally (server memory too low)..." -ForegroundColor Cyan
Set-Location "$Root\ttk-cms"
npx strapi build
if ($LASTEXITCODE -ne 0) { throw "CMS build failed." }
Set-Location $Root

# Step 2: Prepare deploy package
Write-Host "[2/7] Preparing deploy package..." -ForegroundColor Cyan
Remove-Item $Stage -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item $Package -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$Stage\frontend", "$Stage\cms" | Out-Null

# Frontend - build output (both dist and client for Apache)
Copy-Item "$Root\dist" "$Stage\frontend\dist" -Recurse
Copy-Item "$Root\dist\client" "$Stage\frontend\client" -Recurse
Copy-Item "$Root\package.json" "$Stage\frontend\package.json"
Copy-Item "$Root\package-lock.json" "$Stage\frontend\package-lock.json"

# CMS - use local build output
robocopy "$Root\ttk-cms\dist" "$Stage\cms\dist" /MIR | Out-Null
robocopy "$Root\ttk-cms" "$Stage\cms" /MIR /XD node_modules dist .tmp build .cache .strapi /XF *.log | Out-Null
if ($LASTEXITCODE -gt 7) { throw "CMS copy failed." }

# CMS env
$cmsEnv = "$Root\.deploy\nas-package\cms.env"
if (Test-Path $cmsEnv) {
  Copy-Item $cmsEnv "$Stage\cms\.env"
}

# Startup scripts
$frontendStart = @"
cd /www/wwwroot/ttk-frontend
NODE_ENV=production HOST=0.0.0.0 PORT=4321 CMS_API_URL=http://127.0.0.1:1337 node dist/server/entry.mjs
"@
Set-Content -Path "$Stage\frontend\start.sh" -Value $frontendStart -Encoding UTF8

$cmsStart = @"
cd /www/wwwroot/ttk-cms
NODE_ENV=production node node_modules/.bin/strapi start
"@
Set-Content -Path "$Stage\cms\start.sh" -Value $cmsStart -Encoding UTF8

# Step 3: Create archive
Write-Host "[3/7] Creating archive..." -ForegroundColor Cyan
tar -czf $Package -C $Stage .
$size = [math]::Round((Get-Item $Package).Length / 1MB, 1)
Write-Host "  Package size: $size MB" -ForegroundColor Gray

# Step 4: Stop old services
Write-Host "[4/7] Stopping old services..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
pm2 stop ttk-frontend ttk-cms 2>/dev/null || true
"@

# Step 5: Upload
Write-Host "[5/7] Uploading new code..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" "mkdir -p $RemoteDir/ttk-frontend $RemoteDir/ttk-cms"
scp -i $KeyPath -o StrictHostKeyChecking=no $Package "${AliUser}@${AliHost}:/tmp/ttk-aliyun.tar.gz"

# Step 6: Deploy on server
Write-Host "[6/7] Deploying on server..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
set -e
cd /tmp

echo "=== Extracting package ==="
tar -xzf ttk-aliyun.tar.gz
rm -f ttk-aliyun.tar.gz

echo "=== Backing up old CMS data ==="
if [ -d /www/wwwroot/ttk-cms/.tmp ]; then
  cp -r /www/wwwroot/ttk-cms/.tmp /tmp/ttk-cms-backup 2>/dev/null || true
fi
if [ -d /www/wwwroot/ttk-cms/public/uploads ]; then
  cp -r /www/wwwroot/ttk-cms/public/uploads /tmp/ttk-uploads-backup 2>/dev/null || true
fi

echo "=== Deploying frontend ==="
rm -rf /www/wwwroot/ttk-frontend/dist /www/wwwroot/ttk-frontend/server /www/wwwroot/ttk-frontend/client
cp -r frontend/dist /www/wwwroot/ttk-frontend/
cp -r frontend/client /www/wwwroot/ttk-frontend/
cp -r frontend/dist/server /www/wwwroot/ttk-frontend/
cp frontend/package.json /www/wwwroot/ttk-frontend/
cp frontend/package-lock.json /www/wwwroot/ttk-frontend/

echo "=== Installing frontend dependencies ==="
cd /www/wwwroot/ttk-frontend
npm ci --omit=dev 2>/dev/null || npm install --omit=dev

echo "=== Deploying CMS ==="
cd /www/wwwroot/ttk-cms
# Keep existing .tmp and uploads
if [ -d /tmp/ttk-cms-backup ]; then
  rm -rf .tmp
  mv /tmp/ttk-cms-backup .tmp 2>/dev/null || true
fi
if [ -d /tmp/ttk-uploads-backup ]; then
  mkdir -p public
  rm -rf public/uploads
  mv /tmp/ttk-uploads-backup public/uploads 2>/dev/null || true
fi

# Copy new CMS files (preserving .tmp, uploads, and node_modules)
cp -r /tmp/cms/config . 2>/dev/null || true
cp -r /tmp/cms/database . 2>/dev/null || true
cp -r /tmp/cms/src . 2>/dev/null || true
cp -r /tmp/cms/scripts . 2>/dev/null || true
cp -r /tmp/cms/public . 2>/dev/null || true
cp -r /tmp/cms/dist . 2>/dev/null || true
cp /tmp/cms/package.json . 2>/dev/null || true
cp /tmp/cms/package-lock.json . 2>/dev/null || true
cp /tmp/cms/tsconfig.json . 2>/dev/null || true
cp /tmp/cms/.gitignore . 2>/dev/null || true

echo "=== Installing CMS dependencies ==="
npm install 2>/dev/null || true

echo "=== Cleaning temp files ==="
rm -rf /tmp/frontend /tmp/cms

echo "=== Starting services ==="
pm2 restart ttk-frontend ttk-cms 2>/dev/null || true
pm2 save

echo ""
echo "=== PM2 Status ==="
pm2 list

echo ""
echo "========================================"
echo "  Deployment complete!"
echo "  Website: https://wj.ttktex.com"
echo "  CMS:     https://wj.ttktex.com/admin"
echo "========================================"
"@

# Step 7: Cleanup local
Write-Host "[7/7] Cleaning up local files..." -ForegroundColor Cyan
Remove-Item $Package -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Deployment complete!" -ForegroundColor Green
Write-Host "Website: https://wj.ttktex.com" -ForegroundColor Cyan
Write-Host "CMS:     https://wj.ttktex.com/admin" -ForegroundColor Cyan
