export interface Species {
  id: string;
  scientific_name: string;
  common_name: string | null;
  iucn_id: number | null;
  ebird_species_code: string | null;
  conservation_status: ConservationStatus;
  population_trend: PopulationTrend | null;
  estimated_population: number | null;
  population_decrease_rate: number | null;
  estimated_extinction_year: number | null;
  taxonomy_class: string | null;
  taxonomy_order: string | null;
  taxonomy_family: string | null;
  image_url: string | null;
  description: string | null;
  habitat: string | null;
  geographic_range: GeographicRange | null;
  threats: Threat[] | null;
  last_iucn_assessment: string | null;
  last_synced_at: string;
  created_at: string;
  updated_at: string;
  countdown?: ExtinctionCountdown;
}

export type ConservationStatus = 'CR' | 'EN' | 'VU' | 'NT' | 'LC' | 'DD' | 'NE';

export type PopulationTrend = 'increasing' | 'stable' | 'decreasing' | 'unknown';

export type UrgencyLevel = 'critical' | 'high' | 'medium' | 'low' | 'stable';

export interface GeographicRange {
  center?: {
    lat: number;
    lng: number;
  };
  radius_km?: number;
  [key: string]: any;
}

export interface Threat {
  title: string;
  timing: string;
  score: string;
  [key: string]: any;
}

export interface ExtinctionCountdown {
  status: 'stable' | 'declining' | 'critical';
  years: number;
  days: number;
  total_days: number;
  extinction_year: number | null;
  message: string;
  urgency: UrgencyLevel;
}
