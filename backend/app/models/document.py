from enum import Enum
from typing import Optional, TYPE_CHECKING
from sqlmodel import SQLModel, Field, Relationship
from datetime import datetime, timezone

from app.models import User

if TYPE_CHECKING:
    from .user import User

class DocumentType(str, Enum):
    radiographies = "radiographies"
    ordonnances  = "ordonnances"
    analyses     = "analyses"
    autres       = "autres"

class Document(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    client_id: int = Field(foreign_key="user.id", index=True)
    uploader_id: int = Field(foreign_key="user.id", index=True)
    document_type: DocumentType
    original_filename: str
    stored_filename: str
    content_type: str
    size_bytes: int
    sha256: Optional[str] = None

    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    is_deleted: bool = Field(default=False, index=True)

    client: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Document.client_id]"}
    )
    uploader: Optional["User"] = Relationship(
        sa_relationship_kwargs={"foreign_keys": "[Document.uploader_id]"}
    )

Document.model_rebuild()