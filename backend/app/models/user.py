from sqlmodel import SQLModel, Field
from typing import Optional

class Client(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    name: str
    email: str
    password: str