from pydantic import BaseModel, EmailStr
from typing import Optional

from app.models import Role

class UserRead(BaseModel):
    id: int
    first_name: str
    last_name: str
    address: str
    email: EmailStr
    role: Role
    doctor_code: Optional[str] = None

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    first_name: str
    last_name: str
    address: str
    email: EmailStr
    password: str
    role: Role

class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    address: Optional[str] = None
    email: Optional[str] = None
    password: Optional[str] = None

class PasswordChange(BaseModel):
    current_password: str
    new_password: str