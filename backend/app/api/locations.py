"""Location API endpoints"""

from fastapi import APIRouter, HTTPException, Query
from typing import Optional, Dict, Any

from app.services.geocoding_service import GeocodingService
from app.services.ebird_service import EBirdService

router = APIRouter()


@router.get("/geocode")
async def geocode(
    query: str = Query(..., min_length=1)
) -> Dict[str, Any]:
    """
    Forward geocoding - convert address/place to coordinates

    - **query**: Address or place name to geocode
    """
    service = GeocodingService()
    result = await service.forward_geocode(query)

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Location not found"
        )

    return result


@router.get("/reverse")
async def reverse_geocode(
    lat: float = Query(..., ge=-90, le=90),
    lng: float = Query(..., ge=-180, le=180)
) -> Dict[str, Any]:
    """
    Reverse geocoding - convert coordinates to address

    - **lat**: Latitude
    - **lng**: Longitude
    """
    service = GeocodingService()
    result = await service.reverse_geocode(lat, lng)

    if not result:
        raise HTTPException(
            status_code=404,
            detail="Unable to reverse geocode coordinates"
        )

    return result


@router.get("/hotspots")
async def get_nearby_hotspots(
    lat: float = Query(..., ge=-90, le=90),
    lng: float = Query(..., ge=-180, le=180),
    dist: int = Query(25, ge=1, le=50)
):
    """
    Get nearby birding hotspots

    - **lat**: Latitude
    - **lng**: Longitude
    - **dist**: Distance radius in kilometers
    """
    service = EBirdService()

    try:
        hotspots = await service.get_nearby_hotspots(lat, lng, dist)
        return {"hotspots": hotspots}
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error fetching hotspots: {str(e)}"
        )
