import React from 'react';
import { Sighting } from '../../types/sighting';
import { useSightingFeed } from '../../hooks/useSightings';

export const SightingFeed: React.FC = () => {
  const { data: sightings, isLoading } = useSightingFeed(20);

  if (isLoading) {
    return <div className="text-center py-8">Loading sightings...</div>;
  }

  if (!sightings || sightings.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No sightings yet. Be the first to log one!
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sightings.map((sighting) => (
        <div key={sighting.id} className="card">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">
                {sighting.species?.common_name || 'Unknown Species'}
              </h4>
              <p className="text-sm italic text-gray-600">
                {sighting.species?.scientific_name}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                {sighting.location_name || `${sighting.latitude}, ${sighting.longitude}`}
              </p>
              {sighting.notes && (
                <p className="text-sm text-gray-600 mt-2">{sighting.notes}</p>
              )}
            </div>
            <div className="text-right text-sm text-gray-500">
              <p>{new Date(sighting.observed_at).toLocaleDateString()}</p>
              <p className="text-xs">{sighting.count} observed</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SightingFeed;
