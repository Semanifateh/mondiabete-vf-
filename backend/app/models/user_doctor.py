from sqlmodel import SQLModel, Field

class UserDoctor(SQLModel, table=True):
    user_id: int = Field(foreign_key="user.id", primary_key=True)
    doctor_id: int = Field(foreign_key="doctor.id", primary_key=True)
