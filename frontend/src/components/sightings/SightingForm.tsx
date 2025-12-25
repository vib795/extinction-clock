import React, { useState } from 'react';
import { useCreateSighting } from '../../hooks/useSightings';
import { SightingCreate } from '../../types/sighting';

interface SightingFormProps {
  onSuccess?: () => void;
  selectedSpeciesId?: string;
  initialLocation?: { lat: number; lng: number };
}

export const SightingForm: React.FC<SightingFormProps> = ({
  onSuccess,
  selectedSpeciesId,
  initialLocation,
}) => {
  const createSighting = useCreateSighting();

  const [formData, setFormData] = useState<Partial<SightingCreate>>({
    species_id: selectedSpeciesId || '',
    latitude: initialLocation?.lat || 0,
    longitude: initialLocation?.lng || 0,
    location_name: '',
    observed_at: new Date().toISOString().slice(0, 16),
    count: 1,
    notes: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.species_id || !formData.latitude || !formData.longitude || !formData.observed_at) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      await createSighting.mutateAsync(formData as SightingCreate);
      alert('Sighting logged successfully!');
      onSuccess?.();
    } catch (error) {
      console.error('Error creating sighting:', error);
      alert('Failed to log sighting. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Species ID *
        </label>
        <input
          type="text"
          value={formData.species_id}
          onChange={(e) => setFormData({ ...formData, species_id: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Latitude *
          </label>
          <input
            type="number"
            step="any"
            value={formData.latitude}
            onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Longitude *
          </label>
          <input
            type="number"
            step="any"
            value={formData.longitude}
            onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Location Name
        </label>
        <input
          type="text"
          value={formData.location_name}
          onChange={(e) => setFormData({ ...formData, location_name: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="e.g., Central Park, New York"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Observed At *
        </label>
        <input
          type="datetime-local"
          value={formData.observed_at}
          onChange={(e) => setFormData({ ...formData, observed_at: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Count
        </label>
        <input
          type="number"
          min="1"
          value={formData.count}
          onChange={(e) => setFormData({ ...formData, count: parseInt(e.target.value) })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Notes
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="Additional observations..."
        />
      </div>

      <button
        type="submit"
        disabled={createSighting.isPending}
        className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {createSighting.isPending ? 'Logging Sighting...' : 'Log Sighting'}
      </button>
    </form>
  );
};

export default SightingForm;
