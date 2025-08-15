# *******************************************************
# Nom ......... : schemas/message.py
# Rôle ........ : Schéma des enregistrement glycémique
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import
from pydantic import BaseModel
from typing import Optional
from datetime import datetime
# Import de l'app
from app.schemas import UserRead

# Schéma de lecture d'un message
class MessageRead(BaseModel):
    id: int
    sender: UserRead
    receiver: UserRead
    content: str
    edited: bool
    read: bool
    timestamp: datetime

    class Config:
        from_attributes = True
# Schéma pour créer un message
class MessageCreate(BaseModel):
    receiver_id: int
    content: str
# Schéma pour la modification d'un message

class MessageUpdate(BaseModel):
    content: Optional[str] = None
    read: Optional[bool] = None
