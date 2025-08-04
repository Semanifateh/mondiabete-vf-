from app.schemas.user import UserRead

class TokenResponse(UserRead):
    access_token: str
    token_type: str = "bearer"