import api from './api';
import { Sighting, SightingCreate } from '../types/sighting';

export const sightingService = {
  async getAll(params?: {
    skip?: number;
    limit?: number;
    species_id?: string;
    days_back?: number;
  }): Promise<Sighting[]> {
    const response = await api.get('/sightings/', { params });
    return response.data;
  },

  async getById(id: string): Promise<Sighting> {
    const response = await api.get(`/sightings/${id}`);
    return response.data;
  },

  async create(sighting: SightingCreate): Promise<Sighting> {
    const response = await api.post('/sightings/', sighting);
    return response.data;
  },

  async getFeed(limit?: number): Promise<Sighting[]> {
    const response = await api.get('/sightings/feed', {
      params: { limit },
    });
    return response.data;
  },

  async getNearby(params: {
    lat: number;
    lng: number;
    radius_km?: number;
    days_back?: number;
  }): Promise<Sighting[]> {
    const response = await api.get('/sightings/nearby', { params });
    return response.data;
  },
};
