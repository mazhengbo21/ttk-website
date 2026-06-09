@echo off
echo Testing key-based SSH (no password needed)...
ssh -o ConnectTimeout=10 -o StrictHostKeyChecking=no -i E:\Documents\TTK\tmp\sshkeys\deploy_key mazhengbo21@192.168.6.4 "echo KEY_ONLY_OK && hostname && docker compose -f ~/ttk-deploy/docker-compose.yml ps"
echo Exit code: %ERRORLEVEL%
pause