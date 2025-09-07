@echo off
echo ====================================
echo Voyago Travel Booking - Installation
echo ====================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please download and install Node.js from:
    echo https://nodejs.org/
    echo.
    pause
    exit /b 1
)

REM Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not available!
    echo.
    pause
    exit /b 1
)

echo Installing dependencies...
npm install --no-optional --prefer-offline

if errorlevel 1 (
    echo ERROR: Installation failed!
    echo.
    pause
    exit /b 1
)

echo.
echo ====================================
echo Installation completed successfully!
echo ====================================
echo.
echo To start the application, run: npm start
echo.
pause