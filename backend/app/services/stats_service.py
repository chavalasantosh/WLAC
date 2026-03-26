"""Stats service — Dashboard aggregate queries."""

import logging
from typing import Any, Dict

from app.database import get_db
from app.cache import cached

logger = logging.getLogger(__name__)


class StatsService:
    """Service for generating dashboard statistics."""

    @cached(prefix="dashboard_stats", ttl=300)
    async def get_dashboard_stats(self) -> Dict[str, Any]:
        """Get all dashboard statistics in one call."""
        db = get_db()

        total_languages = await db.languages.count_documents({})
        total_scripts = await db.scripts.count_documents({})

        # Status breakdown
        status_pipeline = [
            {"$group": {"_id": "$status", "count": {"$sum": 1}}}
        ]
        status_breakdown = {}
        async for doc in db.languages.aggregate(status_pipeline):
            status_breakdown[doc["_id"]] = doc["count"]

        # Region breakdown
        region_pipeline = [
            {"$group": {"_id": "$region", "count": {"$sum": 1}, "speakers": {"$sum": "$speakers"}}},
            {"$sort": {"count": -1}},
        ]
        regions = []
        async for doc in db.languages.aggregate(region_pipeline):
            regions.append({
                "region": doc["_id"],
                "language_count": doc["count"],
                "total_speakers": doc["speakers"],
            })

        # Script type breakdown
        type_pipeline = [
            {"$group": {"_id": "$type", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
        ]
        script_types = []
        async for doc in db.scripts.aggregate(type_pipeline):
            script_types.append({"type": doc["_id"], "count": doc["count"]})

        # Family breakdown (top 15)
        family_pipeline = [
            {"$group": {"_id": "$family", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
            {"$limit": 15},
        ]
        families = []
        async for doc in db.languages.aggregate(family_pipeline):
            families.append({"family": doc["_id"], "count": doc["count"]})

        # Top languages by speakers
        top_languages = await db.languages.find(
            {}, {"_id": 0, "code": 1, "name": 1, "speakers": 1, "family": 1}
        ).sort("speakers", -1).limit(10).to_list(10)

        # Total speakers
        speakers_pipeline = [
            {"$group": {"_id": None, "total": {"$sum": "$speakers"}}}
        ]
        total_speakers = 0
        async for doc in db.languages.aggregate(speakers_pipeline):
            total_speakers = doc["total"]

        return {
            "total_languages": total_languages,
            "total_scripts": total_scripts,
            "total_speakers": total_speakers,
            "status_breakdown": status_breakdown,
            "regions": regions,
            "script_types": script_types,
            "language_families": families,
            "top_languages_by_speakers": top_languages,
            "endangered_count": status_breakdown.get("endangered", 0)
                + status_breakdown.get("severely_endangered", 0)
                + status_breakdown.get("critical", 0),
        }
