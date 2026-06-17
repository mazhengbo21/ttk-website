# ============================================
# TTK 检查阿里云部署状态
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem"
)

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Alibaba Cloud Status" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

ssh -i $KeyPath -o StrictHostKeyChecking=no "${AliUser}@${AliHost}" @"
echo "=== Container Status ==="
cd ~/ttk-deploy
docker compose ps

echo ""
echo "=== Disk Usage ==="
df -h / | tail -1

echo ""
echo "=== Docker Disk Usage ==="
docker system df

echo ""
echo "=== Recent Logs (Frontend) ==="
docker logs ttk-website --tail 10 2>&1

echo ""
echo "=== Recent Logs (CMS) ==="
docker logs ttk-cms --tail 10 2>&1

echo ""
echo "=== Recent Logs (Nginx) ==="
docker logs ttk-nginx --tail 10 2>&1
"@
