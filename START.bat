@echo off
echo.
echo  PolyCare Analytics - Starting...
echo.

start "PolyCare Backend" cmd /k "cd /d "%~dp0backend" && node server.js"
timeout /t 2 /nobreak >nul
start "PolyCare Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

echo.
echo  Both servers are starting...
echo  Backend: http://localhost:5000
echo  Frontend: http://localhost:5173
echo.
echo  Login credentials:
echo   admin@polycare.com / admin123
echo   demo@polycare.com  / demo123
echo.
pause
