# CURIX - 백엔드 + 프론트엔드 동시 실행 스크립트
# 사용법: 우클릭 → "PowerShell에서 실행" 또는 터미널에서 .\start.ps1

$root = $PSScriptRoot

Write-Host ""
Write-Host "  CURIX 서버를 시작합니다..." -ForegroundColor Cyan
Write-Host ""

# 백엔드 서버 (새 PowerShell 창)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\server'; Write-Host '  [백엔드] http://localhost:3001' -ForegroundColor Green; npm run dev"

# 잠시 대기 후 프론트엔드 실행 (새 PowerShell 창)
Start-Sleep -Seconds 2
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root'; Write-Host '  [프론트엔드] http://localhost:5173' -ForegroundColor Green; npm run dev"

Write-Host "  [백엔드]     http://localhost:3001" -ForegroundColor Green
Write-Host "  [프론트엔드] http://localhost:5173" -ForegroundColor Green
Write-Host ""
Write-Host "  두 개의 새 창이 열렸습니다." -ForegroundColor Yellow
Write-Host "  브라우저에서 http://localhost:5173 을 열어주세요." -ForegroundColor Yellow
Write-Host ""

# 3초 후 브라우저 자동 열기
Start-Sleep -Seconds 3
Start-Process "http://localhost:5173"
