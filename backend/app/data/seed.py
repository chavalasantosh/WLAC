"""Seed orchestrator — populates MongoDB from JSON seed files."""

import json
import logging
import os
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List

logger = logging.getLogger(__name__)

DATA_DIR = Path(__file__).parent


async def _load_json_files(subdir: str) -> List[Dict[str, Any]]:
    """Load and merge all JSON files in a subdirectory."""
    dir_path = DATA_DIR / subdir
    all_items = []

    if not dir_path.exists():
        logger.warning(f"Data directory not found: {dir_path}")
        return all_items

    for json_file in sorted(dir_path.glob("*.json")):
        logger.info(f"Loading {json_file.name}...")
        with open(json_file, "r", encoding="utf-8") as f:
            items = json.load(f)
            if isinstance(items, list):
                all_items.extend(items)
            elif isinstance(items, dict):
                all_items.append(items)

    return all_items


async def seed_scripts() -> int:
    """Seed scripts collection from JSON files."""
    from app.database import get_db

    db = get_db()
    scripts = await _load_json_files("scripts")

    if not scripts:
        logger.warning("No script data found to seed")
        return 0

    # Add timestamps
    now = datetime.utcnow()
    for script in scripts:
        script.setdefault("created_at", now)
        script.setdefault("updated_at", now)

    # Upsert scripts
    count = 0
    for script in scripts:
        await db.scripts.update_one(
            {"code": script["code"]},
            {"$set": script},
            upsert=True,
        )
        count += 1

    logger.info(f"Seeded {count} scripts")
    return count


async def seed_languages() -> int:
    """Seed languages collection from JSON files."""
    from app.database import get_db

    db = get_db()
    languages = await _load_json_files("languages")

    if not languages:
        logger.warning("No language data found to seed")
        return 0

    # Add timestamps
    now = datetime.utcnow()
    for lang in languages:
        lang.setdefault("created_at", now)
        lang.setdefault("updated_at", now)
        # Set iso_639_3 from code if not present
        lang.setdefault("iso_639_3", lang.get("code", ""))

    # Upsert languages
    count = 0
    for lang in languages:
        await db.languages.update_one(
            {"code": lang["code"]},
            {"$set": lang},
            upsert=True,
        )
        count += 1

    logger.info(f"Seeded {count} languages")
    return count


async def seed_all() -> Dict[str, Any]:
    """Seed all collections and optionally index in Elasticsearch."""
    logger.info("=" * 60)
    logger.info("🌐 WLAC Database Seeding Started")
    logger.info("=" * 60)

    script_count = await seed_scripts()
    language_count = await seed_languages()

    # Try to index in Elasticsearch
    es_indexed = False
    try:
        from app.services.search_service import SearchService
        search_service = SearchService()
        await search_service.reindex_all()
        es_indexed = True
        logger.info("✅ Elasticsearch indexing complete")
    except Exception as e:
        logger.warning(f"⚠️ Elasticsearch indexing skipped: {e}")

    result = {
        "scripts_seeded": script_count,
        "languages_seeded": language_count,
        "elasticsearch_indexed": es_indexed,
    }

    logger.info("=" * 60)
    logger.info(f"🎉 Seeding complete: {script_count} scripts, {language_count} languages")
    logger.info("=" * 60)

    return result


# Allow running directly: python -m app.data.seed
if __name__ == "__main__":
    import asyncio
    from app.database import connect_db
    from app.cache import connect_redis
    from app.search import connect_es

    async def main():
        await connect_db()
        try:
            await connect_redis()
        except Exception:
            pass
        try:
            await connect_es()
        except Exception:
            pass
        result = await seed_all()
        print(json.dumps(result, indent=2))

    asyncio.run(main())
