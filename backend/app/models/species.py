"""Species database model"""

from sqlalchemy import Column, String, Integer, Text, DECIMAL, Date, DateTime, func
from sqlalchemy.dialects.postgresql import UUID, JSONB
import uuid
from datetime import datetime

from app.database import Base


class Species(Base):
    """
    Species master table - synced from IUCN Red List API

    Stores endangered species information including conservation status,
    population data, and extinction projections.
    """
    __tablename__ = "species"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    scientific_name = Column(String(255), unique=True, nullable=False, index=True)
    common_name = Column(String(255))
    iucn_id = Column(Integer, unique=True)
    ebird_species_code = Column(String(50))

    # Conservation status
    conservation_status = Column(String(50), nullable=False, index=True)  # CR, EN, VU, NT, LC, DD, NE
    population_trend = Column(String(20))  # increasing, stable, decreasing, unknown

    # Extinction calculation fields
    estimated_population = Column(Integer)
    population_decrease_rate = Column(DECIMAL(5, 2))  # % per year as decimal
    estimated_extinction_year = Column(Integer)

    # Taxonomy
    taxonomy_class = Column(String(100))  # Aves, Mammalia, etc.
    taxonomy_order = Column(String(100))
    taxonomy_family = Column(String(100))

    # Metadata
    image_url = Column(Text)
    description = Column(Text)
    habitat = Column(Text)
    geographic_range = Column(JSONB)  # GeoJSON with center and radius
    threats = Column(JSONB)  # Array of threat objects

    # Timestamps
    last_iucn_assessment = Column(Date)
    last_synced_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Species {self.scientific_name} ({self.conservation_status})>"
