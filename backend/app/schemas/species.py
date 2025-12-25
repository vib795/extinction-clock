"""Species Pydantic schemas"""

from pydantic import BaseModel, ConfigDict
from typing import Optional, Dict, Any, List
from datetime import datetime, date
from decimal import Decimal
import uuid


class SpeciesBase(BaseModel):
    """Base species schema"""
    scientific_name: str
    common_name: Optional[str] = None
    iucn_id: Optional[int] = None
    ebird_species_code: Optional[str] = None
    conservation_status: str
    population_trend: Optional[str] = None
    estimated_population: Optional[int] = None
    population_decrease_rate: Optional[Decimal] = None
    estimated_extinction_year: Optional[int] = None
    taxonomy_class: Optional[str] = None
    taxonomy_order: Optional[str] = None
    taxonomy_family: Optional[str] = None
    image_url: Optional[str] = None
    description: Optional[str] = None
    habitat: Optional[str] = None
    geographic_range: Optional[Dict[str, Any]] = None
    threats: Optional[List[Dict[str, Any]]] = None
    last_iucn_assessment: Optional[date] = None


class SpeciesCreate(SpeciesBase):
    """Schema for creating a species"""
    pass


class Species(SpeciesBase):
    """Schema for species response"""
    id: uuid.UUID
    last_synced_at: datetime
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class ExtinctionCountdown(BaseModel):
    """Extinction countdown calculation"""
    status: str  # 'stable', 'declining', 'critical'
    years: int
    days: int
    total_days: int
    extinction_year: Optional[int] = None
    message: str
    urgency: str  # 'low', 'medium', 'high', 'critical'


class SpeciesWithCountdown(Species):
    """Species with extinction countdown"""
    countdown: Optional[ExtinctionCountdown] = None
