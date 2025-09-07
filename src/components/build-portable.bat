@echo off
echo ====================================
echo Building Portable Version
echo ====================================
echo.

npm run build

if errorlevel 1 (
    echo Build failed!
    pause
    exit /b 1
)

REM Create portable distribution folder
if not exist "dist" mkdir dist
xcopy build\* dist\ /E /I /Y

echo.
echo Portable build created in 'dist' folder!
echo You can distribute this folder.
echo.
pause