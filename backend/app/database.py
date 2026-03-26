"""MongoDB async client using Motor with connection pooling and index management."""

import logging
from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from app.config import get_settings

logger = logging.getLogger(__name__)

_client: AsyncIOMotorClient | None = None
_db: AsyncIOMotorDatabase | None = None


async def connect_db() -> None:
    """Initialize MongoDB connection with connection pooling."""
    global _client, _db
    settings = get_settings()
    logger.info(f"Connecting to MongoDB at {settings.mongo_url[:30]}...")

    _client = AsyncIOMotorClient(
        settings.mongo_url,
        maxPoolSize=settings.mongo_max_pool_size,
        minPoolSize=settings.mongo_min_pool_size,
        serverSelectionTimeoutMS=5000,
        connectTimeoutMS=5000,
    )
    _db = _client[settings.mongo_db]

    # Verify connection
    await _client.admin.command("ping")
    logger.info(f"Connected to MongoDB database: {settings.mongo_db}")

    # Create indexes
    await create_indexes()


async def close_db() -> None:
    """Close MongoDB connection."""
    global _client, _db
    if _client:
        _client.close()
        _client = None
        _db = None
        logger.info("MongoDB connection closed")


def get_db() -> AsyncIOMotorDatabase:
    """Get database instance."""
    if _db is None:
        raise RuntimeError("Database not initialized. Call connect_db() first.")
    return _db


async def create_indexes() -> None:
    """Create MongoDB indexes for optimal query performance."""
    db = get_db()

    # Scripts collection indexes
    scripts = db.scripts
    await scripts.create_index("code", unique=True)
    await scripts.create_index("group")
    await scripts.create_index("type")
    await scripts.create_index("direction")
    await scripts.create_index("status")
    await scripts.create_index("regions")
    await scripts.create_index("name")
    await scripts.create_index([("name", "text"), ("description", "text")])

    # Languages collection indexes
    languages = db.languages
    await languages.create_index("code", unique=True)
    await languages.create_index("iso_639_3", unique=True, sparse=True)
    await languages.create_index("script")
    await languages.create_index("region")
    await languages.create_index("status")
    await languages.create_index("family")
    await languages.create_index("sub_family")
    await languages.create_index("speakers")
    await languages.create_index("name")
    await languages.create_index("countries")
    await languages.create_index(
        [("name", "text"), ("native_name", "text"), ("description", "text")]
    )

    # Users collection indexes
    users = db.users
    await users.create_index("email", unique=True)
    await users.create_index("username", unique=True)

    logger.info("MongoDB indexes created successfully")
