# ============================================
# TTK 官网部署到阿里云
# 在 PowerShell 中运行: .\deploy-aliyun.ps1
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem",
  [string]$RemoteDir = "~/ttk-deploy"
)

$ErrorActionPreference = "Stop"
$Root = "E:\Documents\TTK"
$Stage = Join-Path $Root ".deploy\aliyun"
$Package = Join-Path $Root "ttk-aliyun.tar.gz"

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Deploy to Alibaba Cloud" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

# Step 1: Build Astro
Write-Host "[1/7] Building Astro frontend..." -ForegroundColor Cyan
Set-Location $Root
& "D:\AI\node\node.exe" node_modules/astro/astro.js build
if ($LASTEXITCODE -ne 0) { throw "Astro build failed." }

# Step 2: Prepare deploy package
Write-Host "[2/7] Preparing deploy package..." -ForegroundColor Cyan
Remove-Item $Stage -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item $Package -Force -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path "$Stage\frontend", "$Stage\cms", "$Stage\nginx" | Out-Null

# Frontend
Copy-Item "$Root\dist" "$Stage\frontend\dist" -Recurse
Copy-Item "$Root\package.json" "$Stage\frontend\package.json"
Copy-Item "$Root\package-lock.json" "$Stage\frontend\package-lock.json"
Copy-Item "$Root\deploy\nas\frontend.Dockerfile" "$Stage\frontend\Dockerfile"

# CMS
robocopy "$Root\ttk-cms" "$Stage\cms" /MIR /XD node_modules dist .tmp build .cache .strapi /XF *.log | Out-Null
if ($LASTEXITCODE -gt 7) { throw "CMS copy failed." }
Copy-Item "$Root\deploy\nas\cms.Dockerfile" "$Stage\cms\Dockerfile" -Force

# CMS env
$cmsEnv = "$Root\.deploy\nas-package\cms.env"
if (Test-Path $cmsEnv) {
  Copy-Item $cmsEnv "$Stage\cms.env"
}

# Nginx config with self-signed SSL
$nginxConf = @"
server {
    listen 80;
    server_name _;
    return 301 https://`$host`$request_uri;
}

server {
    listen 443 ssl;
    server_name _;

    ssl_certificate /etc/nginx/ssl/server.crt;
    ssl_certificate_key /etc/nginx/ssl/server.key;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers HIGH:!aNULL:!MD5;

    client_max_body_size 50M;

    # Frontend
    location / {
        proxy_pass http://ttk-website:4321;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
    }

    # CMS API
    location /api {
        proxy_pass http://ttk-cms:1337;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
    }

    # CMS Admin
    location /admin {
        proxy_pass http://ttk-cms:1337;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
        proxy_set_header X-Forwarded-For `$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto `$scheme;
    }

    # CMS Uploads
    location /uploads {
        proxy_pass http://ttk-cms:1337;
        proxy_set_header Host `$host;
        proxy_set_header X-Real-IP `$remote_addr;
    }
}
"@
Set-Content -Path "$Stage\nginx\default.conf" -Value $nginxConf -Encoding UTF8

# Docker Compose for Alibaba Cloud
$dockerCompose = @"
services:
  nginx:
    image: nginx:alpine
    container_name: ttk-nginx
    restart: unless-stopped
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/default.conf:/etc/nginx/conf.d/default.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - ttk-website
      - ttk-cms

  ttk-cms:
    build:
      context: ./cms
      dockerfile: Dockerfile
    container_name: ttk-cms
    restart: unless-stopped
    env_file:
      - ./cms.env
    environment:
      NODE_ENV: production
      HOST: 0.0.0.0
      PORT: 1337
      DATABASE_CLIENT: sqlite
      DATABASE_FILENAME: .tmp/data.db
    volumes:
      - ./data/cms/tmp:/app/.tmp
      - ./data/cms/uploads:/app/public/uploads

  ttk-website:
    build:
      context: ./frontend
      dockerfile: Dockerfile
      args:
        BUILD_ID: "$([guid]::NewGuid().ToString('N').Substring(0,8))"
    container_name: ttk-website
    restart: unless-stopped
    environment:
      NODE_ENV: production
      HOST: 0.0.0.0
      PORT: 4321
      CMS_API_URL: http://ttk-cms:1337
    depends_on:
      - ttk-cms
"@
Set-Content -Path "$Stage\docker-compose.yml" -Value $dockerCompose -Encoding UTF8

# Step 3: Create archive
Write-Host "[3/7] Creating archive..." -ForegroundColor Cyan
tar -czf $Package -C $Stage .
$size = [math]::Round((Get-Item $Package).Length / 1MB, 1)
Write-Host "  Package size: $size MB" -ForegroundColor Gray

# Step 4: Free up disk space on server
Write-Host "[4/7] Freeing disk space on server..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
set -e
echo "Current disk usage:"
df -h / | tail -1
echo ""

# Clean Docker
docker system prune -f 2>/dev/null || true
docker volume prune -f 2>/dev/null || true

# Clean logs
journalctl --vacuum-size=50M 2>/dev/null || true
find /var/log -name '*.gz' -delete 2>/dev/null || true
find /var/log -name '*.old' -delete 2>/dev/null || true

# Clean tmp
rm -rf /tmp/* 2>/dev/null || true

echo "After cleanup:"
df -h / | tail -1
"@

# Step 5: Upload
Write-Host "[5/7] Uploading to Alibaba Cloud..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" "mkdir -p $RemoteDir"
scp -i $KeyPath -o StrictHostKeyChecking=no $Package "${AliUser}@${AliHost}:${RemoteDir}/ttk-aliyun.tar.gz"

# Step 6: Deploy
Write-Host "[6/7] Deploying on server..." -ForegroundColor Cyan
ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
set -e
cd $RemoteDir

echo "=== Extracting package ==="
tar -xzf ttk-aliyun.tar.gz
rm -f ttk-aliyun.tar.gz

echo "=== Generating self-signed SSL cert ==="
mkdir -p nginx/ssl
if [ ! -f nginx/ssl/server.crt ]; then
  openssl req -x509 -nodes -days 3650 -newkey rsa:2048 \
    -keyout nginx/ssl/server.key \
    -out nginx/ssl/server.crt \
    -subj "/C=CN/ST=Jiangsu/L=Suzhou/O=TTK/CN=47.109.62.132" 2>/dev/null
  echo "SSL certificate generated"
else
  echo "SSL certificate already exists"
fi

echo "=== Building Docker images ==="
docker compose down 2>/dev/null || true
docker compose build --no-cache ttk-website ttk-cms

echo "=== Starting services ==="
docker compose up -d

echo "=== Waiting for services ==="
sleep 5

echo "=== Container status ==="
docker compose ps

echo ""
echo "========================================"
echo "  Deployment complete!"
echo "  HTTP:  http://47.109.62.132"
echo "  HTTPS: https://47.109.62.132"
echo "  CMS:   https://47.109.62.132/admin"
echo "========================================"
"@

# Step 7: Cleanup local
Write-Host "[7/7] Cleaning up local files..." -ForegroundColor Cyan
Remove-Item $Package -Force -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Deployment complete!" -ForegroundColor Green
Write-Host "HTTP:  http://47.109.62.132" -ForegroundColor Cyan
Write-Host "HTTPS: https://47.109.62.132" -ForegroundColor Cyan
Write-Host "CMS:   https://47.109.62.132/admin" -ForegroundColor Cyan
