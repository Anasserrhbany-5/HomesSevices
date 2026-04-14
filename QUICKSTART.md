# Quick Start Guide

## 🚀 Démarrage rapide

### Prérequis

- Node.js et npm
- PHP 7.4+
- MySQL/MariaDB
- Apache ou autre serveur web

### 1️⃣ Configuration du Backend

```bash
# Créer la base de données
mysql -u root < backend/database/schema.sql

# Créer l'utilisateur admin
php backend/scripts/create_admin.php

# Vérifier la configuration
# Éditez backend/config/database.php si nécessaire
```

### 2️⃣ Configuration du Frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

L'application devrait être disponible à **http://localhost:5173**

### 3️⃣ Connexion

- **Email:** admin@admin.com
- **Mot de passe:** Admin1234!

## 📁 Structure des dossiers

```
frontend/   ← Application React
backend/    ← API PHP
```

## 🔧 Commandes utiles

### Frontend

```bash
cd frontend

# Développement
npm run dev

# Build pour production
npm run build

# Preview du build
npm run preview

# Linter
npm run lint
```

### Backend

```bash
php backend/scripts/create_admin.php    # Créer/réinitialiser admin
```

## 🌐 Configuration API

- **URL locale:** `http://localhost/gestion-travaux-domiciles4/backend/index.php`
- **Proxy Vite:** `/api` → Backend

## 📚 Documentation complète

- [README.md](README.md) - Vue d'ensemble
- [STRUCTURE.md](STRUCTURE.md) - Architecture détaillée
- [DEPLOYMENT.md](DEPLOYMENT.md) - Guide de déploiement
- [frontend/README.md](frontend/README.md) - Documentation frontend
- [backend/README.md](backend/README.md) - Documentation backend

## 🆘 Problèmes courants

### "Invalid credentials" lors de la connexion

```bash
# Réinitialiser le mot de passe admin
php backend/scripts/create_admin.php
```

### Port 5173 déjà en utilisation

```bash
# Changer le port dans frontend/vite.config.js ou:
npm run dev -- --port 5174
```

### Erreur de base de données

1. Vérifier que MySQL est en cours d'exécution
2. Vérifier la configuration dans `backend/config/database.php`
3. Vérifier que la base de données `home_services` existe

## 🚢 Déploiement

Voir [DEPLOYMENT.md](DEPLOYMENT.md) pour les instructions complètes sur:
- Frontend (Vercel, Netlify, etc.)
- Backend (Serveur propre, cPanel, etc.)

## ✅ Checklist de déploiement

- [ ] Frontend buildé (`npm run build`)
- [ ] Backend configuré avec les vrais identifiants DB
- [ ] JWT secret mise à jour dans `backend/utils/jwt.php`
- [ ] CORS configuré correctement
- [ ] HTTPS activé
- [ ] Variables d'environnement du frontend configurées
- [ ] Tests end-to-end effectués

## 🔐 Sécurité

- Ne commitez JAMAIS `.env` ou les identifiants
- Changez les mots de passe par défaut en production
- Utilisez des variables d'environnement
- Activez HTTPS en production
- Validez les entrées côté backend

## 💡 Tips

- Consultez la console navigateur pour les erreurs frontend
- Consultez `backend/logs/` pour les erreurs du backend
- Utilisez les DevTools React pour déboguer
- Testez les appels API avec Postman ou curl

---

**Besoin d'aide?** Consultez les fichiers README détaillés ou la documentation du projet.
