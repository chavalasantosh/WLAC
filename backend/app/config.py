"""WLAC Configuration — Pydantic Settings for all environment variables."""

from pydantic_settings import BaseSettings
from pydantic import Field
from typing import List
from functools import lru_cache


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # ─── General ──────────────────────────────────────────
    environment: str = Field(default="development", description="Runtime environment")
    log_level: str = Field(default="info", description="Logging level")
    app_name: str = Field(default="WLAC", description="Application name")
    app_version: str = Field(default="1.0.0", description="Application version")
    api_prefix: str = Field(default="/api/v1", description="API route prefix")

    # ─── MongoDB ──────────────────────────────────────────
    mongo_url: str = Field(
        default="mongodb://wlac:wlac_secret@localhost:27017",
        description="MongoDB connection URL",
    )
    mongo_db: str = Field(default="wlac", description="MongoDB database name")
    mongo_max_pool_size: int = Field(default=50, description="Max connection pool size")
    mongo_min_pool_size: int = Field(default=10, description="Min connection pool size")

    # ─── Redis ────────────────────────────────────────────
    redis_url: str = Field(
        default="redis://localhost:6379/0",
        description="Redis connection URL",
    )
    cache_ttl_stats: int = Field(default=300, description="Stats cache TTL (seconds)")
    cache_ttl_scripts: int = Field(default=3600, description="Scripts cache TTL (seconds)")
    cache_ttl_languages: int = Field(default=1800, description="Languages cache TTL (seconds)")

    # ─── Elasticsearch ────────────────────────────────────
    es_url: str = Field(
        default="http://localhost:9200",
        description="Elasticsearch URL",
    )
    es_scripts_index: str = Field(default="wlac_scripts", description="Scripts ES index")
    es_languages_index: str = Field(default="wlac_languages", description="Languages ES index")

    # ─── JWT Authentication ───────────────────────────────
    jwt_secret: str = Field(
        default="super-secret-change-in-production",
        description="JWT signing secret",
    )
    jwt_algorithm: str = Field(default="HS256", description="JWT algorithm")
    jwt_access_token_expire_minutes: int = Field(
        default=15, description="Access token TTL (minutes)"
    )
    jwt_refresh_token_expire_days: int = Field(
        default=7, description="Refresh token TTL (days)"
    )

    # ─── CORS ─────────────────────────────────────────────
    cors_origins: str = Field(
        default="*",
        description="Comma-separated list of allowed origins",
    )

    @property
    def cors_origins_list(self) -> List[str]:
        if self.cors_origins == "*":
            return ["*"]
        return [origin.strip() for origin in self.cors_origins.split(",")]

    # ─── Rate Limiting ────────────────────────────────────
    rate_limit_per_minute: int = Field(
        default=100, description="Rate limit per minute per IP"
    )

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
        "case_sensitive": False,
    }


@lru_cache()
def get_settings() -> Settings:
    """Cached settings instance."""
    return Settings()
