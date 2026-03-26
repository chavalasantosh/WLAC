"""Background reindex task."""

from app.tasks.celery_app import celery_app


@celery_app.task(name="reindex_all")
def reindex_all_task():
    """Background task to reindex all data in Elasticsearch."""
    import asyncio
    from app.services.search_service import SearchService

    async def _run():
        service = SearchService()
        return await service.reindex_all()

    return asyncio.run(_run())
