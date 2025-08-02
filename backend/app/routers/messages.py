from app.database import SessionDep
from app.models.message import Message, MessageCreate, MessageUpdate
from fastapi import APIRouter, HTTPException
from sqlmodel import select
from datetime import datetime, timezone
from typing import List

router = APIRouter(prefix="/messages", tags=["Messages"])

@router.get("/{message_id}", response_model=Message)
def get_message(message_id: int, session: SessionDep):
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=404, detail="Message not found")
    return message

@router.get("/", response_model=List[Message])
def get_messages(
    session: SessionDep,
    sender_id: int,
    receiver_id: int,
    ):

    return session.exec(select(Message).where((Message.sender_id == sender_id) & (Message.receiver_id == receiver_id))).all()

@router.post("/", response_model=Message)
def create_message(message: MessageCreate, session: SessionDep):
    new_message = Message(**message.model_dump())
    session.add(new_message)
    session.commit()
    session.refresh(new_message)
    return new_message

@router.put("/{message_id}", response_model=Message)
def update_message(message_id: int, updated: MessageUpdate, session: SessionDep):
    updated_message = session.get(Message, message_id)
    if not updated_message:
        raise HTTPException(status_code=404, detail="Message not found")
    
    message_data = updated.model_dump(exclude_unset=True)
    for k, v in message_data.items():
        setattr(updated_message, k, v)

    updated_message.edited = True
    updated_message.timestamp = datetime.now(timezone.utc)

    session.add(updated_message)
    session.commit()
    session.refresh(updated_message)
    return updated_message

@router.delete("/{message_id}")
def delete_message(message_id: int, session: SessionDep):
    message = session.get(Message, message_id)
    if not message:
        raise HTTPException(status_code=404, detail="Message not found")
    
    session.delete(message)
    session.commit()
    return {"ok": True}