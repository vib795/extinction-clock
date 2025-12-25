"""Application configuration"""

from pydantic_settings import BaseSettings
from typing import List
import json


class Settings(BaseSettings):
    """Application settings loaded from environment variables"""

    # Database
    database_url: str
    database_url_sync: str = ""

    # Redis
    redis_url: str = "redis://localhost:6379/0"

    # External APIs
    iucn_api_token: str = ""
    ebird_api_key: str = ""
    opencage_api_key: str = ""

    # App
    secret_key: str
    cors_origins: List[str] = ["http://localhost:5173"]
    debug: bool = False

    # Cache TTL (seconds)
    species_cache_ttl: int = 86400  # 24 hours
    sightings_cache_ttl: int = 300  # 5 minutes
    geocoding_cache_ttl: int = 604800  # 1 week

    class Config:
        env_file = ".env"

    def __init__(self, **kwargs):
        super().__init__(**kwargs)
        # Handle CORS_ORIGINS as JSON string from env
        if isinstance(self.cors_origins, str):
            try:
                self.cors_origins = json.loads(self.cors_origins)
            except json.JSONDecodeError:
                self.cors_origins = [self.cors_origins]


settings = Settings()
