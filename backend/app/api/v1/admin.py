"""Admin API — Protected endpoints for database management."""

import time
from fastapi import APIRouter, Depends

from app.models.common import SuccessResponse, MetaResponse, HealthCheck
from app.api.deps import require_admin
from app.cache import cache_flush
from app.services.search_service import SearchService
from app.config import get_settings

router = APIRouter(prefix="/admin", tags=["Admin"])
_start_time = time.time()


@router.get("/health")
async def health_check():
    """Deep health check — verifies all service connections. PUBLIC."""
    mongo_status = "healthy"
    redis_status = "healthy"
    es_status = "healthy"

    try:
        from app.database import get_db
        db = get_db()
        await db.command("ping")
    except Exception:
        mongo_status = "unhealthy"

    try:
        from app.cache import get_redis
        r = get_redis()
        await r.ping()
    except Exception:
        redis_status = "unhealthy"

    try:
        from app.search import get_es
        es = get_es()
        await es.info()
    except Exception:
        es_status = "unhealthy"

    settings = get_settings()
    overall = "healthy" if all(
        s == "healthy" for s in [mongo_status, redis_status, es_status]
    ) else "degraded"

    return SuccessResponse(
        data=HealthCheck(
            status=overall,
            mongodb=mongo_status,
            redis=redis_status,
            elasticsearch=es_status,
            version=settings.app_version,
            uptime_seconds=round(time.time() - _start_time, 2),
        ),
        meta=MetaResponse(),
    )


@router.post("/seed")
async def seed_database(user: dict = Depends(require_admin)):
    """Seed database from JSON files. ADMIN ONLY."""
    from app.data.seed import seed_all
    result = await seed_all()
    return SuccessResponse(data=result, meta=MetaResponse())


@router.post("/reindex")
async def reindex(user: dict = Depends(require_admin)):
    """Rebuild Elasticsearch indexes. ADMIN ONLY."""
    search_service = SearchService()
    result = await search_service.reindex_all()
    return SuccessResponse(data=result, meta=MetaResponse())


@router.post("/cache/flush")
async def flush_cache(user: dict = Depends(require_admin)):
    """Flush Redis cache. ADMIN ONLY."""
    await cache_flush()
    return SuccessResponse(data={"flushed": True}, meta=MetaResponse())
