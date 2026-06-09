# SSH Connect Test Script
$logFile = "E:\Documents\TTK\tmp\ssh-test-result.txt"

# Method: Use .NET to spawn ssh.exe as a detached process
$psi = New-Object System.Diagnostics.ProcessStartInfo
$psi.FileName = "ssh.exe"
$psi.Arguments = "-o ConnectTimeout=10 -o StrictHostKeyChecking=no mazhengbo21@192.168.6.4 `"echo SSH_OK && hostname && whoami && ls ~/ttk-deploy/ && docker compose -f ~/ttk-deploy/docker-compose.yml ps`""
$psi.UseShellExecute = $true
$psi.WindowStyle = [System.Diagnostics.ProcessWindowStyle]::Normal
$psi.WorkingDirectory = "E:\Documents\TTK"

# Start process and wait
$proc = [System.Diagnostics.Process]::Start($psi)
$proc.WaitForExit(30000)

Write-Host "SSH process exit code: $($proc.ExitCode)"