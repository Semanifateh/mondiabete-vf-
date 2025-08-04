from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING
from datetime import datetime, timezone

if TYPE_CHECKING:
    from .user import User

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

Message.model_rebuild()
