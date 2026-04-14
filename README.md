# Gestion Travaux Domiciles

Application complète de gestion de travaux à domicile avec frontend React et backend PHP.

## Structure du Projet

```
gestion-travaux-domiciles4/
├── frontend/               # Application React (Vite)
│   ├── src/
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── README.md
├── backend/                # API PHP
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── database/
│   ├── config/
│   ├── index.php
│   └── README.md
├── .gitignore
└── README.md               # Ce fichier
```

## Démarrage Rapide

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application sera disponible à `http://localhost:5173`

### Backend

1. Configurer la base de données dans `backend/config/database.php`
2. Créer les tables:
   ```bash
   mysql -u root < backend/database/schema.sql
   ```
3. Créer l'utilisateur admin:
   ```bash
   php backend/scripts/create_admin.php
   ```

## Identifiants par défaut

- **Email:** admin@admin.com
- **Mot de passe:** Admin1234!

## Déploiement Séparé

Chaque partie (frontend et backend) peut être déployée séparément:

### Frontend

```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-frontend-repo-url>
git push -u origin main
```

### Backend

```bash
cd backend
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-backend-repo-url>
git push -u origin main
```

## Technologies

### Frontend
- **React 19** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **i18next** - Internationalization
- **Recharts** - Data visualization

### Backend
- **PHP 7.4+** - Langage
- **MySQL** - Base de données
- **JWT** - Authentication
- **PDO** - Database abstraction

## Fonctionnalités

- 🔐 Authentification JWT
- 👥 Gestion des utilisateurs (Admin, Client, Worker)
- 📋 Gestion des services et demandes
- 💬 Chat en temps réel
- ⭐ Système d'évaluation
- 📊 Statistiques et rapports
- 🌐 Support multilingue (FR, EN, AR)
- 🎨 Interface responsive
- 🌙 Mode sombre

## Configuration

Consultez les fichiers README spécifiques:
- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)

## Support

Pour toute question ou problème, vérifiez les logs dans `backend/logs/`.

