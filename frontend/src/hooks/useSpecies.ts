import { useQuery } from '@tanstack/react-query';
import { speciesService } from '../services/speciesService';

export const useSpecies = (params?: {
  skip?: number;
  limit?: number;
  conservation_status?: string;
  search?: string;
}) => {
  return useQuery({
    queryKey: ['species', params],
    queryFn: () => speciesService.getAll(params),
  });
};

export const useSpeciesById = (id: string) => {
  return useQuery({
    queryKey: ['species', id],
    queryFn: () => speciesService.getById(id),
    enabled: !!id,
  });
};

export const useNearbySpecies = (params: {
  lat: number;
  lng: number;
  radius_km?: number;
  endangered_only?: boolean;
}) => {
  return useQuery({
    queryKey: ['species', 'nearby', params],
    queryFn: () => speciesService.getNearby(params),
    enabled: !!params.lat && !!params.lng,
  });
};

export const useSpeciesSearch = (query: string, limit?: number) => {
  return useQuery({
    queryKey: ['species', 'search', query, limit],
    queryFn: () => speciesService.search(query, limit),
    enabled: query.length > 0,
  });
};
