import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from '../hooks/useLocation';
import { SightingForm } from '../components/sightings/SightingForm';
import { SightingFeed } from '../components/sightings/SightingFeed';

export const LogSightingPage: React.FC = () => {
  const navigate = useNavigate();
  const { location } = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Log a Sighting</h1>
          <p className="text-gray-600 mt-2">
            Contribute to citizen science by logging your wildlife observations
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Report Observation</h2>
              <SightingForm
                initialLocation={location ? {
                  lat: location.latitude,
                  lng: location.longitude
                } : undefined}
                onSuccess={() => navigate('/')}
              />
            </div>
          </div>

          <div>
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Recent Community Sightings</h2>
              <SightingFeed />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogSightingPage;
