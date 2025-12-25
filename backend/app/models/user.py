"""User database model"""

from sqlalchemy import Column, String, Integer, DECIMAL, DateTime
from sqlalchemy.dialects.postgresql import UUID, JSONB
import uuid
from datetime import datetime

from app.database import Base


class User(Base):
    """
    Users table - simple authentication for MVP

    Stores user account information, preferences, and gamification stats.
    """
    __tablename__ = "users"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email = Column(String(255), unique=True, nullable=False, index=True)
    username = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)

    # Gamification
    sightings_count = Column(Integer, default=0)
    species_logged_count = Column(Integer, default=0)
    impact_score = Column(Integer, default=0)

    # Preferences
    home_latitude = Column(DECIMAL(10, 8))
    home_longitude = Column(DECIMAL(11, 8))
    notification_preferences = Column(JSONB)

    # Timestamps
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<User {self.username}>"
