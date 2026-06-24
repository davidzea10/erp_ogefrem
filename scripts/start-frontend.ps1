# Demarrage frontend ERP OGEFREM — contourne Node.js absent du PATH Windows
$NodeDir = "${env:ProgramFiles}\nodejs"

if (-not (Test-Path "$NodeDir\node.exe")) {
    Write-Host "ERREUR : Node.js introuvable dans $NodeDir" -ForegroundColor Red
    Write-Host "Installez Node.js depuis https://nodejs.org puis relancez ce script."
    exit 1
}

$env:Path = "$NodeDir;" + $env:Path

$FrontendDir = Join-Path $PSScriptRoot "..\frontend"
Set-Location $FrontendDir

Write-Host "Node : $(node --version)" -ForegroundColor Green
Write-Host "npm  : $(npm --version)" -ForegroundColor Green
Write-Host "Dossier : $FrontendDir" -ForegroundColor Cyan
Write-Host ""
Write-Host "Demarrage sur http://localhost:3000 ..." -ForegroundColor Yellow
Write-Host "(Ctrl+C pour arreter)" -ForegroundColor DarkGray
Write-Host ""

if (-not (Test-Path "node_modules")) {
    Write-Host "Installation des dependances (premiere fois)..." -ForegroundColor Yellow
    npm install
}

npm start
