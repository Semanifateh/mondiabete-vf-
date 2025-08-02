from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone

class Glycemia(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    value: float
    remarks: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class GlycemiaCreate(SQLModel):
    user_id: int = Field(foreign_key="user.id")
    value: float
    remarks: Optional[str] = None

class GlycemiaUpdate(GlycemiaCreate):
    pass