from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    sender_id: int
    receiver_id: int
    content: str
    edited: bool = Field(default=False)
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class MessageCreate(SQLModel):
    sender_id: int
    receiver_id: int
    content: str

class MessageUpdate(SQLModel):
    content: Optional[str] = ""
