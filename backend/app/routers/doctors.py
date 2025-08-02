from app.database import SessionDep
from app.models.doctor import Doctor, DoctorCreate, DoctorUpdate
from app.models.user_doctor import UserDoctor
from fastapi import APIRouter, HTTPException
from sqlmodel import select
import random, string
from typing import List

router = APIRouter(prefix="/doctors", tags=["Doctors"])

def create_doctor_code(length: int = 8) -> str:
    prefix = "DR-"
    suffix = ''.join(random.choices(string.ascii_uppercase + string.digits, k=length))
    return prefix + suffix

@router.get("/{doctor_id}", response_model=Doctor)
def get_doctor(doctor_id: int, session: SessionDep):
    doctor = session.get(Doctor, doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return doctor

@router.post("/", response_model=Doctor)
def create_doctor(doctor: DoctorCreate, session: SessionDep):
    exists = session.exec(select(Doctor).where(Doctor.email == doctor.email)).first()
    if exists:
        raise HTTPException(status_code=400, detail="Email already exists")
    
    while True:
        code = create_doctor_code()
        if not session.exec(select(Doctor).where(Doctor.doctor_code == code)).first():
            break
    
    new_doctor = Doctor(**doctor.model_dump())
    new_doctor.doctor_code = code
    session.add(new_doctor)
    session.commit()
    session.refresh(new_doctor)
    return new_doctor

@router.put("/{doctor_id}", response_model=Doctor)
def update_doctor(doctor_id: int, updated: DoctorUpdate, session: SessionDep):
    updated_doctor = session.get(Doctor, doctor_id)
    if not updated_doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    doctor_data = updated.model_dump(exclude_unset=True)
    for k, v in doctor_data.items():
        setattr(updated_doctor, k, v)

    session.add(updated_doctor)
    session.commit()
    session.refresh(updated_doctor)
    return updated_doctor

@router.delete("/{doctor_id}")
def delete_doctor(doctor_id: int, session: SessionDep):
    doctor = session.get(Doctor, doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    
    session.delete(doctor)
    session.commit()
    return {"ok": True}

@router.get("/{doctor_id}/users", response_model=List[int])
def get_doctor_users(doctor_id: int, session: SessionDep):
    doctor = session.get(Doctor, doctor_id)
    if not doctor:
        raise HTTPException(status_code=404, detail="Doctor not found")
    return session.exec(select(UserDoctor.user_id).where(UserDoctor.doctor_id == doctor_id))
