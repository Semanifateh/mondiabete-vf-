from sqlmodel import SQLModel, Field

class UserDoctor(SQLModel, table=True):
    client_id: int = Field(foreign_key="user.id", primary_key=True)
    doctor_id: int = Field(foreign_key="user.id", primary_key=True)
