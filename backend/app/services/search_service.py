"""Search service — Elasticsearch full-text search across scripts and languages."""

import logging
from typing import Any, Dict, List, Optional

from app.search import get_es, delete_indexes
from app.database import get_db
from app.config import get_settings

logger = logging.getLogger(__name__)


class SearchService:
    """Service for full-text search using Elasticsearch."""

    async def search(
        self,
        query: str,
        type_filter: Optional[str] = None,
        page: int = 1,
        page_size: int = 20,
    ) -> Dict[str, Any]:
        """Search across scripts and languages simultaneously."""
        es = get_es()
        settings = get_settings()

        # Build multi-index search
        indices = []
        if type_filter is None or type_filter == "script":
            indices.append(settings.es_scripts_index)
        if type_filter is None or type_filter == "language":
            indices.append(settings.es_languages_index)

        index_str = ",".join(indices)
        from_offset = (page - 1) * page_size

        body = {
            "query": {
                "multi_match": {
                    "query": query,
                    "fields": [
                        "name^3",
                        "native_name^2",
                        "description",
                        "alternate_names",
                        "languages",
                        "sample_text",
                        "family",
                        "group",
                    ],
                    "type": "best_fields",
                    "fuzziness": "AUTO",
                }
            },
            "from": from_offset,
            "size": page_size,
            "highlight": {
                "fields": {
                    "name": {},
                    "description": {"fragment_size": 150},
                    "native_name": {},
                }
            },
        }

        result = await es.search(index=index_str, body=body)

        hits = result["hits"]
        total = hits["total"]["value"]
        items = []

        for hit in hits["hits"]:
            item = hit["_source"]
            item["_score"] = hit["_score"]
            item["_index"] = hit["_index"]
            item["_type"] = "script" if settings.es_scripts_index in hit["_index"] else "language"
            if "highlight" in hit:
                item["_highlight"] = hit["highlight"]
            items.append(item)

        total_pages = max(1, (total + page_size - 1) // page_size)

        return {
            "items": items,
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": total_pages,
            "has_next": page < total_pages,
            "has_prev": page > 1,
            "query": query,
        }

    async def index_script(self, script: Dict[str, Any]) -> None:
        """Index a single script document in Elasticsearch."""
        es = get_es()
        settings = get_settings()
        doc = {k: v for k, v in script.items() if k != "_id"}
        await es.index(
            index=settings.es_scripts_index,
            id=script["code"],
            document=doc,
        )

    async def index_language(self, language: Dict[str, Any]) -> None:
        """Index a single language document in Elasticsearch."""
        es = get_es()
        settings = get_settings()
        doc = {k: v for k, v in language.items() if k != "_id"}
        await es.index(
            index=settings.es_languages_index,
            id=language["code"],
            document=doc,
        )

    async def reindex_all(self) -> Dict[str, int]:
        """Reindex all scripts and languages from MongoDB to Elasticsearch."""
        db = get_db()

        # Delete and recreate indexes
        await delete_indexes()

        # Index scripts
        script_count = 0
        async for script in db.scripts.find({}, {"_id": 0}):
            await self.index_script(script)
            script_count += 1

        # Index languages
        language_count = 0
        async for language in db.languages.find({}, {"_id": 0}):
            await self.index_language(language)
            language_count += 1

        logger.info(f"Reindexed {script_count} scripts and {language_count} languages")
        return {"scripts": script_count, "languages": language_count}
