"""Elasticsearch async client with index management for scripts and languages."""

import logging
from typing import Any, Dict, List, Optional

from elasticsearch import AsyncElasticsearch
from app.config import get_settings

logger = logging.getLogger(__name__)

_es: Optional[AsyncElasticsearch] = None

# ─── Index Mappings ───────────────────────────────────────

SCRIPTS_MAPPING = {
    "mappings": {
        "properties": {
            "code": {"type": "keyword"},
            "name": {"type": "text", "analyzer": "standard", "fields": {"keyword": {"type": "keyword"}}},
            "group": {"type": "keyword"},
            "type": {"type": "keyword"},
            "direction": {"type": "keyword"},
            "unicode_block": {"type": "keyword"},
            "language_count": {"type": "integer"},
            "regions": {"type": "keyword"},
            "description": {"type": "text", "analyzer": "standard"},
            "sample_text": {"type": "text"},
            "languages": {"type": "text", "analyzer": "standard"},
            "status": {"type": "keyword"},
            "characters": {"type": "object", "enabled": False},
            "transliteration": {"type": "object", "enabled": False},
        }
    },
    "settings": {
        "number_of_shards": 1,
        "number_of_replicas": 0,
        "analysis": {
            "analyzer": {
                "autocomplete": {
                    "type": "custom",
                    "tokenizer": "standard",
                    "filter": ["lowercase", "autocomplete_filter"],
                }
            },
            "filter": {
                "autocomplete_filter": {
                    "type": "edge_ngram",
                    "min_gram": 2,
                    "max_gram": 20,
                }
            },
        },
    },
}

LANGUAGES_MAPPING = {
    "mappings": {
        "properties": {
            "code": {"type": "keyword"},
            "name": {"type": "text", "analyzer": "standard", "fields": {"keyword": {"type": "keyword"}}},
            "native_name": {"type": "text"},
            "script": {"type": "keyword"},
            "region": {"type": "keyword"},
            "countries": {"type": "keyword"},
            "speakers": {"type": "long"},
            "status": {"type": "keyword"},
            "family": {"type": "keyword"},
            "sub_family": {"type": "keyword"},
            "iso_639_3": {"type": "keyword"},
            "glottocode": {"type": "keyword"},
            "alternate_names": {"type": "text"},
            "description": {"type": "text", "analyzer": "standard"},
            "sample_sentence": {"type": "text"},
            "sample_translation": {"type": "text"},
            "endangerment_details": {"type": "text"},
        }
    },
    "settings": {
        "number_of_shards": 1,
        "number_of_replicas": 0,
    },
}


async def connect_es() -> None:
    """Initialize Elasticsearch connection."""
    global _es
    settings = get_settings()
    logger.info(f"Connecting to Elasticsearch at {settings.es_url}...")
    _es = AsyncElasticsearch(
        hosts=[settings.es_url],
        request_timeout=30,
        max_retries=3,
        retry_on_timeout=True,
    )
    # Verify connection
    info = await _es.info()
    logger.info(f"Connected to Elasticsearch {info['version']['number']}")

    # Create indexes if they don't exist
    await _ensure_indexes()


async def close_es() -> None:
    """Close Elasticsearch connection."""
    global _es
    if _es:
        await _es.close()
        _es = None
        logger.info("Elasticsearch connection closed")


def get_es() -> AsyncElasticsearch:
    """Get Elasticsearch instance."""
    if _es is None:
        raise RuntimeError("Elasticsearch not initialized. Call connect_es() first.")
    return _es


async def _ensure_indexes() -> None:
    """Create Elasticsearch indexes if they don't exist."""
    settings = get_settings()
    es = get_es()

    for index, mapping in [
        (settings.es_scripts_index, SCRIPTS_MAPPING),
        (settings.es_languages_index, LANGUAGES_MAPPING),
    ]:
        if not await es.indices.exists(index=index):
            await es.indices.create(index=index, body=mapping)
            logger.info(f"Created Elasticsearch index: {index}")
        else:
            logger.info(f"Elasticsearch index already exists: {index}")


async def delete_indexes() -> None:
    """Delete all WLAC Elasticsearch indexes."""
    settings = get_settings()
    es = get_es()

    for index in [settings.es_scripts_index, settings.es_languages_index]:
        if await es.indices.exists(index=index):
            await es.indices.delete(index=index)
            logger.info(f"Deleted Elasticsearch index: {index}")

    await _ensure_indexes()
