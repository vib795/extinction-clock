import React from 'react';
import { Species } from '../../types/species';
import { Link } from 'react-router-dom';

interface SpeciesCardProps {
  species: Species;
}

export const SpeciesCard: React.FC<SpeciesCardProps> = ({ species }) => {
  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      'CR': 'bg-red-500',
      'EN': 'bg-orange-500',
      'VU': 'bg-yellow-500',
      'NT': 'bg-lime-500',
      'LC': 'bg-green-500',
      'DD': 'bg-gray-400',
      'NE': 'bg-gray-400',
    };
    return colors[status] || 'bg-gray-400';
  };

  const getUrgencyColor = (urgency?: string): string => {
    const colors: Record<string, string> = {
      'critical': 'text-red-600',
      'high': 'text-orange-600',
      'medium': 'text-yellow-600',
      'low': 'text-green-600',
      'stable': 'text-blue-600',
    };
    return colors[urgency || 'stable'] || 'text-gray-600';
  };

  return (
    <Link to={`/species/${species.id}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer">
        {species.image_url && (
          <img
            src={species.image_url}
            alt={species.common_name || species.scientific_name}
            className="w-full h-48 object-cover rounded-t-xl"
          />
        )}
        <div className={species.image_url ? '' : 'pt-0'}>
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {species.common_name || species.scientific_name}
              </h3>
              <p className="text-sm italic text-gray-600">
                {species.scientific_name}
              </p>
            </div>
            <span
              className={`inline-block px-2 py-1 rounded text-xs text-white font-semibold ${getStatusColor(
                species.conservation_status
              )}`}
            >
              {species.conservation_status}
            </span>
          </div>

          {species.countdown && (
            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
              <p className={`text-sm font-semibold ${getUrgencyColor(species.countdown.urgency)}`}>
                {species.countdown.message}
              </p>
              {species.countdown.extinction_year && (
                <p className="text-xs text-gray-500 mt-1">
                  Projected extinction: {species.countdown.extinction_year}
                </p>
              )}
            </div>
          )}

          {species.description && (
            <p className="text-sm text-gray-600 mt-3 line-clamp-2">
              {species.description}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default SpeciesCard;
