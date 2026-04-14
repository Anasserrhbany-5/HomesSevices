#!/bin/bash
# Script pour initialiser les repos git séparés

echo "=== Configuration des repos git séparés ==="
echo ""

# Frontend
echo "Initialisation du repo frontend..."
cd frontend
git init
git add .
git commit -m "Initial commit - Frontend"
echo "Frontend initialisé"
echo "Pour ajouter le remote: git remote add origin <frontend-repo-url>"
cd ..

echo ""

# Backend
echo "Initialisation du repo backend..."
cd backend
git init
git add .
git commit -m "Initial commit - Backend"
echo "Backend initialisé"
echo "Pour ajouter le remote: git remote add origin <backend-repo-url>"
cd ..

echo ""
echo "=== Repos initialisés ==="
echo ""
echo "Prochaines étapes:"
echo "1. Frontend: cd frontend && git remote add origin <url> && git branch -M main && git push -u origin main"
echo "2. Backend: cd backend && git remote add origin <url> && git branch -M main && git push -u origin main"
