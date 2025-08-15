# *******************************************************
# Nom ......... : route/auth.py
# Rôle ........ : Route du login et pour renouveller un token
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import


from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlmodel import select


# Import de l'app
from app.database import SessionDep
from app.schemas import TokenResponse, UserRead, AuthResponse
from app.models import User
from app.auth import authenticate_user, create_access_token, decode_token, create_refresh_token


# Définission du routeur
router = APIRouter(prefix="/auth", tags=["Authentication"])
# Route de login, attend une form selon la norme OAuth2
@router.post("/login", response_model=AuthResponse)
def login(session: SessionDep, form_data: OAuth2PasswordRequestForm = Depends()):
    user = authenticate_user(session, form_data.username, form_data.password)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    access_token = create_access_token(data={"sub": str(user.id)})
    refresh_token = create_refresh_token(data={"sub": str(user.id)})
    return {
        "token": TokenResponse(access_token=access_token, refresh_token=refresh_token),
        "user": UserRead.model_validate(user)
    }
# Route pour rafraichir le token

@router.post("/refresh", response_model=AuthResponse)	
def refresh_token(data, session: SessionDep):
   # On décode le refresh token
    payload = decode_token(data.refresh_token, token_type="refresh")
 
    user = session.exec(select(User).where(User.id == user_id)).first()
  # Si impossible, erreur
  
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
   # On crée un nouvel access token
    access_token = create_access_token(data={"sub": str(user.id)})
    new_refresh_token = create_refresh_token(data={"sub": str(user.id)})
  # On retourne selon le schéma AuthResponse
    return {
        "token": TokenResponse(access_token=access_token, refresh_token=refresh_token),
        "user": UserRead.model_validate(user)
    }
