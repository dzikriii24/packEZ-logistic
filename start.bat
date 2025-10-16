@echo off
echo 🚀 Starting packEZ Logistics Management System
echo ==============================================

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

REM Start backend in background
echo 🔧 Starting JSON Server backend...
start /B npm run backend

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🎨 Starting React frontend...
start /B npm run dev

echo.
echo ✅ Application started successfully!
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:3001
echo.
echo 🔐 Test Accounts:
echo    Admin: admin / adminpackEZ
echo    Kurir: kurir / kurirpackEZ
echo.
echo Press any key to stop servers...

pause >nul

echo 🛑 Stopping servers...
taskkill /F /IM node.exe >nul 2>&1
echo ✅ Servers stopped