"""Stats API — Dashboard statistics."""

from fastapi import APIRouter
from app.models.common import SuccessResponse, MetaResponse
from app.services.stats_service import StatsService

router = APIRouter(prefix="/stats", tags=["Statistics"])
service = StatsService()


@router.get("")
async def get_stats():
    """Get dashboard statistics. PUBLIC.

    Returns total counts, region breakdowns, script types,
    language families, top languages by speakers, and endangerment data.
    """
    stats = await service.get_dashboard_stats()
    return SuccessResponse(data=stats, meta=MetaResponse())
