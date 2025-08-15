# *******************************************************
# Nom ......... : schemas/token.py
# Rôle ........ : Schéma pour les routes de login et refresh token
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from pydantic import BaseModel
from app.schemas import UserRead
# Schéma de la réponse de refresh token
class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
# Schéma de la réponse du login
class AuthResponse(BaseModel):
    token: TokenResponse
    user: UserRead
