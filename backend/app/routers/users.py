from app.database import SessionDep
from app.models.user import User
from fastapi import APIRouter, HTTPException

router = APIRouter(prefix="/users", tags=["Clients"])

@router.get("/{user_id}", response_model=User)
def get_user(user_id: int, session: SessionDep):
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="Unit not found")
    return user