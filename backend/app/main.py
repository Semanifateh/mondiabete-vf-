# *******************************************************
# Nom ......... : main.py
# Rôle ........ : Entrée de l'application FastAPI, s'assure avec lifespan de créer
#                 la base de donnée si elle n'existe pas. La gestion des CORS se fait ici.
#                 Tout les routes sont également ajoutée à l'application.
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# Interpréteur  : Python 3.11+
# Installation  : Debian/Ubuntu: sudo apt update && sudo apt install python3
#                 Fedora/RHEL: sudo dnf install pyhton3
# Utilisation . : DEV : uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
#                 PROD : uvicorn main:app --host 0.0.0.0 --port 80
# Dépendances . : pip install -r requirements.txt
# ********************************************************

# Import

from fastapi import FastAPI
from sqlmodel import SQLModel
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
# Import de l'app
from app.routers import users, glycemias, messages, auth, documents
from .database import engine
from .config import settings
# Utilisation de lifespan pour crée la base de donnée si elle n'existe pas
@asynccontextmanager
async def lifespan(app: FastAPI):
    SQLModel.metadata.create_all(engine)
    yield

app = FastAPI(lifespan=lifespan)
# CORS middle ware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Route de l'application
app.include_router(users.router)
app.include_router(glycemias.router)
app.include_router(messages.router)
app.include_router(auth.router)
app.include_router(documents.router)

