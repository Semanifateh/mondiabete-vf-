# Présentation MonDiabete

Ajouter une description

## Backend - FastAPI

Backend FastAPI pour la gestion de données de donnée sécurisé entre patients et docteurs :
Inscription, authentification avec Bcrypt et JWT, CORS.
Enregistrement des relevés, Messagerie, Documents médicaux (radiographies, ordonnances, analyses, ...)

### Arborescence du backend

```
.
├── app
│   ├── auth.py
│   ├── config.py
│   ├── database.py
│   ├── main.py
│   ├── models
│   │   ├── document.py
│   │   ├── glycemia.py
│   │   ├── message.py
│   │   ├── user_doctor.py
│   │   └── user.py
│   ├── routers
│   │   ├── auth.py
│   │   ├── documents.py
│   │   ├── glycemias.py
│   │   ├── messages.py
│   │   └── users.py
│   ├── schemas
│   │   ├── document.py
│   │   ├── glycemia.py
│   │   ├── message.py
│   │   ├── token.py
│   │   └── user.py
│   └── utils
│       └── utils.py
├── documents
└── requirements.txt
```

### Prérequis

Python 3.11+ (recommandé)

### Création d'un environnement virtuel

```
python -m venv .venv
source .venv/bin/activate
```

### Installer les dépendances

```
pip install --upgrade pip
pip install -r backend/requirements.txt
```

### Générer un SECRET_KEY

`openssl rand -base64 32`

### Configurer le fichier .env

```
DATABASE_URL=sqlite:///database.db (nom de la base de donnée SQlite)
SECRET_KEY= (Coller la clé ici)
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30 (Temps d'expiration des access token)
REFRESH_TOKEN_EXPIRE_MINUTES=336 (Temps d'expiration des refresh token)
CORS_ORIGINS=["http://localhost:3000","http://localhost:8000"] (Example de CORS pendant le développement)
DOCUMENTS_DIR=documents (Chemin absolu ou relatif du fichier documents par défault dans backend/)
```

### Lancement du serveur développement

`uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --app-dir backend`

Swagger UI: http://127.0.0.1:8000/docs
ReDoc: http://127.0.0.1:8000/redoc

Pour développement rapide sans CORS :

Dans main.py modifier : `allow_origins=["*"]` et `allow_credentials=False`

### Lancement du serveur production

`uvicorn main:app --host 0.0.0.0 --port 80 --app-dir backend`

## Frontend

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
