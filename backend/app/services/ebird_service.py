"""eBird API integration service"""

import httpx
from typing import Optional, List, Dict, Any
from datetime import datetime, timedelta
from tenacity import retry, stop_after_attempt, wait_exponential
from app.config import settings


class EBirdService:
    """
    Service for interacting with the eBird API

    Documentation: https://documenter.getpostman.com/view/664302/S1ENwy59
    """

    BASE_URL = "https://api.ebird.org/v2"

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.ebird_api_key
        self.headers = {
            "X-eBirdApiToken": self.api_key,
            "User-Agent": "ExtinctionClock/0.1.0"
        }

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_recent_observations_by_region(
        self,
        region_code: str,
        back_days: int = 14
    ) -> List[Dict[str, Any]]:
        """
        Get recent observations in a region

        Args:
            region_code: Region code (e.g., 'US-TX', 'US-CA')
            back_days: Number of days back to search (1-30)

        Returns:
            List of observation dictionaries
        """
        url = f"{self.BASE_URL}/data/obs/{region_code}/recent"
        params = {"back": min(back_days, 30)}

        async with httpx.AsyncClient() as client:
            response = await client.get(
                url,
                headers=self.headers,
                params=params,
                timeout=30.0
            )
            response.raise_for_status()
            return response.json()

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_recent_observations_of_species(
        self,
        region_code: str,
        species_code: str,
        back_days: int = 14
    ) -> List[Dict[str, Any]]:
        """
        Get recent observations of a specific species in a region

        Args:
            region_code: Region code (e.g., 'US-TX')
            species_code: eBird species code
            back_days: Number of days back to search (1-30)

        Returns:
            List of observation dictionaries
        """
        url = f"{self.BASE_URL}/data/obs/{region_code}/recent/{species_code}"
        params = {"back": min(back_days, 30)}

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    url,
                    headers=self.headers,
                    params=params,
                    timeout=30.0
                )
                response.raise_for_status()
                return response.json()
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    return []
                raise

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_nearby_observations(
        self,
        lat: float,
        lng: float,
        dist: int = 25,  # km
        back_days: int = 14
    ) -> List[Dict[str, Any]]:
        """
        Get recent observations near coordinates

        Args:
            lat: Latitude
            lng: Longitude
            dist: Distance radius in km (max 50)
            back_days: Number of days back to search (1-30)

        Returns:
            List of observation dictionaries
        """
        url = f"{self.BASE_URL}/data/obs/geo/recent"
        params = {
            "lat": lat,
            "lng": lng,
            "dist": min(dist, 50),
            "back": min(back_days, 30)
        }

        async with httpx.AsyncClient() as client:
            response = await client.get(
                url,
                headers=self.headers,
                params=params,
                timeout=30.0
            )
            response.raise_for_status()
            return response.json()

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_nearby_hotspots(
        self,
        lat: float,
        lng: float,
        dist: int = 25  # km
    ) -> List[Dict[str, Any]]:
        """
        Get nearby birding hotspots

        Args:
            lat: Latitude
            lng: Longitude
            dist: Distance radius in km (max 50)

        Returns:
            List of hotspot dictionaries
        """
        url = f"{self.BASE_URL}/ref/hotspot/geo"
        params = {
            "lat": lat,
            "lng": lng,
            "dist": min(dist, 50)
        }

        async with httpx.AsyncClient() as client:
            response = await client.get(
                url,
                headers=self.headers,
                params=params,
                timeout=30.0
            )
            response.raise_for_status()
            return response.json()
