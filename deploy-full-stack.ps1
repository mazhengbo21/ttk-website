param(
  [string]$NasHost = "192.168.6.4",
  [string]$NasUser = "mazhengbo21",
  [string]$RemoteDir = "~/ttk-deploy"
)

$ErrorActionPreference = "Stop"

$Root = "E:\Documents\TTK"
$Node = "D:\AI\node\node.exe"
$Stage = Join-Path $Root ".deploy\full-stack"
$Package = Join-Path $Root "ttk-full-stack.tar.gz"

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Full Stack Deploy: Frontend + CMS" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

Set-Location $Root

Write-Host "[1/6] Building Astro frontend..." -ForegroundColor Cyan
& $Node node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { throw "Astro build failed." }

Write-Host "[2/6] Preparing deploy package..." -ForegroundColor Cyan
Remove-Item $Stage -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item $Package -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$Stage\frontend", "$Stage\cms" | Out-Null

Copy-Item "$Root\dist" "$Stage\frontend\dist" -Recurse
Copy-Item "$Root\package.json" "$Stage\frontend\package.json"
Copy-Item "$Root\package-lock.json" "$Stage\frontend\package-lock.json"
Copy-Item "$Root\deploy\nas\frontend.Dockerfile" "$Stage\frontend\Dockerfile"
Copy-Item "$Root\deploy\nas\docker-compose.yml" "$Stage\docker-compose.yml"

$cmsEnv = "$Root\.deploy\nas-package\cms.env"
if (Test-Path $cmsEnv) {
  Copy-Item $cmsEnv "$Stage\cms.env.default"
}

robocopy "$Root\ttk-cms" "$Stage\cms" /MIR /XD node_modules dist .tmp build .cache .strapi /XF *.log | Out-Null
if ($LASTEXITCODE -gt 7) { throw "CMS copy failed with robocopy exit code $LASTEXITCODE." }
Copy-Item "$Root\deploy\nas\cms.Dockerfile" "$Stage\cms\Dockerfile" -Force

Write-Host "[3/6] Creating archive..." -ForegroundColor Cyan
tar -czf $Package -C $Stage .
$size = [math]::Round((Get-Item $Package).Length / 1MB, 1)
Write-Host "  Package size: $size MB" -ForegroundColor Gray

Write-Host "[4/6] Uploading package to NAS..." -ForegroundColor Cyan
ssh -o StrictHostKeyChecking=no "$NasUser@$NasHost" "mkdir -p $RemoteDir"
scp -o StrictHostKeyChecking=no $Package "${NasUser}@${NasHost}:$RemoteDir/ttk-full-stack.tar.gz"

Write-Host "[5/6] Rebuilding Docker services on NAS..." -ForegroundColor Cyan
ssh -o StrictHostKeyChecking=no "$NasUser@$NasHost" @"
set -e
cd $RemoteDir
tar -xzf ttk-full-stack.tar.gz
rm -f ttk-full-stack.tar.gz
if [ ! -f cms.env ] && [ -f cms.env.default ]; then
  cp cms.env.default cms.env
fi
docker compose down 2>/dev/null || true
docker compose build --no-cache ttk-cms ttk-website
docker compose up -d
docker compose ps
"@

Write-Host "[6/6] Done." -ForegroundColor Green
Write-Host "Website: http://$NasHost`:4321" -ForegroundColor Cyan
Write-Host "CMS:     http://$NasHost`:1337/admin" -ForegroundColor Cyan
