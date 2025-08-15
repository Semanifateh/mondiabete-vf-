# *******************************************************
# Nom ......... : routers/glycemias.py
# Rôle ........ : Route pour les enregistrement glycémique
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import
from fastapi import APIRouter, HTTPException, status
from typing import List, Optional
# Import de l'app
from app.database import SessionDep
from app.models import Glycemia, Role, User
from app.schemas import GlycemiaCreate, GlycemiaUpdate, GlycemiaRead
from app.auth import AuthDep
# Définition du routeur
router = APIRouter(prefix="/glycemias", tags=["Glycemias"])
# Une route pour récupérer ses relevés si patient, et ceux du patient d'un docteur lié

@router.get("/", response_model=List[GlycemiaRead])
def get_glycemias(session: SessionDep, current_user: AuthDep, client_id: Optional[int] = None):
     # Si patient, on retourne le relevé
    if current_user.role == Role.client:
        return current_user.glycemias
    if current_user.role == Role.doctor:
         # Et l'id du patient n'est pas donnée, erreur

        if not client_id:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Doctor must specify client_id")
        # Si le client n'existe pas, erreur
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
       # Si ils ne sont pas lié, erreur
        if current_user not in client.doctors:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not added by client")
       # Sinon on retourne
        return glycemia
    raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
# Route pour créer un relevé 
	
@router.post("/", response_model=GlycemiaRead)
def create_glycemia(glycemia: GlycemiaCreate, session: SessionDep, current_user: AuthDep):
    # Si un docteur, erreur

    if current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Only clients can add glycemias")
    # On ajoute les données au modèle, on commit dans la base de donnée et on retourne
    new_glycemia = Glycemia(**glycemia.model_dump(), client_id=current_user.id)
    session.add(new_glycemia)
    session.commit()
    session.refresh(new_glycemia)
    return new_glycemia
# Route pour modifier un relevé via son id

@router.put("/{glycemia_id}", response_model=GlycemiaRead)
def update_glycemia(
    glycemia_id: int,
    updated: GlycemiaUpdate,
    session: SessionDep,
    current_user: AuthDep
):
    # Si le relevé n'existe pas, erreur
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
# Route pour supprimer un relevé via son id

@router.delete("/{glycemia_id}")
def delete_glycemia(glycemia_id: int, session: SessionDep, current_user: AuthDep):
    glycemia = session.get(Glycemia, glycemia_id)
    if not glycemia:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Glycemia record not found")
    if glycemia.client_id != current_user.id or current_user.role != Role.client:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
     # Base de donnée et retourn du OK
    session.delete(glycemia)
    session.commit()
    return {"ok": True}
