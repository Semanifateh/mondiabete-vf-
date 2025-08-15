# *******************************************************
# Nom ......... : models/user_doctor.py
# Rôle ........ : Modèle de lien entre docteurs et patients
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************


# Import
from sqlmodel import SQLModel, Field

class UserDoctor(SQLModel, table=True):
    client_id: int = Field(foreign_key="user.id", primary_key=True)
    doctor_id: int = Field(foreign_key="user.id", primary_key=True)
