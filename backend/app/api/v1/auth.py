"""Auth API — Registration, login, and token refresh."""

from fastapi import APIRouter, HTTPException

from app.models.common import SuccessResponse, MetaResponse
from app.models.user import UserCreate, UserLogin, TokenRefresh
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Authentication"])
service = AuthService()


@router.post("/register", status_code=201)
async def register(data: UserCreate):
    """Register a new user account."""
    try:
        user = await service.register_user(data.username, data.email, data.password)
        return SuccessResponse(data=user, meta=MetaResponse())
    except ValueError as e:
        raise HTTPException(status_code=409, detail=str(e))


@router.post("/login")
async def login(data: UserLogin):
    """Login and receive access + refresh tokens."""
    result = await service.authenticate_user(data.email, data.password)
    if not result:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return SuccessResponse(data=result, meta=MetaResponse())


@router.post("/refresh")
async def refresh(data: TokenRefresh):
    """Refresh access token using a refresh token."""
    result = await service.refresh_tokens(data.refresh_token)
    if not result:
        raise HTTPException(status_code=401, detail="Invalid or expired refresh token")
    return SuccessResponse(data=result, meta=MetaResponse())
