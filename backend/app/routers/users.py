from app.database import SessionDep
from app.models.user import User, UserCreate, UserUpdate
from app.models.doctor import Doctor
from app.models.user_doctor import UserDoctor
from fastapi import APIRouter, HTTPException
from sqlmodel import select
from typing import List

router = APIRouter(prefix="/users", tags=["Users"])

@router.get("/{user_id}", response_model=User)
def get_user(user_id: int, session: SessionDep):
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@router.post("/", response_model=User)
def create_user(user: UserCreate, session: SessionDep):
    exists = session.exec(select(User).where(User.email == user.email)).first()
    if exists:
        raise HTTPException(status_code=400, detail="Email already exists")
    new_user = User(**user.model_dump())
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    return new_user

@router.put("/{user_id}", response_model=User)
def update_user(user_id: int, updated: UserUpdate, session: SessionDep):
    updated_user = session.get(User, user_id)
    if not updated_user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user_data = updated.model_dump(exclude_unset=True)
    for k, v in user_data.items():
        setattr(updated_user, k, v)

    session.add(updated_user)
    session.commit()
    session.refresh(updated_user)
    return updated_user

@router.delete("/{user_id}")
def delete_user(user_id: int, session: SessionDep):
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    session.delete(user)
    session.commit()
    return {"ok": True}

@router.post("/{user_id}/add-doctor/{doctor_code}")
def add_user_to_doctor(
    session: SessionDep,
    user_id: int,
    doctor_code: str,
    user: User
):
    
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    doctor = session.exec(select(Doctor).where(Doctor.doctor_code == doctor_code)).first()
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")

    if doctor in user.doctors:
        raise HTTPException(status_code=400, detail="Doctor already added")

    user.doctors.append(doctor)
    session.add(user)
    session.commit()
    session.refresh(user)
    return {"message": "Doctor linked", "doctor_id": doctor.id}

@router.get("/{user_id}/doctors", response_model=List[int])
def get_user_doctors(user_id: int, session: SessionDep):
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return session.exec(select(UserDoctor.doctor_id).where(UserDoctor.user_id == user_id))
