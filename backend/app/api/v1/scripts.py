"""Scripts API — Public endpoints for writing systems."""

from fastapi import APIRouter, Depends, HTTPException, Query
from typing import Optional

from app.models.common import SuccessResponse, MetaResponse
from app.services.script_service import ScriptService
from app.api.deps import require_auth

router = APIRouter(prefix="/scripts", tags=["Scripts"])
service = ScriptService()


@router.get("")
async def list_scripts(
    type: Optional[str] = Query(None, description="Filter by script type"),
    direction: Optional[str] = Query(None, description="Filter by direction"),
    region: Optional[str] = Query(None, description="Filter by region"),
    status: Optional[str] = Query(None, description="Filter by status"),
    group: Optional[str] = Query(None, description="Filter by group"),
    page: int = Query(1, ge=1),
    page_size: int = Query(50, ge=1, le=200),
    sort_by: str = Query("name", description="Sort field"),
    sort_order: str = Query("asc", regex="^(asc|desc)$"),
):
    """List all scripts with optional filtering and pagination. PUBLIC."""
    result = await service.list_scripts(
        type=type, direction=direction, region=region,
        status=status, group=group, page=page, page_size=page_size,
        sort_by=sort_by, sort_order=sort_order,
    )
    return SuccessResponse(data=result, meta=MetaResponse())


@router.get("/{code}")
async def get_script(code: str):
    """Get a single script by ISO 15924 code with full character data. PUBLIC."""
    script = await service.get_script(code)
    if not script:
        raise HTTPException(status_code=404, detail=f"Script '{code}' not found")
    return SuccessResponse(data=script, meta=MetaResponse())


@router.get("/{code}/languages")
async def get_script_languages(code: str):
    """Get all languages using a specific script. PUBLIC."""
    script = await service.get_script(code)
    if not script:
        raise HTTPException(status_code=404, detail=f"Script '{code}' not found")
    languages = await service.get_script_languages(code)
    return SuccessResponse(data=languages, meta=MetaResponse())


@router.post("", status_code=201)
async def create_script(data: dict, user: dict = Depends(require_auth)):
    """Create a new script. REQUIRES AUTH."""
    result = await service.create_script(data)
    return SuccessResponse(data=result, meta=MetaResponse())


@router.patch("/{code}")
async def update_script(code: str, data: dict, user: dict = Depends(require_auth)):
    """Update a script. REQUIRES AUTH."""
    result = await service.update_script(code, data)
    if not result:
        raise HTTPException(status_code=404, detail=f"Script '{code}' not found")
    return SuccessResponse(data=result, meta=MetaResponse())


@router.delete("/{code}")
async def delete_script(code: str, user: dict = Depends(require_auth)):
    """Delete a script. REQUIRES AUTH."""
    deleted = await service.delete_script(code)
    if not deleted:
        raise HTTPException(status_code=404, detail=f"Script '{code}' not found")
    return SuccessResponse(data={"deleted": True}, meta=MetaResponse())
