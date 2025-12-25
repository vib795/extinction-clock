"""Statistics API endpoints"""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import Dict, Any

from app.database import get_db
from app.models.species import Species
from app.models.sighting import Sighting
from app.services.extinction_calculator import ExtinctionCalculator

router = APIRouter()


@router.get("/global")
async def get_global_stats(
    db: AsyncSession = Depends(get_db)
) -> Dict[str, Any]:
    """
    Get global extinction statistics

    Returns counts by conservation status and most urgent species.
    """
    # Count species by conservation status
    result = await db.execute(
        select(
            Species.conservation_status,
            func.count(Species.id).label('count')
        )
        .group_by(Species.conservation_status)
    )

    status_counts = {row[0]: row[1] for row in result.all()}

    # Total species tracked
    total_result = await db.execute(
        select(func.count(Species.id))
    )
    total_species = total_result.scalar()

    # Total sightings
    sightings_result = await db.execute(
        select(func.count(Sighting.id))
    )
    total_sightings = sightings_result.scalar()

    return {
        "total_species_tracked": total_species,
        "total_sightings": total_sightings,
        "by_conservation_status": status_counts,
        "critically_endangered": status_counts.get('CR', 0),
        "endangered": status_counts.get('EN', 0),
        "vulnerable": status_counts.get('VU', 0),
    }


@router.get("/countdown")
async def get_most_urgent_countdowns(
    limit: int = 10,
    db: AsyncSession = Depends(get_db)
):
    """
    Get most urgent extinction countdowns

    Returns species with the shortest time to extinction.
    """
    result = await db.execute(
        select(Species)
        .where(Species.estimated_extinction_year.isnot(None))
        .order_by(Species.estimated_extinction_year.asc())
        .limit(limit)
    )

    species_list = result.scalars().all()

    urgent_species = []
    for species in species_list:
        countdown = ExtinctionCalculator.calculate_from_species({
            "estimated_extinction_year": species.estimated_extinction_year,
            "estimated_population": species.estimated_population,
            "population_decrease_rate": species.population_decrease_rate,
            "taxonomy_class": species.taxonomy_class
        })

        urgent_species.append({
            "id": str(species.id),
            "scientific_name": species.scientific_name,
            "common_name": species.common_name,
            "conservation_status": species.conservation_status,
            "estimated_extinction_year": species.estimated_extinction_year,
            "countdown": countdown
        })

    return {"urgent_species": urgent_species}
