"""Redis async client with cache decorator supporting configurable TTLs."""

import json
import logging
import hashlib
from functools import wraps
from typing import Any, Callable, Optional

import redis.asyncio as aioredis
from app.config import get_settings

logger = logging.getLogger(__name__)

_redis: Optional[aioredis.Redis] = None


async def connect_redis() -> None:
    """Initialize Redis connection."""
    global _redis
    settings = get_settings()
    logger.info(f"Connecting to Redis at {settings.redis_url}...")
    _redis = aioredis.from_url(
        settings.redis_url,
        encoding="utf-8",
        decode_responses=True,
        socket_timeout=5,
        socket_connect_timeout=5,
    )
    # Verify connection
    await _redis.ping()
    logger.info("Connected to Redis")


async def close_redis() -> None:
    """Close Redis connection."""
    global _redis
    if _redis:
        await _redis.close()
        _redis = None
        logger.info("Redis connection closed")


def get_redis() -> aioredis.Redis:
    """Get Redis instance."""
    if _redis is None:
        raise RuntimeError("Redis not initialized. Call connect_redis() first.")
    return _redis


async def cache_get(key: str) -> Optional[str]:
    """Get a value from cache."""
    try:
        r = get_redis()
        return await r.get(key)
    except Exception as e:
        logger.warning(f"Cache get failed for key {key}: {e}")
        return None


async def cache_set(key: str, value: str, ttl: int = 300) -> None:
    """Set a value in cache with TTL."""
    try:
        r = get_redis()
        await r.set(key, value, ex=ttl)
    except Exception as e:
        logger.warning(f"Cache set failed for key {key}: {e}")


async def cache_delete(key: str) -> None:
    """Delete a key from cache."""
    try:
        r = get_redis()
        await r.delete(key)
    except Exception as e:
        logger.warning(f"Cache delete failed for key {key}: {e}")


async def cache_flush() -> None:
    """Flush all cache keys."""
    try:
        r = get_redis()
        await r.flushdb()
        logger.info("Redis cache flushed")
    except Exception as e:
        logger.warning(f"Cache flush failed: {e}")


def _make_cache_key(prefix: str, *args: Any, **kwargs: Any) -> str:
    """Generate a deterministic cache key from function arguments."""
    key_data = json.dumps({"args": args, "kwargs": kwargs}, sort_keys=True, default=str)
    key_hash = hashlib.md5(key_data.encode()).hexdigest()
    return f"wlac:{prefix}:{key_hash}"


def cached(prefix: str, ttl: int = 300) -> Callable:
    """Decorator to cache async function results in Redis.

    Args:
        prefix: Cache key prefix (e.g., 'scripts', 'languages')
        ttl: Time-to-live in seconds
    """
    def decorator(func: Callable) -> Callable:
        @wraps(func)
        async def wrapper(*args: Any, **kwargs: Any) -> Any:
            cache_key = _make_cache_key(prefix, *args[1:], **kwargs)

            # Try cache first
            cached_value = await cache_get(cache_key)
            if cached_value is not None:
                return json.loads(cached_value)

            # Execute function
            result = await func(*args, **kwargs)

            # Store in cache
            if result is not None:
                await cache_set(cache_key, json.dumps(result, default=str), ttl)

            return result

        return wrapper
    return decorator
