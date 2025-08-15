# *******************************************************
# Nom ......... : models/user.py
# Rôle ........ : Modèle d'un utilisateur
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import
from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING, List
from enum import Enum
# Import de l'app

from .user_doctor import UserDoctor
from datetime import date

	# Import seulement pour le typage

if TYPE_CHECKING:
    from .glycemia import Glycemia
    from .message import Message
# Classe utilitaire pour les rôles possibles

class Role(str, Enum):
    client = "client"
    doctor = "doctor"

# Modèle d'un utilisateur pour la base de donnée

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    address: str
    date_of_birth: date
    nss: Optional[str] = Field(default=None, index=True, unique=True)
    email: str = Field(index=True, unique=True)
    password: str
    role: Role
    doctor_code: Optional[str] = Field(default=None, index=True, unique=True)


    # Champs relationnels
    # Liste des patients d'un docteur
    clients: List["User"] = Relationship(
        back_populates="doctors",
        # Lié par la table et modèle UserDoctor

        link_model=UserDoctor,
        sa_relationship_kwargs={
            "primaryjoin": "User.id==UserDoctor.doctor_id",
            "secondaryjoin": "User.id==UserDoctor.client_id"
        }
    )

    # Liste des docteurs d'un patient (comme plus haut)

    doctors: List["User"] = Relationship(
        back_populates="clients",
        link_model=UserDoctor,
        sa_relationship_kwargs={
            "primaryjoin": "User.id==UserDoctor.client_id",
            "secondaryjoin": "User.id==UserDoctor.doctor_id"
        }
    )
    # Liste des relevés glycémiques d'un patient

    glycemias: List["Glycemia"] = Relationship(back_populates="client")

    # Liste des messages envoyés 
    sent_messages: List["Message"] = Relationship(
        back_populates="sender", 
        sa_relationship_kwargs={"foreign_keys": "[Message.sender_id]"}
    )
    # Liste des messages reçus

    received_messages: List["Message"] = Relationship(
        back_populates="receiver", 
        sa_relationship_kwargs={"foreign_keys": "[Message.receiver_id]"}
    )

# Permet de construire les relations
User.model_rebuild()
