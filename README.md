# Vitalite Senior

Application de remise en forme pour les seniors avec coach IA integre.

## Fonctionnalites

- Programme d'exercices sur 4 semaines adapte aux seniors
- Coach IA integre (Gemini) pour des conseils personnalises
- Adaptation des exercices selon vos contraintes physiques
- Suivi de progression avec sauvegarde locale
- Interface accessible et responsive
- Synthese vocale des conseils

## Installation

```bash
# Installer les dependances
npm install

# Configurer l'API Gemini (optionnel)
cp .env.example .env
# Editer .env et ajouter votre cle API

# Lancer en developpement
npm run dev

# Build pour production
npm run build
```

## Configuration API

Pour activer les fonctionnalites IA, creez un fichier `.env` avec votre cle API Gemini :

```
VITE_GEMINI_API_KEY=votre_cle_api
```

Obtenez une cle sur : https://makersuite.google.com/app/apikey

## Structure du projet

```
src/
├── components/
│   ├── ui/           # Composants reutilisables (Button, Card, etc.)
│   ├── layout/       # Header, Footer
│   └── features/     # Composants metier (SessionCard, Chat, etc.)
├── hooks/            # Hooks personnalises
├── services/         # Services API (Gemini)
├── data/             # Donnees du programme
└── utils/            # Utilitaires
```

## Technologies

- React 19 + Vite
- Tailwind CSS
- Lucide React (icones)
- API Gemini (IA)
