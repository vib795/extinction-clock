"""Extinction calculator service - the heart of the application"""

from datetime import datetime, timedelta
from typing import Optional, Dict, Any
import math


class ExtinctionCalculator:
    """
    Calculates estimated extinction timeline based on population decline rates.

    Uses exponential decay model: P(t) = P0 * e^(-rt)
    Where:
    - P0 = current population
    - r = decline rate (annual)
    - t = time in years

    Extinction threshold: When population drops below minimum viable population (MVP)
    MVP varies by species but typically 50-500 individuals for vertebrates.
    """

    MINIMUM_VIABLE_POPULATION = {
        'Aves': 250,      # Birds
        'Mammalia': 500,  # Mammals
        'Reptilia': 200,  # Reptiles
        'Amphibia': 500,  # Amphibians (higher due to disease vulnerability)
        'Actinopterygii': 100,  # Ray-finned fishes
        'Insecta': 100,   # Insects
        'default': 100
    }

    @classmethod
    def calculate_extinction_year(
        cls,
        current_population: int,
        annual_decline_rate: float,  # as decimal, e.g., 0.05 for 5%
        taxonomy_class: str = 'default'
    ) -> Optional[int]:
        """
        Returns estimated extinction year, or None if population is stable/growing.

        Args:
            current_population: Current estimated population
            annual_decline_rate: Annual decline rate as decimal (0.05 = 5% decline per year)
            taxonomy_class: Taxonomic class for MVP calculation

        Returns:
            Estimated extinction year or None if stable/growing
        """
        if annual_decline_rate <= 0:
            return None  # Population stable or growing

        mvp = cls.MINIMUM_VIABLE_POPULATION.get(
            taxonomy_class,
            cls.MINIMUM_VIABLE_POPULATION['default']
        )

        if current_population <= mvp:
            return datetime.now().year  # Functionally extinct

        # Solve for t: MVP = P0 * e^(-rt)
        # t = -ln(MVP/P0) / r
        try:
            years_remaining = -math.log(mvp / current_population) / annual_decline_rate
            extinction_year = datetime.now().year + int(years_remaining)
            return extinction_year
        except (ValueError, ZeroDivisionError):
            return None

    @classmethod
    def get_countdown(cls, extinction_year: Optional[int]) -> Dict[str, Any]:
        """
        Returns a human-readable countdown to extinction.

        Args:
            extinction_year: Estimated extinction year

        Returns:
            Dictionary with countdown details and urgency level
        """
        if extinction_year is None:
            return {
                'status': 'stable',
                'years': 0,
                'days': 0,
                'total_days': 0,
                'message': 'Population stable or increasing',
                'urgency': 'low',
                'extinction_year': None
            }

        now = datetime.now()
        extinction_date = datetime(extinction_year, 12, 31, 23, 59, 59)
        delta = extinction_date - now

        if delta.days <= 0:
            return {
                'status': 'critical',
                'years': 0,
                'days': 0,
                'total_days': 0,
                'message': 'Functionally extinct or extinction imminent',
                'urgency': 'critical',
                'extinction_year': extinction_year
            }

        years = delta.days // 365
        remaining_days = delta.days % 365

        # Determine urgency level
        if years < 10:
            urgency = 'critical'
        elif years < 25:
            urgency = 'high'
        elif years < 50:
            urgency = 'medium'
        else:
            urgency = 'low'

        return {
            'status': 'declining',
            'years': years,
            'days': remaining_days,
            'total_days': delta.days,
            'extinction_year': extinction_year,
            'message': f'Estimated {years} years, {remaining_days} days remaining',
            'urgency': urgency
        }

    @classmethod
    def calculate_from_species(cls, species_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Calculate countdown from species data dictionary.

        Args:
            species_data: Dictionary containing species information

        Returns:
            Countdown dictionary
        """
        extinction_year = species_data.get('estimated_extinction_year')

        # If no pre-calculated year, calculate it
        if extinction_year is None:
            population = species_data.get('estimated_population')
            decline_rate = species_data.get('population_decrease_rate')
            taxonomy_class = species_data.get('taxonomy_class', 'default')

            if population and decline_rate:
                # Convert decline rate from percentage to decimal
                decline_rate_decimal = float(decline_rate) / 100 if decline_rate > 1 else float(decline_rate)
                extinction_year = cls.calculate_extinction_year(
                    current_population=population,
                    annual_decline_rate=decline_rate_decimal,
                    taxonomy_class=taxonomy_class
                )

        return cls.get_countdown(extinction_year)
