param(
  [string]$Message = ""
)

$ErrorActionPreference = "Stop"

$branch = (git rev-parse --abbrev-ref HEAD).Trim()
if ($branch -ne "main") {
  Write-Error "Refusing to publish from branch '$branch'. Switch to 'main' first."
  exit 1
}

if ([string]::IsNullOrWhiteSpace($Message)) {
  $Message = "Update site - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
}

Write-Host "Running local static export build check..." -ForegroundColor Cyan
npm.cmd run build
if ($LASTEXITCODE -ne 0) {
  Write-Error "Build failed. Fix errors before publishing."
  exit $LASTEXITCODE
}

Write-Host "Staging changes..." -ForegroundColor Cyan
git add .
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}

$status = git status --porcelain
if ([string]::IsNullOrWhiteSpace($status)) {
  Write-Host "Working tree clean; nothing new to commit." -ForegroundColor Yellow
  exit 0
}

Write-Host "Committing: $Message" -ForegroundColor Cyan
git commit -m "$Message"
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}

Write-Host "Pushing to origin/main..." -ForegroundColor Cyan
git push origin main
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}

Write-Host ""
Write-Host "Push complete! GitHub Actions is deploying your update." -ForegroundColor Green
Write-Host "Monitor workflow: https://github.com/Aryamanxxx/terra-bloom/actions"
Write-Host "Live URL:         https://aryamanxxx.github.io/terra-bloom/"
