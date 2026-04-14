# Structure du Projet Réorganisé

## Résumé de la réorganisation

Le projet a été restructuré pour sérier le frontend et le backend de manière indépendante.

## Nouvelle structure

```
gestion-travaux-domiciles4/
│
├── frontend/                    # Application React (Vite)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── locales/            # Traductions i18n
│   │   ├── utils/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── i18n.js
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js          # Incluant proxy API
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── .gitignore
│   └── README.md
│
├── backend/                     # API PHP
│   ├── config/
│   │   └── database.php
│   ├── controllers/
│   ├── models/
│   ├── middleware/
│   ├── database/
│   ├── utils/
│   ├── scripts/
│   ├── logs/
│   ├── index.php
│   ├── .gitignore
│   └── README.md
│
├── .git/                        # Git du projet (référence)
├── .gitignore                   # Gitignore principal
├── README.md                    # Documentation principale
├── DEPLOYMENT.md                # Guide de déploiement
├── init-repos.sh                # Script pour init repos git (bash)
├── init-repos.ps1               # Script pour init repos git (PowerShell)
└── rapport_projet.txt           # Rapport du projet

```

## Changements effectués

### ✅ Déplacements de fichiers/dossiers

- `src/` → `frontend/src/`
- `public/` → `frontend/public/`
- `node_modules/` → `frontend/node_modules/`
- `index.html` → `frontend/index.html`
- `package.json` → `frontend/package.json`
- `vite.config.js` → `frontend/vite.config.js`
- `tailwind.config.js` → `frontend/tailwind.config.js`
- `postcss.config.js` → `frontend/postcss.config.js`
- `eslint.config.js` → `frontend/eslint.config.js`
- `.vite/` → `frontend/.vite/`
- `dist/` → `frontend/dist/`

### ✅ Fichiers créés/modifiés

- **frontend/.gitignore** - Ignorer les fichiers spécifiques au frontend
- **backend/.gitignore** - Ignorer les fichiers spécifiques au backend
- **frontend/vite.config.js** - Ajout de proxy API pour développement local
- **frontend/README.md** - Documentation du frontend
- **README.md** - Documentation mise à jour
- **DEPLOYMENT.md** - Guide complet de déploiement séparé
- **init-repos.sh** - Script d'initialisation bash
- **init-repos.ps1** - Script d'initialisation PowerShell

### ✅ Dossiers vides supprimés

- `backend/routes/` (était vide)
- `src/components/dashboard/` (était vide)

### ✅ Commentaires supprimés

- 81 fichiers nettoyés de leurs commentaires

## Configuration des chemins

### Frontend → Backend

Le frontend peut communiquer avec le backend via:
- **Développement local:** `http://localhost/gestion-travaux-domiciles4/backend/index.php`
- **Production:** À configurer en variables d'environnement

### Proxy Vite

Pour le développement, le proxy Vite redirige:
```
/api/* → http://localhost/gestion-travaux-domiciles4/backend/index.php
```

## Usage

### Développement local complet

1. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

2. **Backend:** Doit être accessible via Apache/PHP

### Déploiement séparé

Voir [DEPLOYMENT.md](DEPLOYMENT.md) pour les instructions complètes.

## Identifiants de test

- **Email:** admin@admin.com
- **Mot de passe:** Admin1234!

## Notes importantes

⚠️ **À faire après déploiement séparé:**

1. Créer deux repositories GitHub distincts
2. Pousser `frontend/` vers son repo
3. Pousser `backend/` vers son repo
4. Configurer les URLs API en fonction de l'environnement
5. Mettre à jour les secrets (JWT, API keys) en production

## Support

- Consultez [DEPLOYMENT.md](DEPLOYMENT.md) pour le déploiement
- Consultez [frontend/README.md](frontend/README.md) pour le frontend
- Consultez [backend/README.md](backend/README.md) pour le backend
