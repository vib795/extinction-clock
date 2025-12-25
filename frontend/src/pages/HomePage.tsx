import React from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from '../hooks/useLocation';
import { useNearbySpecies } from '../hooks/useSpecies';
import { SpeciesList } from '../components/species/SpeciesList';

export const HomePage: React.FC = () => {
  const { location, loading: locationLoading } = useLocation();

  const { data: nearbySpecies, isLoading: speciesLoading } = useNearbySpecies({
    lat: location?.latitude || 0,
    lng: location?.longitude || 0,
    radius_km: 100,
    endangered_only: true,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">🦎 Extinction Clock</h1>
          <p className="text-2xl mb-2">Making Extinction Tangible</p>
          <p className="text-lg opacity-90 mb-8">
            The clock is ticking. Every sighting matters.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/explore" className="px-6 py-3 bg-white text-red-600 rounded-lg font-semibold hover:bg-gray-100 transition">
              Explore Species
            </Link>
            <Link to="/log-sighting" className="px-6 py-3 bg-red-700 text-white rounded-lg font-semibold hover:bg-red-800 transition">
              Log a Sighting
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Endangered Species Near You
        </h2>

        {locationLoading ? (
          <p className="text-gray-600">Getting your location...</p>
        ) : !location ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-800">
              Please enable location services to see species near you.
            </p>
          </div>
        ) : (
          <div className="mb-8">
            <p className="text-gray-600 mb-4">
              Showing endangered species within 100km of your location
            </p>
            <SpeciesList
              species={nearbySpecies || []}
              loading={speciesLoading}
            />
          </div>
        )}
      </section>

      <section className="bg-gray-100 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Discover</h3>
              <p className="text-gray-600">
                Find endangered species in your area and learn about their status
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">Track</h3>
              <p className="text-gray-600">
                See real-time extinction countdowns based on population decline rates
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Contribute</h3>
              <p className="text-gray-600">
                Log your sightings and contribute to citizen science efforts
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
