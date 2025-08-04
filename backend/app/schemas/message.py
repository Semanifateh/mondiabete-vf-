from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.schemas import UserRead

class MessageRead(BaseModel):
    id: int
    sender: UserRead
    receiver: UserRead
    content: str
    edited: bool
    read: bool
    timestamp: datetime

    class Config:
        from_attributes = True

class MessageCreate(BaseModel):
    receiver_id: int
    content: str

class MessageUpdate(BaseModel):
    content: Optional[str] = None
    read: Optional[bool] = None