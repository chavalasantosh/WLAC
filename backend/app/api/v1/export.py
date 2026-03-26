"""Export API — Download data in multiple formats."""

from fastapi import APIRouter, HTTPException, Query
from fastapi.responses import PlainTextResponse, Response

from app.models.common import SuccessResponse, MetaResponse
from app.services.export_service import ExportService

router = APIRouter(prefix="/export", tags=["Export"])
service = ExportService()


@router.get("/stats")
async def export_stats():
    """Get export size estimates before downloading. PUBLIC."""
    stats = await service.get_export_stats()
    return SuccessResponse(data=stats, meta=MetaResponse())


@router.get("/{format}")
async def export_data(
    format: str,
    include: str = Query("all", description="What to include: all, scripts, languages"),
):
    """Export data in the specified format. PUBLIC.

    Supported formats: json, csv, sql, unicode
    """
    if format == "json":
        content = await service.export_json(include)
        return Response(
            content=content,
            media_type="application/json",
            headers={"Content-Disposition": f"attachment; filename=wlac_export.json"},
        )
    elif format == "csv":
        content = await service.export_csv(include)
        return Response(
            content=content,
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename=wlac_export.csv"},
        )
    elif format == "sql":
        content = await service.export_sql(include)
        return PlainTextResponse(
            content=content,
            headers={"Content-Disposition": f"attachment; filename=wlac_export.sql"},
        )
    elif format == "unicode":
        content = await service.export_unicode()
        return PlainTextResponse(
            content=content,
            headers={"Content-Disposition": f"attachment; filename=wlac_unicode.txt"},
        )
    else:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported format '{format}'. Use: json, csv, sql, unicode",
        )
