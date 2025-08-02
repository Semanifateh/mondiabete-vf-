from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING, List
from .user_doctor import UserDoctor

if TYPE_CHECKING:
    from .doctor import Doctor

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    name: str
    email: str
    password: str
    doctors: List["Doctor"] = Relationship(back_populates="users", link_model=UserDoctor)

class UserCreate(SQLModel):
    first_name: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    password: Optional[str] = None

class UserUpdate(UserCreate):
    pass

User.model_rebuild()
