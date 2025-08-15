# *******************************************************
# Nom ......... : config.py
# Rôle ........ : Classe pydantic_settings qui permet automatiquement d'avoir accès
#                 au configuration dans le projet, elle teste aussi la présence et les 
#                 types des .env
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List
from pathlib import Path

class Settings(BaseSettings):
    # Localisation du fichier .env
    model_config = SettingsConfigDict(env_file="backend/.env")
    # Nom des settings et type correspondant au .env
    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    REFRESH_TOKEN_EXPIRE_MINUTES: int
    CORS_ORIGINS: List[str] = []
    # Ici, on établi un fichier par défault dans backend/ modifiable dans le .env
    DOCUMENTS_DIR: str = str((Path(__file__).resolve().parent.parent / "documents").as_posix())
# Exportation des settings
settings = Settings()
