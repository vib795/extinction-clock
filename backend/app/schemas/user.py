"""User Pydantic schemas"""

from pydantic import BaseModel, EmailStr, ConfigDict
from typing import Optional, Dict, Any
from datetime import datetime
from decimal import Decimal
import uuid


class UserBase(BaseModel):
    """Base user schema"""
    email: EmailStr
    username: str


class UserCreate(UserBase):
    """Schema for creating a user"""
    password: str


class User(UserBase):
    """Schema for user response"""
    id: uuid.UUID
    sightings_count: int = 0
    species_logged_count: int = 0
    impact_score: int = 0
    home_latitude: Optional[Decimal] = None
    home_longitude: Optional[Decimal] = None
    notification_preferences: Optional[Dict[str, Any]] = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
