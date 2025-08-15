# *******************************************************
# Nom ......... : models/message.py
# Rôle ........ : Modèle des des messages de la messagerie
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

# Modèle d'un message

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sender_id: int = Field(foreign_key="user.id")
    receiver_id: int = Field(foreign_key="user.id")
    content: str
    read: bool = Field(default=False)
    edited: bool = Field(default=False)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    # Relationship
    sender: "User" = Relationship(
        back_populates="sent_messages", 
        sa_relationship_kwargs={"foreign_keys": "[Message.sender_id]"}
    )

    receiver: "User" = Relationship(
        back_populates="received_messages", 
        sa_relationship_kwargs={"foreign_keys": "[Message.receiver_id]"}
    )
# Remplir le modèle avec les tables externes

Message.model_rebuild()
