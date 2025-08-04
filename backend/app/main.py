from fastapi import FastAPI
from sqlmodel import SQLModel
from contextlib import asynccontextmanager

from app.routers import users, glycemias, messages, auth
from .database import engine

@asynccontextmanager
async def lifespan(app: FastAPI):
    SQLModel.metadata.create_all(engine)
    yield

app = FastAPI(lifespan=lifespan)

app.include_router(users.router)
app.include_router(glycemias.router)
app.include_router(messages.router)
app.include_router(auth.router)

