from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING
from datetime import datetime, timezone

if TYPE_CHECKING:
    from .user import User

class Glycemia(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    client_id: int = Field(foreign_key="user.id")
    value: float
    meal: Optional[str] = None
    before_meal: Optional[bool] = None
    tension: Optional[int] = None
    remarks: Optional[str] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    # Relationship
    client: "User" = Relationship(back_populates="glycemias")

Glycemia.model_rebuild()
