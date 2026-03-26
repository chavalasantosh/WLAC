"""Auth service — JWT creation/validation, user management with bcrypt."""

import logging
from datetime import datetime, timedelta
from typing import Any, Dict, Optional

from jose import JWTError, jwt
from passlib.context import CryptContext

from app.database import get_db
from app.config import get_settings

logger = logging.getLogger(__name__)

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class AuthService:
    """Service for authentication and user management."""

    def __init__(self):
        self.collection_name = "users"

    @property
    def collection(self):
        return get_db()[self.collection_name]

    @staticmethod
    def hash_password(password: str) -> str:
        """Hash a password using bcrypt."""
        return pwd_context.hash(password)

    @staticmethod
    def verify_password(plain_password: str, hashed_password: str) -> bool:
        """Verify a password against its hash."""
        return pwd_context.verify(plain_password, hashed_password)

    @staticmethod
    def create_access_token(data: Dict[str, Any], expires_delta: Optional[timedelta] = None) -> str:
        """Create a JWT access token."""
        settings = get_settings()
        to_encode = data.copy()
        expire = datetime.utcnow() + (
            expires_delta or timedelta(minutes=settings.jwt_access_token_expire_minutes)
        )
        to_encode.update({"exp": expire, "type": "access"})
        return jwt.encode(to_encode, settings.jwt_secret, algorithm=settings.jwt_algorithm)

    @staticmethod
    def create_refresh_token(data: Dict[str, Any]) -> str:
        """Create a JWT refresh token."""
        settings = get_settings()
        to_encode = data.copy()
        expire = datetime.utcnow() + timedelta(days=settings.jwt_refresh_token_expire_days)
        to_encode.update({"exp": expire, "type": "refresh"})
        return jwt.encode(to_encode, settings.jwt_secret, algorithm=settings.jwt_algorithm)

    @staticmethod
    def decode_token(token: str) -> Optional[Dict[str, Any]]:
        """Decode and validate a JWT token."""
        settings = get_settings()
        try:
            payload = jwt.decode(token, settings.jwt_secret, algorithms=[settings.jwt_algorithm])
            return payload
        except JWTError as e:
            logger.warning(f"JWT decode error: {e}")
            return None

    async def register_user(self, username: str, email: str, password: str) -> Dict[str, Any]:
        """Register a new user."""
        existing = await self.collection.find_one({"$or": [{"email": email}, {"username": username}]})
        if existing:
            raise ValueError("User with this email or username already exists")

        user_data = {
            "username": username,
            "email": email,
            "hashed_password": self.hash_password(password),
            "role": "user",
            "is_active": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
        }
        await self.collection.insert_one(user_data)
        return {
            "username": username,
            "email": email,
            "role": "user",
            "is_active": True,
            "created_at": user_data["created_at"],
        }

    async def authenticate_user(self, email: str, password: str) -> Optional[Dict[str, Any]]:
        """Authenticate a user and return tokens."""
        user = await self.collection.find_one({"email": email})
        if not user or not self.verify_password(password, user["hashed_password"]):
            return None
        if not user.get("is_active", True):
            return None

        token_data = {"sub": user["email"], "username": user["username"], "role": user.get("role", "user")}
        settings = get_settings()

        return {
            "access_token": self.create_access_token(token_data),
            "refresh_token": self.create_refresh_token(token_data),
            "token_type": "bearer",
            "expires_in": settings.jwt_access_token_expire_minutes * 60,
        }

    async def refresh_tokens(self, refresh_token: str) -> Optional[Dict[str, Any]]:
        """Refresh access token using a refresh token."""
        payload = self.decode_token(refresh_token)
        if not payload or payload.get("type") != "refresh":
            return None

        user = await self.collection.find_one({"email": payload.get("sub")})
        if not user or not user.get("is_active", True):
            return None

        token_data = {"sub": user["email"], "username": user["username"], "role": user.get("role", "user")}
        settings = get_settings()

        return {
            "access_token": self.create_access_token(token_data),
            "refresh_token": self.create_refresh_token(token_data),
            "token_type": "bearer",
            "expires_in": settings.jwt_access_token_expire_minutes * 60,
        }

    async def get_user_by_email(self, email: str) -> Optional[Dict[str, Any]]:
        """Get user by email."""
        user = await self.collection.find_one({"email": email}, {"_id": 0, "hashed_password": 0})
        return user
