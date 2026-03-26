"""Search API — Global full-text search across scripts and languages."""

from fastapi import APIRouter, Query
from typing import Optional

from app.models.common import SuccessResponse, MetaResponse
from app.services.search_service import SearchService

router = APIRouter(prefix="/search", tags=["Search"])
service = SearchService()


@router.get("")
async def search(
    q: str = Query(..., min_length=1, description="Search query"),
    type: Optional[str] = Query(None, description="Filter: 'script' or 'language'"),
    page: int = Query(1, ge=1),
    page_size: int = Query(20, ge=1, le=100),
):
    """Global full-text search across scripts AND languages. PUBLIC.

    Uses Elasticsearch with fuzzy matching and relevance scoring.
    Results include highlighted matches.
    """
    result = await service.search(
        query=q, type_filter=type, page=page, page_size=page_size,
    )
    return SuccessResponse(data=result, meta=MetaResponse())
