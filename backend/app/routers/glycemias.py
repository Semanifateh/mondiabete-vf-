from fastapi import APIRouter, HTTPException, status
from typing import List, Optional

from app.database import SessionDep
from app.models import Glycemia, Role, User
from app.schemas import GlycemiaCreate, GlycemiaUpdate, GlycemiaRead
from app.auth import AuthDep

router = APIRouter(prefix="/glycemias", tags=["Glycemias"])

@router.get("/", response_model=List[GlycemiaRead])
def get_glycemias(session: SessionDep, current_user: AuthDep, client_id: Optional[int] = None):
    if current_user.role == Role.client:
        return current_user.glycemias
    if current_user.role == Role.doctor:
        if not client_id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Doctor must specify client_id")
        client = session.get(User, client_id)
        if not client:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
        if current_user not in client.doctors:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not added by client")
        return client.glycemias
    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")

@router.get("/{glycemia_id}", response_model=GlycemiaRead)
def get_glycemia(glycemia_id: int, session: SessionDep, current_user: AuthDep):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Glycemia record not found")
    if glycemia in current_user.glycemias:
        return glycemia
    if current_user.role == Role.doctor:
        client = session.get(User, glycemia.client_id)
        if not client:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
        if current_user not in client.doctors:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not added by client")
        return glycemia
    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")

@router.post("/", response_model=GlycemiaRead)
def create_glycemia(glycemia: GlycemiaCreate, session: SessionDep, current_user: AuthDep):
    if current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only clients can add glycemias")
    new_glycemia = Glycemia(**glycemia.model_dump(), client_id=current_user.id)
    session.add(new_glycemia)
    session.commit()
    session.refresh(new_glycemia)
    return new_glycemia

@router.put("/{glycemia_id}", response_model=GlycemiaRead)
def update_glycemia(
    glycemia_id: int,
    updated: GlycemiaUpdate,
    session: SessionDep,
    current_user: AuthDep
):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Glycemia record not found")
    if glycemia.client_id != current_user.id or current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    glycemia_data = updated.model_dump(exclude_unset=True)
    for k, v in glycemia_data.items():
        setattr(glycemia, k, v)
    session.add(glycemia)
    session.commit()
    session.refresh(glycemia)
    return glycemia

@router.delete("/{glycemia_id}")
def delete_glycemia(glycemia_id: int, session: SessionDep, current_user: AuthDep):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Glycemia record not found")
    if glycemia.client_id != current_user.id or current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    session.delete(glycemia)
    session.commit()
    return {"ok": True}