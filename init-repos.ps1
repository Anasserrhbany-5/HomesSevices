Write-Host "=== Configuration des repos git separés ===" -ForegroundColor Green
Write-Host ""

Write-Host "Initialisation du repo frontend..." -ForegroundColor Yellow
Push-Location frontend
git init
git add .
git commit -m "Initial commit - Frontend"
Write-Host "Frontend initialise" -ForegroundColor Green
Write-Host "Pour ajouter le remote: git remote add origin <frontend-repo-url>"
Pop-Location

Write-Host ""

Write-Host "Initialisation du repo backend..." -ForegroundColor Yellow
Push-Location backend
git init
git add .
git commit -m "Initial commit - Backend"
Write-Host "Backend initialise" -ForegroundColor Green
Write-Host "Pour ajouter le remote: git remote add origin <backend-repo-url>"
Pop-Location

Write-Host ""
Write-Host "=== Repos initialises ===" -ForegroundColor Green
Write-Host ""
Write-Host "Prochaines etapes:" -ForegroundColor Cyan
Write-Host "1. Frontend: cd frontend && git remote add origin <url> && git branch -M main && git push -u origin main"
Write-Host "2. Backend: cd backend && git remote add origin <url> && git branch -M main && git push -u origin main"
