"""Sighting database model"""

from sqlalchemy import Column, String, Integer, Text, DECIMAL, DateTime, Boolean, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
from datetime import datetime

from app.database import Base


class Sighting(Base):
    """
    User sightings table - citizen science observations

    Stores wildlife sightings logged by users with location, time,
    and verification status.
    """
    __tablename__ = "sightings"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    species_id = Column(UUID(as_uuid=True), ForeignKey("species.id"), index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("users.id"), index=True)

    # Location
    latitude = Column(DECIMAL(10, 8), nullable=False)
    longitude = Column(DECIMAL(11, 8), nullable=False)
    location_name = Column(String(255))

    # Observation details
    observed_at = Column(DateTime, nullable=False, index=True)
    count = Column(Integer, default=1)
    notes = Column(Text)
    photo_url = Column(Text)

    # Verification
    verified = Column(Boolean, default=False)
    verification_source = Column(String(50))  # 'ebird_match', 'expert', 'community'

    # Timestamp
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    species = relationship("Species", backref="sightings")
    user = relationship("User", backref="sightings")

    def __repr__(self):
        return f"<Sighting {self.species_id} at ({self.latitude}, {self.longitude})>"
