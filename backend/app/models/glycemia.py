# *******************************************************
# Nom ......... : models/glycemia.py
# Rôle ........ : Modèle des enregistrement glycémique
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************


# Import
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING
from datetime import datetime, timezone

# Import pour le typage
if TYPE_CHECKING:
    from .user import User

# Modèle d'un enregistrement glycemique
class Glycemia(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    client_id: int = Field(foreign_key="user.id")
    value: float
    meal: Optional[str] = None
    before_meal: Optional[bool] = None
    tension: Optional[int] = None
    remarks: Optional[str] = None
    # Moment de la création
    
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    # Relationship
    client: "User" = Relationship(back_populates="glycemias")

# Remplis le modèle avec les tables externes
Glycemia.model_rebuild()
