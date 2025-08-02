from fastapi import FastAPI
from .database import engine
from sqlmodel import SQLModel
from contextlib import asynccontextmanager
from app.routers import users

@asynccontextmanager
async def lifespan(app: FastAPI):
    SQLModel.metadata.create_all(engine)
    yield

app = FastAPI(lifespan=lifespan)

app.include_router(users.router)



