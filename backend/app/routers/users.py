from app.database import SessionDep
from app.models.user import User, UserCreate
from fastapi import APIRouter, HTTPException
from sqlmodel import select

router = APIRouter(prefix="/users", tags=["Clients"])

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