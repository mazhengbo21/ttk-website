@echo off
echo ============================================
echo   SSH Key Setup for NAS (One Time)
echo ============================================
echo.
echo This will copy your SSH public key to the NAS
echo so future connections won't need a password.
echo.
echo Password: W3qV9-g@Si
echo.

REM First, test SSH works
echo Testing SSH...
ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "echo SSH_TEST_OK"
if %ERRORLEVEL% NEQ 0 (
    echo SSH test failed!
    pause
    exit /b 1
)

echo.
echo SSH works! Now setting up key-based auth...
echo.

REM Copy public key to NAS
ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 "mkdir -p ~/.ssh && chmod 700 ~/.ssh && echo 'ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINJB+Q+3NNokmW5MUyVfuknavmFJsyL2RxSbP7CkRmG/ codexsandboxoffline@MZB
' >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys && echo KEY_ADDED"

echo.
echo Testing key-based login (should NOT ask for password)...
ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=no -i E:\Documents\TTK\tmp\sshkeys\deploy_key mazhengbo21@192.168.6.4 "echo KEY_AUTH_OK"

echo.
if %ERRORLEVEL% EQU 0 (
    echo SUCCESS! SSH key setup complete.
    echo Future deploys will be automatic!
) else (
    echo Key auth failed. Will use password-based deploy.
)
pause