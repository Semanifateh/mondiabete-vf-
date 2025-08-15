# *******************************************************
# Nom ......... : routers/documents.py
# Rôle ........ : Route pour la gestion des documents
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from fastapi import APIRouter, UploadFile, File, Form, HTTPException, status, Query
from typing import Optional, List 
from pathlib import Path
import os, uuid, shutil
from sqlmodel import select
from starlette.responses import FileResponse
# Import de l'app
from app.config import settings
from app.schemas import DocumentRead
from app.database import SessionDep
from app.auth import AuthDep
from app.models import DocumentType, Role, User, Document
from app.utils.utils import is_linked, make_dir
# Définition du routeur

router = APIRouter(prefix="/documents", tags=["Documents"])

# Chemin du dossier ou se trouvent les documents
DOCS_DIR = Path(settings.DOCUMENTS_DIR)

# Route pour téléverser un document
@router.post("/", response_model=DocumentRead, status_code=201)
def upload_document(
    session: SessionDep,
    current_user: AuthDep,
    file: UploadFile = File(...),
    type: DocumentType = Form(...),
    client_id: Optional[int] = Form(None),
):
    # Si patient
    if current_user.role == Role.client:
        client = session.get(User, current_user.id)
    # Si docteur
    else:
        # Si pas d'id patient donné, erreur
        if client_id is None:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Doctors are required a client_id")
        client = session.get(User, client_id)
        # Si pas de patient trouvé ou utilisateur est un docteur, erreur

        if not client or client.role != Role.client:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
        # Si docteur et pas lié, erreur
        if not is_linked(session, current_user, client):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")

    if not client:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
    # Métadonnées du fichier
    content_type = file.content_type or "application/octet-stream"
    safe_name = os.path.basename(file.filename or "upload.bin")
    stored_filename = f"{uuid.uuid4().hex}_{safe_name}"

    # Création du dossier si n'existe pas propre au patient
    make_dir(DOCS_DIR / str(client.id))
    dest = DOCS_DIR / str(client.id) / stored_filename

    # On écrit le fichier
    with dest.open("wb") as out:
        shutil.copyfileobj(file.file, out)
    file.file.close()

    # Métadonnées du fichier
    document = Document(
        client_id=client.id,
        uploader_id=current_user.id,
        document_type=type,
        original_filename=safe_name,
        stored_filename=stored_filename,
        content_type=content_type
    )

    # Base de donnée et réponse
    session.add(document)
    session.commit()
    session.refresh(document)
    return document
# Route qui retourne la liste des documents d'un patient
@router.get("/", response_model=List[DocumentRead])
def get_documents(
    session: SessionDep,
    current_user: AuthDep,
    client_id: Optional[int] = Query(None, description="Client id (doctors only)")
):
    if current_user.role == Role.client:
        if client_id and client_id != current_user.id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
        documents = session.exec(
            select(Document)
            .where(
                (Document.is_deleted == False) &
                (Document.client_id == current_user.id)
            )
            .order_by(Document.created_at.desc())
        ).all()
        return documents
    
    else:
        if client_id:
            client = session.get(User, client_id)
            if not client or client.role != Role.client:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Client not found")
            if not is_linked(session, current_user, client):
                raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
            documents = session.exec(
                select(Document)
                .where(
                    (Document.is_deleted == False) &
                    (Document.client_id == client_id)
                )
                .order_by(Document.created_at.desc())
            ).all()
            return documents
        
        else:
            session.refresh(current_user, attribute_names=["clients"])
            allowed_ids = [client.id for client in current_user.clients]
            if not allowed_ids:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Clients not found")
            documents = session.exec(
                select(Document)
                .where(
                    (Document.is_deleted == False) &
                    (Document.client_id.in_(allowed_ids))
                )
                .order_by(Document.created_at.desc())
            ).all()
            return documents
# Route pour télécharger un fichier        
@router.get("/{document_id}/download")
def download_document(document_id: int, session: SessionDep, current_user: AuthDep):
    document = session.get(Document, document_id)
    if not document or document.is_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")

    if current_user.id != document.client_id:
        client = session.get(User, document.client_id)
        if not client or current_user.role != Role.doctor or not is_linked(session, current_user, client):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    # Retrouver le document
    path = DOCS_DIR / str(document.client_id) / document.stored_filename
    # Si il n'existe pas, erreur
    if not path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="File not found")
    return FileResponse(path, media_type=document.content_type, filename=document.original_filename)

# Route pour un document via son ID
@router.get("/{document_id}", response_model=DocumentRead)
def get_document(document_id: int, session: SessionDep, current_user: AuthDep):
    document = session.get(Document, document_id)
    if not document or document.is_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")
    if current_user.id != document.client_id:
        client = session.get(User, document.client_id)
        if not client or current_user.role != Role.doctor or not is_linked(session, current_user, client):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    return document
# Route pour supprimer un document
@router.delete("/{document_id}")
def delete_document(document_id: int, session: SessionDep, current_user: AuthDep):
    document = session.get(Document, document_id)
     # Si le document n'existe pas, erreur
    if not document or document.is_deleted:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Document not found")
    # Si l'utilisateur n'est pas le patient ou le docteur
    if current_user.id not in (document.client_id, document.uploader_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    # Si l'utilisateur est le patient ou le docteur
    if current_user.id == document.uploader_id and current_user.id != document.client_id:
        client = session.get(User, document.client_id)
        if not client or not is_linked(session, current_user, client):
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    # Base de donnée et réponse

    document.is_deleted = True
    session.add(document)
    session.commit()
    return {"ok": True}

