from sqlmodel import SQLModel, Field
from typing import Optional

class Doctor(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    name: str
    doctor_code: str
    email: str
    password: str

class DoctorCreate(SQLModel):
    first_name: Optional[str] = None
    name: Optional[str] = None
    doctor_code: Optional[str] = None
    email: Optional[str] = None
    password: Optional[str] = None

class DoctorUpdate(DoctorCreate):
    pass