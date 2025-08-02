from app.database import SessionDep
from app.models.glycemia import Glycemia, GlycemiaUpdate, GlycemiaCreate
from fastapi import APIRouter, HTTPException
from sqlmodel import select
from typing import List

router = APIRouter(prefix="/glycemias", tags=["Glycemias"])

@router.get("/{glycemia_id}", response_model=Glycemia)
def get_glycemia(glycemia_id: int, session: SessionDep):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=404, detail="Glycemia record not found")
    return glycemia

@router.get("/user/{user_id}", response_model=List[Glycemia])
def get_user_glycemia(user_id: int, session: SessionDep):
    user = session.exec(select(Glycemia).where(Glycemia.user_id == user_id)).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return session.exec(select(Glycemia).where(Glycemia.user_id == user_id)).all()

@router.post("/", response_model=Glycemia)
def create_glycemia(glycemia: GlycemiaCreate, session: SessionDep):
    new_glycemia = Glycemia(**glycemia.model_dump())

    # A faire, ajouter user_id actuel

    session.add(new_glycemia)
    session.commit()
    session.refresh(new_glycemia)
    return new_glycemia

@router.put("/{glycemia_id}", response_model=Glycemia)
def update_glycemia(glycemia_id: int, updated: GlycemiaUpdate, session: SessionDep):
    updated_glycemia = session.get(Glycemia, glycemia_id)
    if not updated_glycemia:
        raise HTTPException(status_code=404, detail="Glycemia record not found")
    
    glycemia_data = updated.model_dump(exclude_unset=True)
    for k, v in glycemia_data.items():
        setattr(updated_glycemia, k, v)
    session.add(updated_glycemia)
    session.commit()
    session.refresh(updated_glycemia)
    return updated_glycemia

@router.delete("/{glycemia_id}")
def delete_glycemia(glycemia_id: int, session: SessionDep):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=404, detail="Glycemia record not found")
    
    session.delete(glycemia)
    session.commit()
    return {"ok": True}