from fastapi import APIRouter, HTTPException, status
from sqlmodel import select
from datetime import datetime, timezone
from typing import List

from app.database import SessionDep
from app.models import Message
from app.schemas import MessageCreate, MessageUpdate, MessageRead
from app.auth import AuthDep

router = APIRouter(prefix="/messages", tags=["Messages"])

@router.get("/", response_model=List[MessageRead])
def get_messages(session: SessionDep, current_user: AuthDep):
    messages = session.exec(
        select(Message)
        .where(
            (Message.sender_id == current_user.id) |
            (Message.receiver_id == current_user.id)
        )
        .order_by(Message.timestamp.desc())
    ).all()
    return messages

@router.get("/{user_id}", response_model=List[MessageRead])
def get_messages(user_id: int, session: SessionDep, current_user: AuthDep):
    messages = session.exec(
        select(Message).where(
            ((Message.sender_id == current_user.id) & (Message.receiver_id == user_id)) |
            ((Message.sender_id == user_id) & (Message.receiver_id == current_user.id))
        ).order_by(Message.timestamp)
    ).all()
    return messages

@router.get("/{message_id}", response_model=MessageRead)
def get_message(message_id: int, session: SessionDep, current_user: AuthDep):
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Message not found")
    if current_user.id not in (message.sender_id, message.receiver_id):
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Forbidden")
    return message

@router.get("/unread", response_model=List[MessageRead])
def get_unread_messages(session: SessionDep, current_user: AuthDep):
    messages = session.exec(
        select(Message)
        .where(
            (Message.receiver_id == current_user.id) &
            (Message.read == False)
        )
        .order_by(Message.timestamp.desc())
    ).all()
    return messages

@router.post("/", response_model=MessageRead)
def create_message(message: MessageCreate, session: SessionDep, current_user: AuthDep):
    new_message = Message(**message.model_dump(), sender_id=current_user.id)
    session.add(new_message)
    session.commit()
    session.refresh(new_message)
    return new_message

@router.put("/{message_id}", response_model=MessageRead)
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
    message.edited = True
    message.timestamp = datetime.now(timezone.utc)
    session.add(message)
    session.commit()
    session.refresh(message)
    return message

@router.put("/{message_id}/read", response_model=MessageRead)
def mark_message_as_read(
    message_id: int, 
    session: SessionDep, 
    updated: MessageUpdate,
    current_user: AuthDep
):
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