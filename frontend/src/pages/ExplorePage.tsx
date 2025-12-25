import React, { useState } from 'react';
import { useSpecies } from '../hooks/useSpecies';
import { SpeciesList } from '../components/species/SpeciesList';

export const ExplorePage: React.FC = () => {
  const [conservationStatus, setConservationStatus] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const { data: species, isLoading } = useSpecies({
    conservation_status: conservationStatus || undefined,
    search: searchQuery || undefined,
    limit: 50,
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Explore Endangered Species
          </h1>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div>
              <select
                value={conservationStatus}
                onChange={(e) => setConservationStatus(e.target.value)}
                className="w-full md:w-48 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Status</option>
                <option value="CR">Critically Endangered</option>
                <option value="EN">Endangered</option>
                <option value="VU">Vulnerable</option>
                <option value="NT">Near Threatened</option>
                <option value="LC">Least Concern</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <SpeciesList species={species || []} loading={isLoading} />
      </div>
    </div>
  );
};

export default ExplorePage;
