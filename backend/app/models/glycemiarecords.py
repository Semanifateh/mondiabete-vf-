from sqlmodel import SQLModel, Field
from typing import Optional
from datetime import datetime, timezone

class DiabetesRecord(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    client_id: int = Field(foreign_key="user.id")
    value: str
    remarks: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))