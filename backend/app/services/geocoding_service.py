"""Geocoding service with OpenCage API"""

import httpx
from typing import Optional, Dict, Any, Tuple
from tenacity import retry, stop_after_attempt, wait_exponential
from app.config import settings


class GeocodingService:
    """
    Service for geocoding using OpenCage API

    Documentation: https://opencagedata.com/api
    """

    BASE_URL = "https://api.opencagedata.com/geocode/v1/json"

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.opencage_api_key
        self.headers = {
            "User-Agent": "ExtinctionClock/0.1.0"
        }

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def forward_geocode(self, query: str) -> Optional[Dict[str, Any]]:
        """
        Convert address/place name to coordinates

        Args:
            query: Address or place name to geocode

        Returns:
            Geocoding result dictionary with coordinates or None
        """
        params = {
            "q": query,
            "key": self.api_key,
            "limit": 1,
            "no_annotations": 0
        }

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    self.BASE_URL,
                    params=params,
                    headers=self.headers,
                    timeout=10.0
                )
                response.raise_for_status()
                data = response.json()

                if data.get("results"):
                    result = data["results"][0]
                    return {
                        "latitude": result["geometry"]["lat"],
                        "longitude": result["geometry"]["lng"],
                        "formatted": result["formatted"],
                        "components": result.get("components", {}),
                        "confidence": result.get("confidence", 0)
                    }
                return None
            except httpx.HTTPError:
                return None

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def reverse_geocode(
        self,
        lat: float,
        lng: float
    ) -> Optional[Dict[str, Any]]:
        """
        Convert coordinates to address/place name

        Args:
            lat: Latitude
            lng: Longitude

        Returns:
            Reverse geocoding result dictionary or None
        """
        params = {
            "q": f"{lat},{lng}",
            "key": self.api_key,
            "limit": 1,
            "no_annotations": 0
        }

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(
                    self.BASE_URL,
                    params=params,
                    headers=self.headers,
                    timeout=10.0
                )
                response.raise_for_status()
                data = response.json()

                if data.get("results"):
                    result = data["results"][0]
                    return {
                        "formatted": result["formatted"],
                        "components": result.get("components", {}),
                        "confidence": result.get("confidence", 0)
                    }
                return None
            except httpx.HTTPError:
                return None

    async def get_coordinates(self, location: str) -> Optional[Tuple[float, float]]:
        """
        Simple helper to get just coordinates from a location string

        Args:
            location: Address or place name

        Returns:
            Tuple of (latitude, longitude) or None
        """
        result = await self.forward_geocode(location)
        if result:
            return (result["latitude"], result["longitude"])
        return None
