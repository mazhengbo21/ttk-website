@echo off
echo ============================================
echo   TTK NAS Diagnostics
echo ============================================
echo.

echo [1] Testing SSH connection...
ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "echo SSH_OK" 
if %ERRORLEVEL% NEQ 0 (
    echo SSH FAILED - cannot connect to NAS
    echo.
    echo Please ensure:
    echo 1. NAS SSH is enabled (port 22)
    echo 2. You are on the same network as the NAS
    echo 3. No firewall is blocking the connection
    echo.
    pause
    exit /b 1
)

echo [2] Checking NAS status...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "cd ~/ttk-deploy && docker compose ps && echo '---' && ls -la frontend/dist/ 2>/dev/null | head -5"

echo.
echo [3] Checking dist content on NAS...
ssh -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "ls -la ~/ttk-deploy/frontend/dist/ 2>/dev/null && echo '---server---' && ls ~/ttk-deploy/frontend/dist/server/ 2>/dev/null | head -3"

echo.
pause