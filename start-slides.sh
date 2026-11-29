#!/usr/bin/env bash
set -e

echo "=============================================="
echo "  Lancement du diaporama — Soutenance ADEMA"
echo "=============================================="

if ! command -v node >/dev/null 2>&1; then
  echo "Erreur : Node.js n'est pas installé. Veuillez installer Node.js (v18+)."
  exit 1
fi

echo "[1/2] Installation des dépendances..."
npm install

echo "[2/2] Lancement de l'application de présentation..."
npm run dev -- --host 0.0.0.0 --open
