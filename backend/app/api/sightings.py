"""Sightings API endpoints"""

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, and_
from typing import List, Optional
from datetime import datetime, timedelta
import uuid

from app.database import get_db
from app.models.sighting import Sighting
from app.schemas.sighting import Sighting as SightingSchema, SightingCreate

router = APIRouter()


@router.get("/", response_model=List[SightingSchema])
async def list_sightings(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    species_id: Optional[uuid.UUID] = Query(None),
    days_back: Optional[int] = Query(None, ge=1, le=365),
    db: AsyncSession = Depends(get_db)
):
    """
    List sightings with optional filtering

    - **skip**: Number of records to skip (pagination)
    - **limit**: Maximum number of records to return
    - **species_id**: Filter by species ID
    - **days_back**: Only show sightings from last N days
    """
    query = select(Sighting).order_by(Sighting.observed_at.desc())

    # Apply filters
    if species_id:
        query = query.where(Sighting.species_id == species_id)

    if days_back:
        cutoff_date = datetime.utcnow() - timedelta(days=days_back)
        query = query.where(Sighting.observed_at >= cutoff_date)

    # Apply pagination
    query = query.offset(skip).limit(limit)

    result = await db.execute(query)
    sightings = result.scalars().all()

    return sightings


@router.post("/", response_model=SightingSchema, status_code=201)
async def create_sighting(
    sighting: SightingCreate,
    db: AsyncSession = Depends(get_db)
):
    """
    Log a new sighting

    Creates a new wildlife observation record.
    """
    # Create new sighting
    db_sighting = Sighting(
        species_id=sighting.species_id,
        latitude=sighting.latitude,
        longitude=sighting.longitude,
        location_name=sighting.location_name,
        observed_at=sighting.observed_at,
        count=sighting.count,
        notes=sighting.notes,
        photo_url=sighting.photo_url,
        user_id=None  # In MVP, no user auth
    )

    db.add(db_sighting)
    await db.commit()
    await db.refresh(db_sighting)

    return db_sighting


@router.get("/feed", response_model=List[SightingSchema])
async def get_sighting_feed(
    limit: int = Query(50, ge=1, le=200),
    db: AsyncSession = Depends(get_db)
):
    """
    Get community sighting feed

    Returns recent sightings from all users, ordered by time.
    """
    result = await db.execute(
        select(Sighting)
        .order_by(Sighting.observed_at.desc())
        .limit(limit)
    )

    sightings = result.scalars().all()
    return sightings


@router.get("/nearby", response_model=List[SightingSchema])
async def get_nearby_sightings(
    lat: float = Query(..., ge=-90, le=90),
    lng: float = Query(..., ge=-180, le=180),
    radius_km: int = Query(25, ge=1, le=100),
    days_back: int = Query(14, ge=1, le=90),
    db: AsyncSession = Depends(get_db)
):
    """
    Get recent sightings near a location

    - **lat**: Latitude
    - **lng**: Longitude
    - **radius_km**: Search radius in kilometers
    - **days_back**: Number of days back to search
    """
    # For MVP, return all recent sightings (would use PostGIS in production)
    cutoff_date = datetime.utcnow() - timedelta(days=days_back)

    result = await db.execute(
        select(Sighting)
        .where(Sighting.observed_at >= cutoff_date)
        .order_by(Sighting.observed_at.desc())
        .limit(100)
    )

    sightings = result.scalars().all()
    return sightings


@router.get("/{sighting_id}", response_model=SightingSchema)
async def get_sighting(
    sighting_id: uuid.UUID,
    db: AsyncSession = Depends(get_db)
):
    """Get sighting details by ID"""
    result = await db.execute(
        select(Sighting).where(Sighting.id == sighting_id)
    )
    sighting = result.scalar_one_or_none()

    if not sighting:
        raise HTTPException(status_code=404, detail="Sighting not found")

    return sighting
