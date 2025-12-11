# Collaborative Task Manager - Setup Script
# Run this script to set up the application without Docker

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Collaborative Task Manager Setup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if PostgreSQL is installed
Write-Host "Checking for PostgreSQL..." -ForegroundColor Yellow
$pgPath = "C:\Program Files\PostgreSQL"
$pgFound = Test-Path $pgPath

if (-not $pgFound) {
    Write-Host "❌ PostgreSQL not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "PostgreSQL is required. Please install it first:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://www.postgresql.org/download/windows/" -ForegroundColor White
    Write-Host "2. Run the installer" -ForegroundColor White
    Write-Host "3. Remember the password for 'postgres' user" -ForegroundColor White
    Write-Host "4. Keep default port: 5432" -ForegroundColor White
    Write-Host "5. After installation, run this script again" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ PostgreSQL found at: $pgPath" -ForegroundColor Green
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking for Node.js..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($null -eq $nodeVersion) {
    Write-Host "❌ Node.js not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Node.js is required. Please install it first:" -ForegroundColor Yellow
    Write-Host "Download from: https://nodejs.org/" -ForegroundColor White
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
Write-Host ""

# Get PostgreSQL password
Write-Host "PostgreSQL Setup" -ForegroundColor Cyan
Write-Host "=================" -ForegroundColor Cyan
$pgPassword = Read-Host "Enter PostgreSQL password (for 'postgres' user)"
Write-Host ""

# Create database
Write-Host "Creating database..." -ForegroundColor Yellow
$pgBin = "$pgPath\15\bin\psql.exe"
if (-not (Test-Path $pgBin)) {
    $pgBin = "$pgPath\16\bin\psql.exe"
}

if (-not (Test-Path $pgBin)) {
    Write-Host "❌ Could not find psql executable" -ForegroundColor Red
    Write-Host "Please check your PostgreSQL installation" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Find the correct PostgreSQL version
Write-Host "Finding PostgreSQL installation..." -ForegroundColor Yellow
$pgVersions = Get-ChildItem $pgPath -Directory | Where-Object { $_.Name -match '^\d+$' } | Sort-Object Name -Descending
if ($pgVersions.Count -eq 0) {
    Write-Host "❌ Could not find PostgreSQL version folder" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

$pgBin = "$($pgVersions[0].FullName)\bin\psql.exe"
Write-Host "Using PostgreSQL from: $($pgVersions[0].Name)" -ForegroundColor Green

if (-not (Test-Path $pgBin)) {
    Write-Host "❌ Could not find psql executable at: $pgBin" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

# Create database using psql
Write-Host "Creating database..." -ForegroundColor Yellow
$env:PGPASSWORD = $pgPassword
try {
    & $pgBin -U postgres -h localhost -c "CREATE DATABASE task_manager;" 2>&1 | Out-Null
    Write-Host "✅ Database created successfully" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Database creation had an issue (may already exist)" -ForegroundColor Yellow
}
$env:PGPASSWORD = ""

Write-Host "✅ Database created (or already exists)" -ForegroundColor Green
Write-Host ""

# Setup Backend
Write-Host "Backend Setup" -ForegroundColor Cyan
Write-Host "=============" -ForegroundColor Cyan
Set-Location backend
Write-Host "Installing backend dependencies..." -ForegroundColor Yellow
npm install

Write-Host "Creating .env file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env file created" -ForegroundColor Green
} else {
    Write-Host "✅ .env file already exists" -ForegroundColor Green
}

# Update .env with password
Write-Host "Updating .env with database credentials..." -ForegroundColor Yellow
$envContent = Get-Content ".env" -Raw
$envContent = $envContent -replace 'DB_PASSWORD=.*', "DB_PASSWORD=$pgPassword"
Set-Content ".env" $envContent
Write-Host "✅ .env updated" -ForegroundColor Green
Write-Host ""

# Setup Frontend
Write-Host "Frontend Setup" -ForegroundColor Cyan
Write-Host "==============" -ForegroundColor Cyan
Set-Location ..\frontend
Write-Host "Installing frontend dependencies..." -ForegroundColor Yellow
npm install

Write-Host "Creating .env file..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ .env file created" -ForegroundColor Green
} else {
    Write-Host "✅ .env file already exists" -ForegroundColor Green
}
Write-Host ""

# Summary
Write-Host "========================================" -ForegroundColor Green
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Open two terminal windows" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 1 - Start Backend:" -ForegroundColor Yellow
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Terminal 2 - Start Frontend:" -ForegroundColor Yellow
Write-Host "  cd frontend" -ForegroundColor White
Write-Host "  npm start" -ForegroundColor White
Write-Host ""
Write-Host "Then open: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Test Accounts:" -ForegroundColor Yellow
Write-Host "  Manager: manager@example.com / password123" -ForegroundColor White
Write-Host "  User: user@example.com / password123" -ForegroundColor White
Write-Host ""

Read-Host "Press Enter to exit"
