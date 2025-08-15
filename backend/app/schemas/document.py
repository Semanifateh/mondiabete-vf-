# *******************************************************
# Nom ......... : schemas/document.py
# Rôle ........ : Schéma des documents
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel, Field
# Import de l'app

from app.models.document import DocumentType


# Schéma de lecture d'une document (métadonnées)
class DocumentRead(SQLModel):
    id: int
    client_id: int
    uploader_id: int
    document_type: DocumentType
    original_filename: str
    stored_filename: str
    content_type: str
    created_at: datetime
    is_deleted: bool = False  # si tu veux renvoyer aussi ce champ


    class Config:
        from_attributes = True
        allow_population_by_field_name = True
# Schéma de création d'un document
class DocumentCreate(SQLModel):
    type: DocumentType
    client_id: Optional[int] = None
