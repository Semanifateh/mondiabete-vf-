from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List
from pathlib import Path

class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file="backend/.env")

    DATABASE_URL: str
    SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    REFRESH_TOKEN_EXPIRE_MINUTES: int
    CORS_ORIGINS: List[str] = []
    DOCUMENTS_DIR: str = str((Path(__file__).resolve().parent.parent / "documents").as_posix())

settings = Settings()