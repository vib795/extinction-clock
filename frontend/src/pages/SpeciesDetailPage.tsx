import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSpeciesById } from '../hooks/useSpecies';
import { useSightings } from '../hooks/useSightings';
import { ExtinctionClock } from '../components/species/ExtinctionClock';
import { SpeciesMap } from '../components/map/SpeciesMap';

export const SpeciesDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: species, isLoading } = useSpeciesById(id!);
  const { data: sightings } = useSightings({ species_id: id, limit: 50 });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading species details...</p>
        </div>
      </div>
    );
  }

  if (!species) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Species not found</p>
          <Link to="/explore" className="btn-primary">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <Link to="/explore" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
            ← Back to Explore
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {species.common_name || species.scientific_name}
              </h1>
              <p className="text-xl italic text-gray-600">{species.scientific_name}</p>
              <p className="text-gray-500 mt-2">
                {species.taxonomy_class} • {species.taxonomy_family}
              </p>
            </div>
            <span className={`px-4 py-2 rounded-lg text-white font-semibold ${
              species.conservation_status === 'CR' ? 'bg-red-500' :
              species.conservation_status === 'EN' ? 'bg-orange-500' :
              species.conservation_status === 'VU' ? 'bg-yellow-500' :
              'bg-green-500'
            }`}>
              {species.conservation_status}
            </span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            {species.image_url && (
              <img
                src={species.image_url}
                alt={species.common_name || species.scientific_name}
                className="w-full rounded-xl shadow-lg mb-6"
              />
            )}
            {species.description && (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4">About</h2>
                <p className="text-gray-700">{species.description}</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <ExtinctionClock
              extinctionYear={species.estimated_extinction_year}
              speciesName={species.common_name || species.scientific_name}
              conservationStatus={species.conservation_status}
            />

            {species.estimated_population && (
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-2">Population Data</h3>
                <p className="text-gray-700">
                  Estimated population: <span className="font-semibold">{species.estimated_population.toLocaleString()}</span>
                </p>
                {species.population_decrease_rate && (
                  <p className="text-gray-700 mt-1">
                    Annual decline rate: <span className="font-semibold text-red-600">{species.population_decrease_rate}%</span>
                  </p>
                )}
                {species.population_trend && (
                  <p className="text-gray-700 mt-1">
                    Trend: <span className="font-semibold capitalize">{species.population_trend}</span>
                  </p>
                )}
              </div>
            )}

            {species.threats && species.threats.length > 0 && (
              <div className="card">
                <h3 className="font-semibold text-gray-900 mb-3">Major Threats</h3>
                <ul className="space-y-2">
                  {species.threats.map((threat, index) => (
                    <li key={index} className="text-gray-700">
                      • {threat.title}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="card">
          <h2 className="text-2xl font-bold mb-4">Recent Sightings</h2>
          {sightings && sightings.length > 0 ? (
            <div className="h-96">
              <SpeciesMap
                sightings={sightings}
                species={[species]}
                showSpeciesRanges={true}
              />
            </div>
          ) : (
            <p className="text-gray-600">No sightings recorded yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpeciesDetailPage;
