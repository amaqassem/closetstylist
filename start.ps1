# ClosetStylist - Start everything (dev + tunnel)
Write-Host "=== ClosetStylist Startup ===" -ForegroundColor Cyan

# 1. Kill anything on ports 3000 and 3001 (avoid port conflicts)
Write-Host "Cleaning ports 3000/3001..." -ForegroundColor Yellow
foreach ($port in @(3000, 3001)) {
  Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue |
    Select-Object -ExpandProperty OwningProcess -Unique |
    ForEach-Object { Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue }
}

# 2. Check Ollama
Write-Host "Checking Ollama..." -ForegroundColor Yellow
try {
  $null = Invoke-RestMethod http://localhost:11434/api/tags -ErrorAction Stop
  Write-Host "  Ollama OK" -ForegroundColor Green
} catch {
  Write-Host "  WARNING: Ollama not running. Start Unsloth Desktop / Ollama first." -ForegroundColor Red
  exit 1
}

# 3. Start Next.js dev in a new window
Write-Host "Starting Next.js dev in new window..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd C:\ClosetApp; pnpm dev"

# 4. Wait for it to be ready
Write-Host "Waiting 10 seconds for Next.js..." -ForegroundColor Yellow
Start-Sleep -Seconds 10

# 5. Start tunnel
Write-Host "Starting Cloudflare tunnel..." -ForegroundColor Yellow
Write-Host "Look for the trycloudflare.com URL below:" -ForegroundColor Cyan
cloudflared tunnel --url http://localhost:3000