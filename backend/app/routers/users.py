from fastapi import APIRouter, HTTPException, status
from sqlmodel import select
from typing import List

from app.auth import AuthDep
from app.database import SessionDep
from app.models import User, UserDoctor, Role
from app.utils import generate_doctor_code
from app.schemas import UserUpdate, UserCreate, UserRead, PasswordChange
from app.auth import get_password_hash, verify_password

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("/", response_model=UserRead)
def create_user(user: UserCreate, session: SessionDep):

    if session.exec(select(User).where(User.email == user.email)).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Email already exists")
    
    if user.ssn and session.exec(select(User).where(User.ssn == user.ssn)).first():
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="SSN already exists")
    
    code = None
    if user.role == Role.doctor:
        while True: 
            code = generate_doctor_code()
            if not session.exec(select(User).where(User.doctor_code == code)).first():
                break
    
    user_data = user.model_dump(exclude={"password", "doctor_code"})
    user_data["doctor_code"] = code
    user_data["password"] = get_password_hash(user.password)
    new_user = User(**user_data)
    
    session.add(new_user)
    session.commit()
    session.refresh(new_user)
    return new_user

@router.get("/me", response_model=UserRead)
def get_me(current_user: AuthDep):
    return current_user

@router.put("/me", response_model=UserRead)
def update_user(updated: UserUpdate, session: SessionDep, current_user: AuthDep):
    user = session.get(User, current_user.id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    
    user_data = updated.model_dump(exclude_unset=True)
    for k, v in user_data.items():
        setattr(user, k, v)

    if user.ssn:
        if session.exec(select(User).where((User.ssn == user.ssn) & (User.id != user.id))).first():
            raise HTTPException(status_code=400, detail="SSN already exists")

    session.add(user)
    session.commit()
    session.refresh(user)
    return user

@router.delete("/me")
def delete_user(session: SessionDep, current_user: AuthDep):
    user = session.get(User, current_user.id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    
    session.delete(user)
    session.commit()
    return {"ok": True}

@router.post("/add-doctor/{doctor_code}")
def add_doctor(doctor_code: str, session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Only clients can add doctors")
    
    doctor = session.exec(select(User).where(User.doctor_code == doctor_code)).first()
    if not doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Doctor not found")
    
    if doctor in current_user.doctors:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Doctor already added")

    link = UserDoctor(client_id=current_user.id, doctor_id=doctor.id)
    session.add(link)
    session.commit()
    return {"message": "Doctor linked"}

@router.get("/me/doctors", response_model=List[UserRead])
def get_me_doctors(session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User is not a client")
    client = session.get(User, current_user.id)
    return client.doctors

@router.get("/me/clients", response_model=List[UserRead])
def get_my_clients(session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Only doctors have clients")
    doctor = session.get(User, current_user.id)
    return doctor.clients

@router.get("/{user_id}", response_model=UserRead)
def get_linked_user(user_id: int, session: SessionDep, current_user: AuthDep):

    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    
    if current_user.role == Role.doctor and user.role == Role.client:
        link = session.get(UserDoctor, (user.id, current_user.id))
        if not link:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
        return user

    if current_user.role == Role.client and user.role == Role.doctor:
        link = session.get(UserDoctor, (current_user.id, user.id))
        if not link:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
        return user

    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")

@router.post("/me/password")
def change_my_password(body: PasswordChange, session: SessionDep, current_user: AuthDep):
    if not verify_password(body.current_password, current_user.password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Current password is incorrect")
    if verify_password(body.new_password, current_user.password):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="New password must be different")
    current_user.password = get_password_hash(body.new_password)
    session.add(current_user)
    session.commit()
    return {"ok": True}

@router.delete("/me/doctors/{doctor_id}")
def remove_doctor(doctor_id: int, session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only clients can remove doctors")
    doctor = session.get(User, doctor_id)
    if not doctor or doctor.role != Role.doctor:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Doctor not found")
    link = session.get(UserDoctor, (current_user.id, doctor_id))
    if not link:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Link not found")
    session.delete(link)
    session.commit()
    return {"ok": True}

@router.delete("/me/clients/{client_id}")
def remove_client(client_id: int, session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.doctor:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only doctors can remove clients")
    client = session.get(User, client_id)
    if not client or client.role != Role.client:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
    link = session.get(UserDoctor, (client_id, current_user.id))
    if not link:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Link not found")
    session.delete(link)
    session.commit()
    return {"ok": True}