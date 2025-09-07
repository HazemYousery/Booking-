# Voyago Travel Booking - Portable Windows Application

## Quick Start

1. **Extract** the project folder anywhere on your Windows machine
2. **Double-click** `install.bat` to install dependencies
3. **Double-click** `start.bat` to launch the application

## Requirements

- Windows 7 or higher
- Node.js 14+ (will be checked automatically)
- Internet connection for first-time installation

## Files Included

- `install.bat` - One-click dependency installation
- `start.bat` - One-click application launch  
- `build-portable.bat` - Create distributable version
- `package.json` - Project configuration

## For Distribution

1. Run `build-portable.bat` to create a production build
2. The `dist` folder contains all static files
3. Distribute the `dist` folder - it can run on any web server

## Troubleshooting

If you encounter issues:
1. Ensure Node.js is installed from https://nodejs.org/
2. Run `install.bat` again
3. Check Windows Firewall isn't blocking the application