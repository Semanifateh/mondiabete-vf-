from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING, List
from .user_doctor import UserDoctor

if TYPE_CHECKING:
    from .user import User

class Doctor(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    name: str
    doctor_code: str
    email: str
    password: str
    users: List["User"] = Relationship(back_populates="doctors", link_model=UserDoctor)

class DoctorCreate(SQLModel):
    first_name: Optional[str] = None
    name: Optional[str] = None
    email: Optional[str] = None
    password: Optional[str] = None

class DoctorUpdate(DoctorCreate):
    pass

Doctor.model_rebuild()