"""User models for authentication."""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, EmailStr


class UserDocument(BaseModel):
    """User document in MongoDB."""
    username: str
    email: str
    hashed_password: str
    role: str = Field(default="user", description="user or admin")
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


class UserCreate(BaseModel):
    """Schema for user registration."""
    username: str = Field(..., min_length=3, max_length=50)
    email: str = Field(..., description="User email")
    password: str = Field(..., min_length=8, max_length=128)


class UserLogin(BaseModel):
    """Schema for user login."""
    email: str
    password: str


class UserResponse(BaseModel):
    """User response (no password)."""
    username: str
    email: str
    role: str = "user"
    is_active: bool = True
    created_at: Optional[datetime] = None

    model_config = {"from_attributes": True}


class TokenResponse(BaseModel):
    """JWT token response."""
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int


class TokenRefresh(BaseModel):
    """Token refresh request."""
    refresh_token: str
