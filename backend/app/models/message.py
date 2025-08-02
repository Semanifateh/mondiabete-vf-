from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sender_type: str # Docteur ou utilisateur?
    sender_id: int
    receiver_id: int
    content: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
