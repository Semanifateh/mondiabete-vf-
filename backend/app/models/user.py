from sqlmodel import SQLModel, Field, Relationship
from typing import Optional, TYPE_CHECKING, List
from enum import Enum
from .user_doctor import UserDoctor
from datetime import date

if TYPE_CHECKING:
    from .glycemia import Glycemia
    from .message import Message

class Role(str, Enum):
    client = "client"
    doctor = "doctor"

class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    address: str
    date_of_birth: date
    nss: Optional[str] = Field(default=None, index=True, unique=True)
    email: str = Field(index=True, unique=True)
    password: str
    role: Role
    doctor_code: Optional[str] = Field(default=None, index=True, unique=True)

    # Relationship
    clients: List["User"] = Relationship(
        back_populates="doctors",
        link_model=UserDoctor,
        sa_relationship_kwargs={
            "primaryjoin": "User.id==UserDoctor.doctor_id",
            "secondaryjoin": "User.id==UserDoctor.client_id"
        }
    )

    doctors: List["User"] = Relationship(
        back_populates="clients",
        link_model=UserDoctor,
        sa_relationship_kwargs={
            "primaryjoin": "User.id==UserDoctor.client_id",
            "secondaryjoin": "User.id==UserDoctor.doctor_id"
        }
    )

    glycemias: List["Glycemia"] = Relationship(back_populates="client")

    sent_messages: List["Message"] = Relationship(
        back_populates="sender", 
        sa_relationship_kwargs={"foreign_keys": "[Message.sender_id]"}
    )

    received_messages: List["Message"] = Relationship(
        back_populates="receiver", 
        sa_relationship_kwargs={"foreign_keys": "[Message.receiver_id]"}
    )

User.model_rebuild()
