# MonDiabète

MonDiabète est une plateforme web développée dans le cadre du cours *Réalisation de programme* à l’Université Paris 8 (Licence 2). Elle permet aux patients de suivre leur diabète et aux médecins de consulter à distance les données de santé saisies.

## Fonctionnalités principales

- Saisie et suivi des mesures de glycémie et autres indicateurs de santé
- Visualisation graphique des données
- Messagerie simple entre patients et professionnels de santé
- Gestion de documents médicaux (ordonnances, radiographies, analyses, etc.)

## Équipe et répartition des tâches

- Interface patient
- Interface médecin
- Backend, API et base de données

---

## Backend - FastAPI

Le backend est développé avec FastAPI et assure la gestion sécurisée des données. Il propose :

- Inscription et authentification (Bcrypt + JWT)
- Gestion des relevés de glycémie
- Messagerie entre patients et médecins
- Gestion des documents médicaux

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
├── requirements.txt
└── .env
```

### Prérequis

- Python 3.11+

### Installation

1. Créer un environnement virtuel :

```bash
python -m venv .venv
source .venv/bin/activate
```

2. Installer les dépendances :

```bash
pip install --upgrade pip
pip install -r backend/requirements.txt
```

3. Générer un `SECRET_KEY` :

```bash
openssl rand -base64 32
```

4. Configurer le fichier `.env` :

```
DATABASE_URL=sqlite:///database.db
SECRET_KEY= (Coller la clé ici)
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_MINUTES=336
CORS_ORIGINS=["http://localhost:3000","http://localhost:8000"]
DOCUMENTS_DIR=documents
```

### Lancement

- Développement :

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000 --app-dir backend
```

- Production :

```bash
uvicorn main:app --host 0.0.0.0 --port 80 --app-dir backend
```

Swagger UI : [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)\
ReDoc : [http://127.0.0.1:8000/redoc](http://127.0.0.1:8000/redoc)

---

## Frontend - Next.js

Le frontend est développé avec [Next.js](https://nextjs.org) et TypeScript. Il propose des interfaces distinctes pour patients et médecins.

### Arborescence du frontend

```
src
├── app
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── LoginForm.tsx
│   ├── medecin
│   │   ├── documents
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── messages
│   │   │   └── page.tsx
│   │   ├── page.tsx
│   │   ├── Parametres
│   │   │   └── page.tsx
│   │   ├── patients
│   │   │   ├── [id]
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   └── profile
│   │       └── page.tsx
│   ├── page.tsx
│   ├── patient
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── sections
│   │   │   ├── Accueil.tsx
│   │   │   ├── Aide.tsx
│   │   │   ├── Carnet.tsx
│   │   │   ├── Chat.tsx
│   │   │   ├── Deconnexion.tsx
│   │   │   ├── Documents.tsx
│   │   │   ├── Historique.tsx
│   │   │   ├── Medecins.tsx
│   │   │   ├── Profil.tsx
│   │   │   └── Statistiques.tsx
│   │   └── Sidebar.tsx
│   ├── README.md
│   ├── register
│   │   └── page.tsx
│   └── RegisterForm.tsx
├── components
│   └── ui
│       ├── accordion.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       └── title.tsx
└── lib
    ├── api.ts
    ├── auth.ts
    └── utils.ts
```

### Lancement

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) pour voir le résultat.

---

## Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Vercel Deployment](https://nextjs.org/docs/app/building-your-application/deploying)

