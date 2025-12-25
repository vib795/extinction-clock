"""Sighting Pydantic schemas"""

from pydantic import BaseModel, ConfigDict
from typing import Optional
from datetime import datetime
from decimal import Decimal
import uuid


class SightingBase(BaseModel):
    """Base sighting schema"""
    species_id: uuid.UUID
    latitude: Decimal
    longitude: Decimal
    location_name: Optional[str] = None
    observed_at: datetime
    count: int = 1
    notes: Optional[str] = None
    photo_url: Optional[str] = None


class SightingCreate(SightingBase):
    """Schema for creating a sighting"""
    pass


class Sighting(SightingBase):
    """Schema for sighting response"""
    id: uuid.UUID
    user_id: Optional[uuid.UUID] = None
    verified: bool = False
    verification_source: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
