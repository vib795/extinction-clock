import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sightingService } from '../services/sightingService';
import { SightingCreate } from '../types/sighting';

export const useSightings = (params?: {
  skip?: number;
  limit?: number;
  species_id?: string;
  days_back?: number;
}) => {
  return useQuery({
    queryKey: ['sightings', params],
    queryFn: () => sightingService.getAll(params),
  });
};

export const useSightingById = (id: string) => {
  return useQuery({
    queryKey: ['sightings', id],
    queryFn: () => sightingService.getById(id),
    enabled: !!id,
  });
};

export const useSightingFeed = (limit?: number) => {
  return useQuery({
    queryKey: ['sightings', 'feed', limit],
    queryFn: () => sightingService.getFeed(limit),
  });
};

export const useNearbySightings = (params: {
  lat: number;
  lng: number;
  radius_km?: number;
  days_back?: number;
}) => {
  return useQuery({
    queryKey: ['sightings', 'nearby', params],
    queryFn: () => sightingService.getNearby(params),
    enabled: !!params.lat && !!params.lng,
  });
};

export const useCreateSighting = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sighting: SightingCreate) => sightingService.create(sighting),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sightings'] });
    },
  });
};
