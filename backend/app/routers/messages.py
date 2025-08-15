# *******************************************************
# Nom ......... : routers/messages.py
# Rôle ........ : Route pour la messagerie
# Auteur ...... : Roman Rivero Stasser
# Version ..... : V0.1 du 12/07/2025
# Licence ..... : réalisé dans le cadre du cours de Réalisation de Programme
# ********************************************************

# Import

from fastapi import APIRouter, HTTPException, status
from sqlmodel import select
from datetime import datetime, timezone
from typing import List
# Import de l'app
from app.database import SessionDep
from app.models import Message, User, UserDoctor, Role
from app.schemas import MessageCreate, MessageUpdate, MessageRead
from app.auth import AuthDep
from app.utils.utils import is_linked
# Définition du routeur

router = APIRouter(prefix="/messages", tags=["Messages"])
# Route pour récupérer les messages d'un utilisateur (envoyé et reçu)

@router.get("/", response_model=List[MessageRead])
def get_messages(session: SessionDep, current_user: AuthDep):
    # On cherche tous les messages envoyés ou reçus

    messages = session.exec(
        select(Message)
        .where(
            (Message.sender_id == current_user.id) |
            (Message.receiver_id == current_user.id)
        )
        .order_by(Message.timestamp.desc())
    ).all()
    return messages
# Route pour récupérer les messages non lu
@router.get("/unread", response_model=List[MessageRead])
def get_unread_messages(session: SessionDep, current_user: AuthDep):
# On cherche tout les messages non lus
    messages = session.exec(
        select(Message)
        .where(
            (Message.receiver_id == current_user.id) &
            (Message.read == False)
        )
        .order_by(Message.timestamp.desc())
    ).all()
    return messages
# Route pour les messages envoyés et reçus avec un autre utilisateur
@router.get("/with/{user_id}", response_model=List[MessageRead])
def get_conversation(user_id: int, session: SessionDep, current_user: AuthDep):
    # Si l'autre utilisateur n'existe pas, errer
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
    # On cherche et retourne les messages
    messages = session.exec(
        select(Message).where(
            ((Message.sender_id == current_user.id) & (Message.receiver_id == user_id)) |
            ((Message.sender_id == user_id) & (Message.receiver_id == current_user.id))
        ).order_by(Message.timestamp)
    ).all()
    return messages
# Route pour retrouver un message via son ID
@router.get("/{message_id}", response_model=MessageRead)
def get_message(message_id: int, session: SessionDep, current_user: AuthDep):
# Si le message n'existe pas, erreur
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    if current_user.id not in (message.sender_id, message.receiver_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    return message
# Route pour créer un message
@router.post("/", response_model=MessageRead)
def create_message(message: MessageCreate, session: SessionDep, current_user: AuthDep):
    receiver = session.get(User, message.receiver_id)
    if not receiver:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Receiver not found")
    if not is_linked(session, current_user, receiver):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Not linked")
    new_message = Message(**message.model_dump(), sender_id=current_user.id)
    session.add(new_message)
    session.commit()
    session.refresh(new_message)
    return new_message
# Une route pour mettre à jours un message via son ID
@router.patch("/{message_id}", response_model=MessageRead)
def update_message(
    message_id: int,
    updated: MessageUpdate,
    session: SessionDep,
    current_user: AuthDep
):
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    if message.sender_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    message_data = updated.model_dump(exclude_unset=True)
    for k, v in message_data.items():
        setattr(message, k, v)
 # Base de donnée
    message.edited = True
    message.timestamp = datetime.now(timezone.utc)
    session.add(message)
    session.commit()
    session.refresh(message)
 # Réponse
    return message

# Une route pour modifier un message comme lu
@router.patch("/{message_id}/read", response_model=MessageRead)
def mark_message_as_read(message_id: int, session: SessionDep, current_user: AuthDep):
# Si le message n'existe pas, erreur
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    if message.receiver_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    if not message.read:
        message.read = True
        session.add(message)
        session.commit()
        session.refresh(message)
    return message
# Route pour supprimer un message via son ID
@router.delete("/{message_id}")
def delete_message(message_id: int, session: SessionDep, current_user: AuthDep):
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    if message.sender_id != current_user.id:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    session.delete(message)
    session.commit()
    return {"ok": True}
