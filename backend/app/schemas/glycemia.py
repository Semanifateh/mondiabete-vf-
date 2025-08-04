from pydantic import BaseModel
from typing import Optional
from datetime import datetime

from app.schemas import UserRead

class GlycemiaRead(BaseModel):
    id: int
    client: UserRead
    value: float
    remarks: Optional[str] = None
    timestamp: datetime

    class Config:
        from_attributes = True

class GlycemiaCreate(BaseModel):
    value: float
    remarks: Optional[str] = None

class GlycemiaUpdate(BaseModel):
    value: Optional[float] = None
    remarks: Optional[str] = None