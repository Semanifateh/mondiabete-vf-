from pydantic import BaseModel
from app.schemas import UserRead

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class AuthResponse(BaseModel):
    token: TokenResponse
    user: UserRead