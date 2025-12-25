"""Species API endpoints"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, or_
from typing import List, Optional
import uuid

from app.database import get_db
from app.models.species import Species
from app.schemas.species import Species as SpeciesSchema, SpeciesWithCountdown
from app.services.extinction_calculator import ExtinctionCalculator

router = APIRouter()


@router.get("/", response_model=List[SpeciesSchema])
async def list_species(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    conservation_status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    db: AsyncSession = Depends(get_db)
):
    """
    List all species with optional filtering

    - **skip**: Number of records to skip (pagination)
    - **limit**: Maximum number of records to return
    - **conservation_status**: Filter by status (CR, EN, VU, NT, LC, DD, NE)
    - **search**: Search by scientific or common name
    """
    query = select(Species)

    # Apply filters
    if conservation_status:
        query = query.where(Species.conservation_status == conservation_status.upper())

    if search:
        search_pattern = f"%{search}%"
        query = query.where(
            or_(
                Species.scientific_name.ilike(search_pattern),
                Species.common_name.ilike(search_pattern)
            )
        )

    # Apply pagination
    query = query.offset(skip).limit(limit)

    result = await db.execute(query)
    species_list = result.scalars().all()

    return species_list


@router.get("/nearby", response_model=List[SpeciesWithCountdown])
async def get_nearby_species(
    lat: float = Query(..., ge=-90, le=90),
    lng: float = Query(..., ge=-180, le=180),
    radius_km: int = Query(50, ge=1, le=500),
    endangered_only: bool = Query(True),
    db: AsyncSession = Depends(get_db)
):
    """
    Get endangered species near coordinates

    - **lat**: Latitude
    - **lng**: Longitude
    - **radius_km**: Search radius in kilometers
    - **endangered_only**: Only return CR, EN, VU species
    """
    # For MVP, return all species (in production, would use PostGIS spatial query)
    query = select(Species)

    if endangered_only:
        query = query.where(Species.conservation_status.in_(['CR', 'EN', 'VU']))

    query = query.limit(50)

    result = await db.execute(query)
    species_list = result.scalars().all()

    # Add countdown calculations
    species_with_countdown = []
    for species in species_list:
        species_dict = {
            "id": species.id,
            "scientific_name": species.scientific_name,
            "common_name": species.common_name,
            "iucn_id": species.iucn_id,
            "ebird_species_code": species.ebird_species_code,
            "conservation_status": species.conservation_status,
            "population_trend": species.population_trend,
            "estimated_population": species.estimated_population,
            "population_decrease_rate": species.population_decrease_rate,
            "estimated_extinction_year": species.estimated_extinction_year,
            "taxonomy_class": species.taxonomy_class,
            "taxonomy_order": species.taxonomy_order,
            "taxonomy_family": species.taxonomy_family,
            "image_url": species.image_url,
            "description": species.description,
            "habitat": species.habitat,
            "geographic_range": species.geographic_range,
            "threats": species.threats,
            "last_iucn_assessment": species.last_iucn_assessment,
            "last_synced_at": species.last_synced_at,
            "created_at": species.created_at,
            "updated_at": species.updated_at,
            "countdown": ExtinctionCalculator.calculate_from_species({
                "estimated_extinction_year": species.estimated_extinction_year,
                "estimated_population": species.estimated_population,
                "population_decrease_rate": species.population_decrease_rate,
                "taxonomy_class": species.taxonomy_class
            })
        }
        species_with_countdown.append(species_dict)

    return species_with_countdown


@router.get("/{species_id}", response_model=SpeciesWithCountdown)
async def get_species(
    species_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get species details by ID"""
    result = await db.execute(
        select(Species).where(Species.id == species_id)
    )
    species = result.scalar_one_or_none()

    if not species:
        raise HTTPException(status_code=404, detail="Species not found")

    # Add countdown
    species_dict = {
        "id": species.id,
        "scientific_name": species.scientific_name,
        "common_name": species.common_name,
        "iucn_id": species.iucn_id,
        "ebird_species_code": species.ebird_species_code,
        "conservation_status": species.conservation_status,
        "population_trend": species.population_trend,
        "estimated_population": species.estimated_population,
        "population_decrease_rate": species.population_decrease_rate,
        "estimated_extinction_year": species.estimated_extinction_year,
        "taxonomy_class": species.taxonomy_class,
        "taxonomy_order": species.taxonomy_order,
        "taxonomy_family": species.taxonomy_family,
        "image_url": species.image_url,
        "description": species.description,
        "habitat": species.habitat,
        "geographic_range": species.geographic_range,
        "threats": species.threats,
        "last_iucn_assessment": species.last_iucn_assessment,
        "last_synced_at": species.last_synced_at,
        "created_at": species.created_at,
        "updated_at": species.updated_at,
        "countdown": ExtinctionCalculator.calculate_from_species({
            "estimated_extinction_year": species.estimated_extinction_year,
            "estimated_population": species.estimated_population,
            "population_decrease_rate": species.population_decrease_rate,
            "taxonomy_class": species.taxonomy_class
        })
    }

    return species_dict


@router.get("/search/{query}", response_model=List[SpeciesSchema])
async def search_species(
    query: str,
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db)
):
    """Search species by name"""
    search_pattern = f"%{query}%"

    result = await db.execute(
        select(Species).where(
            or_(
                Species.scientific_name.ilike(search_pattern),
                Species.common_name.ilike(search_pattern)
            )
        ).limit(limit)
    )

    species_list = result.scalars().all()
    return species_list
