# サーバー自動起動スクリプト
Write-Host "サーバーを起動しています..." -ForegroundColor Green

# 既存のNode.jsプロセスを終了
Get-Process -Name "node" -ErrorAction SilentlyContinue | Stop-Process -Force

# 2秒待機
Start-Sleep -Seconds 2

# サーバーを起動
npm run dev

