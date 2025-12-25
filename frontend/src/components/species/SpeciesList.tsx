import React from 'react';
import { Species } from '../../types/species';
import { SpeciesCard } from './SpeciesCard';

interface SpeciesListProps {
  species: Species[];
  loading?: boolean;
}

export const SpeciesList: React.FC<SpeciesListProps> = ({ species, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-48 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  if (species.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No species found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {species.map((sp) => (
        <SpeciesCard key={sp.id} species={sp} />
      ))}
    </div>
  );
};

export default SpeciesList;
