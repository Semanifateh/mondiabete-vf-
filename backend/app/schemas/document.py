from datetime import datetime
from typing import Optional
from sqlmodel import SQLModel
from app.models.document import DocumentType

class DocumentRead(SQLModel):
    id: int
    client_id: int
    uploader_id: int
    type: DocumentType
    original_filename: str
    content_type: str
    created_at: datetime

    class Config:
        from_attributes = True

class DocumentCreate(SQLModel):
    type: DocumentType
    client_id: Optional[int] = None