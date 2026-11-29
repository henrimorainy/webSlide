@echo off
chcp 65001 >nul
echo ==============================================
echo   Lancement du diaporama — Soutenance ADEMA
echo ==============================================

where node >nul 2>nul
if %errorlevel% neq 0 (
  echo Erreur : Node.js n'est pas installe. Veuillez installer Node.js (v18+^).
  pause
  exit /b 1
)

echo [1/2] Installation des dependances...
call npm install
if %errorlevel% neq 0 (
  echo Erreur lors de l'installation des dependances.
  pause
  exit /b 1
)

echo [2/2] Lancement de l'application de presentation...
call npm run dev -- --host 0.0.0.0 --open
pause
