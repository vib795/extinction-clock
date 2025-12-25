export interface Sighting {
  id: string;
  species_id: string;
  user_id: string | null;
  latitude: number;
  longitude: number;
  location_name: string | null;
  observed_at: string;
  count: number;
  notes: string | null;
  photo_url: string | null;
  verified: boolean;
  verification_source: string | null;
  created_at: string;
  species?: any;
}

export interface SightingCreate {
  species_id: string;
  latitude: number;
  longitude: number;
  location_name?: string;
  observed_at: string;
  count?: number;
  notes?: string;
  photo_url?: string;
}
