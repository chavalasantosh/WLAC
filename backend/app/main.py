"""WLAC — FastAPI Application Entry Point.

World Language Alphabet Collection API.
A definitive reference platform for 7000+ languages and their writing systems.
"""

import logging
import time
from contextlib import asynccontextmanager

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.config import get_settings
from app.database import connect_db, close_db
from app.cache import connect_redis, close_redis
from app.search import connect_es, close_es
from app.api.v1.router import router as v1_router

# ─── Logging ──────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format='{"time":"%(asctime)s","level":"%(levelname)s","logger":"%(name)s","message":"%(message)s"}',
    datefmt="%Y-%m-%dT%H:%M:%S",
)
logger = logging.getLogger("wlac")


# ─── Lifespan ─────────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application startup and shutdown events."""
    logger.info("🌐 WLAC starting up...")

    # Connect services
    try:
        await connect_db()
        logger.info("✅ MongoDB connected")
    except Exception as e:
        logger.error(f"❌ MongoDB connection failed: {e}")

    try:
        await connect_redis()
        logger.info("✅ Redis connected")
    except Exception as e:
        logger.warning(f"⚠️ Redis connection failed (caching disabled): {e}")

    try:
        await connect_es()
        logger.info("✅ Elasticsearch connected")
    except Exception as e:
        logger.warning(f"⚠️ Elasticsearch connection failed (search disabled): {e}")

    logger.info("🚀 WLAC is ready!")
    yield

    # Shutdown
    logger.info("🛑 WLAC shutting down...")
    await close_db()
    await close_redis()
    await close_es()
    logger.info("👋 WLAC stopped")


# ─── App Creation ─────────────────────────────────────────
settings = get_settings()

app = FastAPI(
    title="WLAC — World Language Alphabet Collection",
    description=(
        "A definitive reference API for the world's 7000+ languages and their writing systems. "
        "Provides complete Unicode character sets, linguistic data covering phonetics, morphology, "
        "grammar, vocabulary, semantics, sociolinguistics, and more. "
        "Public API — no authentication required for read access."
    ),
    version=settings.app_version,
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)


# ─── CORS ─────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ─── Request Logging Middleware ───────────────────────────
@app.middleware("http")
async def log_requests(request: Request, call_next):
    """Log all requests with timing."""
    start_time = time.time()
    response = await call_next(request)
    duration = round((time.time() - start_time) * 1000, 2)

    logger.info(
        f"{request.method} {request.url.path} → {response.status_code} ({duration}ms)"
    )
    response.headers["X-Response-Time"] = f"{duration}ms"
    response.headers["X-Request-Id"] = request.headers.get("X-Request-Id", "")
    return response


# ─── Global Exception Handler ────────────────────────────
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    """Handle unhandled exceptions with structured error response."""
    logger.error(f"Unhandled error: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={
            "success": False,
            "error": {
                "code": "INTERNAL_ERROR",
                "message": "An unexpected error occurred",
                "details": {},
            },
            "meta": {"request_id": "", "timestamp": ""},
        },
    )


# ─── Include Routers ─────────────────────────────────────
app.include_router(v1_router)


# ─── Root Endpoint ────────────────────────────────────────
@app.get("/", tags=["Root"])
async def root():
    """API root — welcome message and links."""
    return {
        "name": "WLAC — World Language Alphabet Collection",
        "version": settings.app_version,
        "description": "A definitive reference API for the world's languages and writing systems",
        "docs": "/docs",
        "api": "/api/v1",
        "endpoints": {
            "scripts": "/api/v1/scripts",
            "languages": "/api/v1/languages",
            "search": "/api/v1/search?q=",
            "stats": "/api/v1/stats",
            "export": "/api/v1/export/{format}",
            "health": "/api/v1/admin/health",
        },
    }
