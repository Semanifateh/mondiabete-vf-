# *******************************************************
# Nom ......... : database.py
# Rôle ........ : Module comportant la logique lié à la création de la base de donnée
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from typing import Annotated
from fastapi import Depends
from sqlmodel import Session, create_engine
# Import de l'app
from .config import settings
# Connection à la base de donnée, connect_args est ici propre à une base de donnée SQLite
engine = create_engine(settings.DATABASE_URL, connect_args={"check_same_thread": False})
# Création des sessions pour les transactions avec la base de donnée
def get_session():
    with Session(engine) as session:
        yield session
# Abstraction pour éviter de se répeter dans toutes les routes
SessionDep = Annotated[Session, Depends(get_session)]
