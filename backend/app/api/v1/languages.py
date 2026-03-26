"""Languages API — Public endpoints for language data."""

from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional

from app.models.common import SuccessResponse, MetaResponse
from app.services.language_service import LanguageService
from app.api.deps import require_auth

router = APIRouter(prefix="/languages", tags=["Languages"])
service = LanguageService()


@router.get("")
async def list_languages(
    region: Optional[str] = Query(None, description="Filter by region"),
    status: Optional[str] = Query(None, description="Filter by endangerment status"),
    script: Optional[str] = Query(None, description="Filter by script code"),
    family: Optional[str] = Query(None, description="Filter by language family"),
    sub_family: Optional[str] = Query(None, description="Filter by sub-family"),
    country: Optional[str] = Query(None, description="Filter by country"),
    min_speakers: Optional[int] = Query(None, ge=0, description="Min speakers"),
    max_speakers: Optional[int] = Query(None, description="Max speakers"),
    written_only: Optional[bool] = Query(None, description="Only languages with scripts"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=500),
    sort_by: str = Query("name", description="Sort field"),
    sort_order: str = Query("asc", regex="^(asc|desc)$"),
):
    """List all languages with rich filtering and pagination. PUBLIC."""
    result = await service.list_languages(
        region=region, status=status, script=script, family=family,
        sub_family=sub_family, country=country, min_speakers=min_speakers,
        max_speakers=max_speakers, written_only=written_only,
        page=page, page_size=page_size, sort_by=sort_by, sort_order=sort_order,
    )
    return SuccessResponse(data=result, meta=MetaResponse())


@router.get("/{code}")
async def get_language(code: str):
    """Get full language detail by ISO 639-3 code. PUBLIC.

    Returns all 30 linguistic data categories including phonetics,
    morphology, grammar, vocabulary, semantics, sociolinguistics,
    history, typology, and discourse.
    """
    language = await service.get_language(code)
    if not language:
        raise HTTPException(status_code=404, detail=f"Language '{code}' not found")
    return SuccessResponse(data=language, meta=MetaResponse())


@router.post("", status_code=201)
async def create_language(data: dict, user: dict = Depends(require_auth)):
    """Create a new language entry. REQUIRES AUTH."""
    result = await service.create_language(data)
    return SuccessResponse(data=result, meta=MetaResponse())


@router.patch("/{code}")
async def update_language(code: str, data: dict, user: dict = Depends(require_auth)):
    """Update a language. REQUIRES AUTH."""
    result = await service.update_language(code, data)
    if not result:
        raise HTTPException(status_code=404, detail=f"Language '{code}' not found")
    return SuccessResponse(data=result, meta=MetaResponse())


@router.delete("/{code}")
async def delete_language(code: str, user: dict = Depends(require_auth)):
    """Delete a language. REQUIRES AUTH."""
    deleted = await service.delete_language(code)
    if not deleted:
        raise HTTPException(status_code=404, detail=f"Language '{code}' not found")
    return SuccessResponse(data={"deleted": True}, meta=MetaResponse())
