# *******************************************************
# Nom ......... : models/document.py
# Rôle ........ : Modèle des documents
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************


# Import

from enum import Enum
from typing import Optional, TYPE_CHECKING
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime, timezone
# Import de l'app
from app.models import User
# Import pour le typage

if TYPE_CHECKING:
    from .user import User
# Classe pour les types de documents

class DocumentType(str, Enum):
    radiographies = "radiographies"
    ordonnances  = "ordonnances"
    analyses     = "analyses"
    autres       = "autres"

# Modèle d'un document

class Document(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    client_id: int = Field(foreign_key="user.id", index=True)
    uploader_id: int = Field(foreign_key="user.id", index=True)
    document_type: DocumentType
     # Nom du fichier uploadé
    original_filename: str
    # Nom du fichier dans le backend
    stored_filename: str
    # Type de contenu pour le MIME type
    content_type: str

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    # Flag pour un document supprimé

    is_deleted: bool = Field(default=False, index=True)

    client: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Document.client_id]"}
    )
    uploader: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Document.uploader_id]"}
    )
# Permet de remplir le modèle avec les tables externes

Document.model_rebuild()
