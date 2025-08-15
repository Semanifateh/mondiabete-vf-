# *******************************************************
# Nom ......... : auth.py
# Rôle ........ : Module définissant quelques fonctions utilitaire pour les mots de pass,
#                 la création et le renouvellement des JWT, l'authentification et l'autorization
#                 des utilisateurs
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from typing import Annotated, Optional
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from datetime import datetime, timezone, timedelta
from sqlmodel import Session, select
import jwt
import bcrypt
# Import de l'app
from app.models import User
from app.config import settings
from app.database import SessionDep

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")
# Comparaison du mot de pass avec le hash dans la base de donnée
def verify_password(plain_password, hashed_password):
    return bcrypt.checkpw(
        bytes(plain_password, encoding="utf-8"),
        bytes(hashed_password, encoding="utf-8"),
    )

# Génère le hash d'un password
def get_password_hash(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
# Crée un token d'accès avec des donnée encodée et une expiration
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": int(expire.timestamp()), "type": "access"})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
# Même chose que le access token mais de type refresh

def create_refresh_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + (expires_delta or timedelta(minutes=settings.REFRESH_TOKEN_EXPIRE_MINUTES))
    to_encode.update({"exp": int(expire.timestamp()), "type": "refresh"})
    return jwt.encode(to_encode, settings.SECRET_KEY, algorithm=settings.ALGORITHM)
# Fonction utilitaire qui retourne un utilisateur via son email
def get_user_by_email(session: Session, email: str) -> Optional[User]:
    return session.exec(select(User).where(User.email == email)).first()

# Fonction utilitaire d'authentification d'un utilisateur via son email et password
def authenticate_user(session: Session, email: str, password: str) -> Optional[User]:
    user = get_user_by_email(session, email)
    if not user or not verify_password(password, user.password):
        return None
    return user
# Fonction utilitaire d'autorization
def get_current_user(session: SessionDep, token: Annotated[str, Depends(oauth2_scheme)]) -> User:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=401, detail="Token expired", headers={"WWW-Authenticate": "Bearer"}
        )
    except jwt.PyJWTError:
        raise credentials_exception
    user = session.get(User, int(user_id))
    if user is None:
        raise credentials_exception
    return user
# Fonction utilitaire qui decode un token d'accès
def decode_token(token: str, token_type: str = "access"):
   # Decode le token
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])
         # Si c'est pas un token d'accès
        if payload.get("type") != token_type:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token type")
         # Sinon retourner les données
        return payload
    # Si expiré, erreur
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token expired")
    # Si autre erreur
    except jwt.PyJWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

# Abstraction pour éviter la répétition 
AuthDep = Annotated[User, Depends(get_current_user)]
