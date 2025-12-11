@echo off
REM Quick Setup Script for Task Manager (SQLite Version)
REM This script installs all dependencies automatically

echo ========================================
echo Collaborative Task Manager - Quick Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Download from: https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo Node.js found: 
node --version
echo.

REM Setup Backend
echo Installing Backend Dependencies...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Backend installation failed
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    copy .env.example .env
    echo Created .env file
)

cd ..
echo Backend setup complete!
echo.

REM Setup Frontend
echo Installing Frontend Dependencies...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Frontend installation failed
    pause
    exit /b 1
)

REM Create .env file if it doesn't exist
if not exist .env (
    copy .env.example .env
    echo Created .env file
)

cd ..
echo Frontend setup complete!
echo.

echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo.
echo 1. Open Terminal 1 and run:
echo    cd backend
echo    npm run dev
echo.
echo 2. Open Terminal 2 and run:
echo    cd frontend
echo    npm start
echo.
echo 3. Open browser: http://localhost:3000
echo.
echo ========================================
pause
