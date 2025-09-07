@echo off
echo =================================
echo Voyago Travel Booking - Starting
echo =================================
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Dependencies not found. Running installation...
    call install.bat
    if errorlevel 1 exit /b 1
)

echo Starting the application...
npm start

pause