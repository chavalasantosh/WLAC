"""Common Pydantic models for API responses and pagination."""

from datetime import datetime
from typing import Any, Generic, List, Optional, TypeVar
from pydantic import BaseModel, Field
import uuid

T = TypeVar("T")


class MetaResponse(BaseModel):
    """API response metadata."""
    request_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class SuccessResponse(BaseModel):
    """Standard success response envelope."""
    success: bool = True
    data: Any = None
    meta: MetaResponse = Field(default_factory=MetaResponse)


class ErrorDetail(BaseModel):
    """Error detail object."""
    code: str
    message: str
    details: dict = Field(default_factory=dict)


class ErrorResponse(BaseModel):
    """Standard error response envelope."""
    success: bool = False
    error: ErrorDetail
    meta: MetaResponse = Field(default_factory=MetaResponse)


class PaginatedResponse(BaseModel):
    """Paginated list response."""
    items: List[Any]
    total: int
    page: int
    page_size: int
    total_pages: int
    has_next: bool
    has_prev: bool


class StatusResponse(BaseModel):
    """Simple status response."""
    status: str
    message: str
    details: Optional[dict] = None


class HealthCheck(BaseModel):
    """Health check response."""
    status: str
    mongodb: str
    redis: str
    elasticsearch: str
    version: str
    uptime_seconds: float
