"""Language service — CRUD operations with rich filtering for 7000+ languages."""

import logging
from datetime import datetime
from typing import Any, Dict, List, Optional

from app.database import get_db
from app.cache import cached
from app.config import get_settings

logger = logging.getLogger(__name__)


class LanguageService:
    """Service for managing language data with all 30 linguistic categories."""

    def __init__(self):
        self.collection_name = "languages"

    @property
    def collection(self):
        return get_db()[self.collection_name]

    @cached(prefix="languages_list", ttl=1800)
    async def list_languages(
        self,
        region: Optional[str] = None,
        status: Optional[str] = None,
        script: Optional[str] = None,
        family: Optional[str] = None,
        sub_family: Optional[str] = None,
        country: Optional[str] = None,
        min_speakers: Optional[int] = None,
        max_speakers: Optional[int] = None,
        written_only: Optional[bool] = None,
        page: int = 1,
        page_size: int = 50,
        sort_by: str = "name",
        sort_order: str = "asc",
    ) -> Dict[str, Any]:
        """List languages with rich filtering and pagination."""
        query: Dict[str, Any] = {}

        if region:
            query["region"] = region
        if status:
            query["status"] = status
        if script:
            query["script"] = script
        if family:
            query["family"] = family
        if sub_family:
            query["sub_family"] = sub_family
        if country:
            query["countries"] = country
        if min_speakers is not None:
            query.setdefault("speakers", {})["$gte"] = min_speakers
        if max_speakers is not None:
            query.setdefault("speakers", {})["$lte"] = max_speakers
        if written_only:
            query["script"] = {"$ne": ""}

        sort_dir = 1 if sort_order == "asc" else -1
        skip = (page - 1) * page_size

        total = await self.collection.count_documents(query)
        cursor = (
            self.collection.find(query, {"_id": 0})
            .sort(sort_by, sort_dir)
            .skip(skip)
            .limit(page_size)
        )
        items = await cursor.to_list(length=page_size)

        total_pages = max(1, (total + page_size - 1) // page_size)
        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": total_pages,
            "has_next": page < total_pages,
            "has_prev": page > 1,
        }

    @cached(prefix="language_detail", ttl=1800)
    async def get_language(self, code: str) -> Optional[Dict[str, Any]]:
        """Get a single language by ISO 639-3 code."""
        return await self.collection.find_one({"code": code}, {"_id": 0})

    async def create_language(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new language entry."""
        data["created_at"] = datetime.utcnow()
        data["updated_at"] = datetime.utcnow()
        await self.collection.insert_one(data)
        return await self.get_language.__wrapped__(self, data["code"])

    async def update_language(self, code: str, data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update an existing language."""
        update_data = {k: v for k, v in data.items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        result = await self.collection.update_one(
            {"code": code}, {"$set": update_data}
        )
        if result.matched_count == 0:
            return None
        return await self.get_language.__wrapped__(self, code)

    async def delete_language(self, code: str) -> bool:
        """Delete a language by code."""
        result = await self.collection.delete_one({"code": code})
        return result.deleted_count > 0

    async def count_languages(self) -> int:
        """Get total language count."""
        return await self.collection.count_documents({})

    async def get_regions_summary(self) -> List[Dict[str, Any]]:
        """Get language counts by region."""
        pipeline = [
            {"$group": {"_id": "$region", "count": {"$sum": 1}, "total_speakers": {"$sum": "$speakers"}}},
            {"$sort": {"count": -1}},
        ]
        results = []
        async for doc in self.collection.aggregate(pipeline):
            results.append({
                "region": doc["_id"],
                "count": doc["count"],
                "total_speakers": doc["total_speakers"],
            })
        return results

    async def get_families_summary(self) -> List[Dict[str, Any]]:
        """Get language counts by family."""
        pipeline = [
            {"$group": {"_id": "$family", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
            {"$limit": 30},
        ]
        results = []
        async for doc in self.collection.aggregate(pipeline):
            results.append({"family": doc["_id"], "count": doc["count"]})
        return results

    async def get_status_summary(self) -> List[Dict[str, Any]]:
        """Get language counts by endangerment status."""
        pipeline = [
            {"$group": {"_id": "$status", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
        ]
        results = []
        async for doc in self.collection.aggregate(pipeline):
            results.append({"status": doc["_id"], "count": doc["count"]})
        return results
