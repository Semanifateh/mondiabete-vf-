# *******************************************************
# Nom ......... : schemas/user.py
# Rôle ........ : Schémas des utilisateurs
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import date
# Import de l'app
from app.models import Role

class UserRead(BaseModel):
    id: int
    first_name: str
    last_name: str
    address: str
    email: EmailStr
    role: Role
    doctor_code: Optional[str] = None
    nss: Optional[str] = None
    date_of_birth: Optional[date] = None   # <-- AJOUTÉ

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    first_name: str
    last_name: str
    address: str
    email: EmailStr
    password: str
    role: Role
    date_of_birth: date
    nss: Optional[str] = None

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    address: Optional[str] = None
    email: Optional[str] = None
    password: Optional[str] = None
    date_of_birth: Optional[date] = None
    nss: Optional[str] = None


class PasswordChange(BaseModel):
    current_password: str
    new_password: str

