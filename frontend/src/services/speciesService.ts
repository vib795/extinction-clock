import api from './api';
import { Species } from '../types/species';

export const speciesService = {
  async getAll(params?: {
    skip?: number;
    limit?: number;
    conservation_status?: string;
    search?: string;
  }): Promise<Species[]> {
    const response = await api.get('/species/', { params });
    return response.data;
  },

  async getById(id: string): Promise<Species> {
    const response = await api.get(`/species/${id}`);
    return response.data;
  },

  async getNearby(params: {
    lat: number;
    lng: number;
    radius_km?: number;
    endangered_only?: boolean;
  }): Promise<Species[]> {
    const response = await api.get('/species/nearby', { params });
    return response.data;
  },

  async search(query: string, limit?: number): Promise<Species[]> {
    const response = await api.get(`/species/search/${query}`, {
      params: { limit },
    });
    return response.data;
  },
};
