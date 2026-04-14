# Déploiement Séparé Frontend et Backend

## Architecture

Le projet est maintenant organisé avec deux parties indépendantes:
- **Frontend** - Application React avec Vite
- **Backend** - API PHP

Chaque partie peut être développée, testée et déployée indépendamment.

## Développement local

### Frontend uniquement

```bash
cd frontend
npm install
npm run dev
```

L'application sera disponible à `http://localhost:5173`

Les appels API seront proxifiés vers le backend local via la configuration `vite.config.js`.

### Backend uniquement

Le backend doit être servi par Apache/PHP à l'adresse:
`http://localhost/gestion-travaux-domiciles4/backend/index.php`

## Configuration API

### Pour le développement local

Le frontend utilise `http://localhost/gestion-travaux-domiciles4/backend/index.php` comme BASE_URL (voir `src/utils/api.js`).

Le proxy Vite redirige les appels `/api/*` vers le backend.

### Pour la production

Vous pouvez configurer l'API en variables d'environnement:

**Frontend** - Créez un fichier `.env`:
```
VITE_API_BASE_URL=https://api.example.com
```

Puis importez dans `src/utils/api.js`:
```javascript
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost/gestion-travaux-domiciles4/backend/index.php';
```

## Déploiement Frontend

### Sur Vercel, Netlify, ou autre CDN

1. Créez un repository GitHub séparé pour le frontend
2. Liez-le à votre service de déploiement
3. Configurez les variables d'environnement
4. Déployez automatiquement à chaque push

```bash
npm run build
# Le dossier 'dist/' contient les fichiers à déployer
```

### Sur votre propre serveur

```bash
npm run build
# Uploadez le contenu de 'dist/' à votre serveur web
```

## Déploiement Backend

### Sur votre serveur

1. Configurer la base de données dans `backend/config/database.php`
2. Uploader le dossier `backend/` à votre serveur
3. Créer la base de données avec `backend/database/schema.sql`
4. Exécuter `backend/scripts/create_admin.php`

### Configuration de sécurité

- Mise à jour de `backend/config/database.php` avec les identifiants de production
- Mise à jour du secret JWT dans `backend/utils/jwt.php`
- Activation de CORS approprié dans `backend/middleware/cors.php`
- Activation de HTTPS

## Structure git recommandée

```
GitHub Organization
├── frontend-repo (public ou privé)
│   └── code du dossier frontend/
├── backend-repo (privé si possible)
│   └── code du dossier backend/
└── main-repo (documentation)
    └── ce fichier + README principal
```

## Initialiser les repos séparés

### Frontend

```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-frontend-repo-url>
git branch -M main
git push -u origin main
```

### Backend

```bash
cd backend
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-backend-repo-url>
git branch -M main
git push -u origin main
```

## Continuité du développement

Après les premiers déploiements, vous pouvez:

1. Cloner le frontend depuis son repo:
   ```bash
   git clone <frontend-repo-url> frontend
   ```

2. Cloner le backend depuis son repo:
   ```bash
   git clone <backend-repo-url> backend
   ```

3. Travailler indépendamment dans chaque dossier

## Notes importantes

- Le frontend et le backend ne doivent PAS être dans le même repository git
- Chaque partie a son propre `.gitignore`
- Les chemins API doivent être configurables (variables d'environnement)
- Testez toujours les appels API cross-origin (CORS)
- Mettez à jour les URLs en fonction de l'environnement (dev/prod)
