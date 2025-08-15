# *******************************************************
# Nom ......... : schemas/glycemia.py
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
# Classe de lecture
class GlycemiaRead(BaseModel):
    id: int
    client: UserRead
    value: float
    remarks: Optional[str] = None
    timestamp: datetime
    tension: Optional[int] = None
    before_meal: Optional[bool] = None	
    meal: Optional[str] = None
    
    class Config:
        from_attributes = True
# Classe de modification
class GlycemiaCreate(BaseModel):
    value: float
    remarks: Optional[str] = None
    tension: Optional[int] = None  
    meal: Optional[str] = None  
    before_meal: Optional[bool] = None
    meal: Optional[str] = None

# Classe de mise à jour
class GlycemiaUpdate(BaseModel):
    value: Optional[float] = None
    remarks: Optional[str] = None
