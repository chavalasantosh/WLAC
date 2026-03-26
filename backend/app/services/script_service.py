"""Script service — CRUD operations and business logic for writing systems."""

import logging
from datetime import datetime
from typing import Any, Dict, List, Optional

from app.database import get_db
from app.cache import cached, cache_delete
from app.config import get_settings

logger = logging.getLogger(__name__)


class ScriptService:
    """Service for managing script/writing system data."""

    def __init__(self):
        self.collection_name = "scripts"

    @property
    def collection(self):
        return get_db()[self.collection_name]

    @cached(prefix="scripts_list", ttl=3600)
    async def list_scripts(
        self,
        type: Optional[str] = None,
        direction: Optional[str] = None,
        region: Optional[str] = None,
        status: Optional[str] = None,
        group: Optional[str] = None,
        page: int = 1,
        page_size: int = 50,
        sort_by: str = "name",
        sort_order: str = "asc",
    ) -> Dict[str, Any]:
        """List scripts with filtering and pagination."""
        query: Dict[str, Any] = {}
        if type:
            query["type"] = type
        if direction:
            query["direction"] = direction
        if region:
            query["regions"] = region
        if status:
            query["status"] = status
        if group:
            query["group"] = group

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

        total_pages = (total + page_size - 1) // page_size
        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": total_pages,
            "has_next": page < total_pages,
            "has_prev": page > 1,
        }

    @cached(prefix="script_detail", ttl=3600)
    async def get_script(self, code: str) -> Optional[Dict[str, Any]]:
        """Get a single script by code."""
        return await self.collection.find_one({"code": code}, {"_id": 0})

    async def get_script_languages(self, code: str) -> List[Dict[str, Any]]:
        """Get all languages using a specific script."""
        db = get_db()
        cursor = db.languages.find({"script": code}, {"_id": 0})
        return await cursor.to_list(length=1000)

    async def create_script(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """Create a new script."""
        data["created_at"] = datetime.utcnow()
        data["updated_at"] = datetime.utcnow()
        await self.collection.insert_one(data)
        return await self.get_script.__wrapped__(self, data["code"])

    async def update_script(self, code: str, data: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        """Update an existing script."""
        update_data = {k: v for k, v in data.items() if v is not None}
        update_data["updated_at"] = datetime.utcnow()
        result = await self.collection.update_one(
            {"code": code}, {"$set": update_data}
        )
        if result.matched_count == 0:
            return None
        return await self.get_script.__wrapped__(self, code)

    async def delete_script(self, code: str) -> bool:
        """Delete a script by code."""
        result = await self.collection.delete_one({"code": code})
        return result.deleted_count > 0

    async def count_scripts(self) -> int:
        """Get total script count."""
        return await self.collection.count_documents({})

    async def get_script_types(self) -> List[Dict[str, int]]:
        """Get counts by script type."""
        pipeline = [
            {"$group": {"_id": "$type", "count": {"$sum": 1}}},
            {"$sort": {"count": -1}},
        ]
        results = []
        async for doc in self.collection.aggregate(pipeline):
            results.append({"type": doc["_id"], "count": doc["count"]})
        return results
