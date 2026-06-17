# ============================================
# TTK 检查阿里云部署状态（PM2 版）
# ============================================
param(
  [string]$AliHost = "47.109.62.132",
  [string]$AliUser = "root",
  [string]$KeyPath = "C:\Users\mazhe\.ssh\ttk-aliyun.pem"
)

Write-Host "============================================" -ForegroundColor Green
Write-Host "  TTK Alibaba Cloud Status" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green

$sshCmd = "ssh -i $KeyPath -o StrictHostKeyChecking=no ${AliUser}@${AliHost}"

# PM2 Status
Write-Host "`n=== PM2 Processes ===" -ForegroundColor Cyan
& cmd /c "ssh -i `"$KeyPath`" -o StrictHostKeyChecking=no ${AliUser}@${AliHost} `"pm2 list`""

# Disk Usage
Write-Host "`n=== Disk Usage ===" -ForegroundColor Cyan
& cmd /c "ssh -i `"$KeyPath`" -o StrictHostKeyChecking=no ${AliUser}@${AliHost} `"df -h / | tail -1`""

# Frontend Logs
Write-Host "`n=== Frontend Logs (last 10 lines) ===" -ForegroundColor Cyan
& cmd /c "ssh -i `"$KeyPath`" -o StrictHostKeyChecking=no ${AliUser}@${AliHost} `"pm2 logs ttk-frontend --lines 10 --nostream`""

# CMS Logs
Write-Host "`n=== CMS Logs (last 10 lines) ===" -ForegroundColor Cyan
& cmd /c "ssh -i `"$KeyPath`" -o StrictHostKeyChecking=no ${AliUser}@${AliHost} `"pm2 logs ttk-cms --lines 10 --nostream`""

# Test HTTPS
Write-Host "`n=== Testing HTTPS ===" -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "https://wj.ttktex.com" -UseBasicParsing -TimeoutSec 10 -ErrorAction Stop
    Write-Host "Status: $($response.StatusCode)" -ForegroundColor Green
} catch {
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
}
