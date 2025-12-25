"""IUCN Red List API integration service"""

import httpx
from typing import Optional, List, Dict, Any
from tenacity import retry, stop_after_attempt, wait_exponential
from app.config import settings


class IUCNService:
    """
    Service for interacting with the IUCN Red List API

    Documentation: http://apiv3.iucnredlist.org/api/v3/docs
    """

    BASE_URL = "https://apiv3.iucnredlist.org/api/v3"

    def __init__(self, api_token: Optional[str] = None):
        self.api_token = api_token or settings.iucn_api_token
        self.headers = {
            "User-Agent": "ExtinctionClock/0.1.0"
        }

    def _get_url(self, endpoint: str) -> str:
        """Construct full URL with API token"""
        return f"{self.BASE_URL}{endpoint}?token={self.api_token}"

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_species_by_region(self, region_code: str) -> List[Dict[str, Any]]:
        """
        Get species list for a specific region

        Args:
            region_code: Region identifier (e.g., 'US', 'EU', etc.)

        Returns:
            List of species data dictionaries
        """
        url = self._get_url(f"/species/region/{region_code}/page/0")

        async with httpx.AsyncClient() as client:
            response = await client.get(url, headers=self.headers, timeout=30.0)
            response.raise_for_status()
            data = response.json()
            return data.get("result", [])

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_species_details(self, species_name: str) -> Optional[Dict[str, Any]]:
        """
        Get detailed information about a specific species

        Args:
            species_name: Scientific name of the species

        Returns:
            Species details dictionary or None if not found
        """
        url = self._get_url(f"/species/{species_name}")

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, headers=self.headers, timeout=30.0)
                response.raise_for_status()
                data = response.json()
                return data.get("result", [{}])[0]
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    return None
                raise

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_species_history(self, species_name: str) -> List[Dict[str, Any]]:
        """
        Get population assessment history for a species

        Args:
            species_name: Scientific name of the species

        Returns:
            List of historical assessments
        """
        url = self._get_url(f"/species/history/name/{species_name}")

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, headers=self.headers, timeout=30.0)
                response.raise_for_status()
                data = response.json()
                return data.get("result", [])
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    return []
                raise

    @retry(stop=stop_after_attempt(3), wait=wait_exponential(multiplier=1, min=2, max=10))
    async def get_species_threats(self, species_name: str) -> List[Dict[str, Any]]:
        """
        Get threats to a specific species

        Args:
            species_name: Scientific name of the species

        Returns:
            List of threat dictionaries
        """
        url = self._get_url(f"/threats/species/name/{species_name}")

        async with httpx.AsyncClient() as client:
            try:
                response = await client.get(url, headers=self.headers, timeout=30.0)
                response.raise_for_status()
                data = response.json()
                return data.get("result", [])
            except httpx.HTTPStatusError as e:
                if e.response.status_code == 404:
                    return []
                raise
