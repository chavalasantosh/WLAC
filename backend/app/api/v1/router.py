"""V1 API Router — includes all sub-routers."""

from fastapi import APIRouter

from app.api.v1 import auth, scripts, languages, search, stats, export, admin

router = APIRouter(prefix="/api/v1")

router.include_router(auth.router)
router.include_router(scripts.router)
router.include_router(languages.router)
router.include_router(search.router)
router.include_router(stats.router)
router.include_router(export.router)
router.include_router(admin.router)
