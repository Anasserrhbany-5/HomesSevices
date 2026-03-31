# Frontend - Gestion Travaux Domiciles

## Structure

Application React avec Vite pour la gestion des travaux domiciles.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

L'application sera disponible à `http://localhost:5173`

## Build

```bash
npm run build
```

Le build sera disponible dans le dossier `dist/`

## Lint

```bash
npm run lint
```

## Déploiement

Pour pousser le code frontend séparément:

```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-frontend-repo-url>
git branch -M main
git push -u origin main
```

## Structure des fichiers

- `src/` - Fichiers React
  - `components/` - Composants React
  - `pages/` - Pages de l'application
  - `context/` - Contextes React
  - `hooks/` - Hooks personnalisés
  - `locales/` - Traductions i18n
  - `utils/` - Utilitaires
- `public/` - Fichiers statiques
- `index.html` - Fichier HTML principal
- `vite.config.js` - Configuration Vite
- `tailwind.config.js` - Configuration Tailwind CSS
- `postcss.config.js` - Configuration PostCSS
- `eslint.config.js` - Configuration ESLint
