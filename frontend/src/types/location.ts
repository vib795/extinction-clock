export interface Location {
  latitude: number;
  longitude: number;
  formatted?: string;
}

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  formatted: string;
  components: Record<string, any>;
  confidence: number;
}
