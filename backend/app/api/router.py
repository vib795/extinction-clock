"""Main API router"""

from fastapi import APIRouter
from app.api import species, sightings, locations, stats

api_router = APIRouter()

# Include sub-routers
api_router.include_router(species.router, prefix="/species", tags=["species"])
api_router.include_router(sightings.router, prefix="/sightings", tags=["sightings"])
api_router.include_router(locations.router, prefix="/location", tags=["location"])
api_router.include_router(stats.router, prefix="/stats", tags=["stats"])
