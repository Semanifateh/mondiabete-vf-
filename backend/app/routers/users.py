from app.database import SessionDep
from app.models.user import User, UserCreate, UserUpdate
from fastapi import APIRouter, HTTPException
from sqlmodel import select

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