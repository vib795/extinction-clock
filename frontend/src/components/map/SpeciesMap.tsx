import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMapEvents } from 'react-leaflet';
import { LatLngExpression } from 'leaflet';
import { Species } from '../../types/species';
import { Sighting } from '../../types/sighting';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in React-Leaflet
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

interface SpeciesMapProps {
  center?: LatLngExpression;
  zoom?: number;
  species?: Species[];
  sightings?: Sighting[];
  onSightingClick?: (sighting: Sighting) => void;
  onMapClick?: (lat: number, lng: number) => void;
  showSpeciesRanges?: boolean;
}

const LocationSelector: React.FC<{ onMapClick?: (lat: number, lng: number) => void }> = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick?.(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export const SpeciesMap: React.FC<SpeciesMapProps> = ({
  center = [30.2672, -97.7431], // Default to Austin, TX
  zoom = 10,
  species = [],
  sightings = [],
  onSightingClick,
  onMapClick,
  showSpeciesRanges = true,
}) => {
  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      'CR': '#dc2626', // Critically Endangered - Red
      'EN': '#ea580c', // Endangered - Orange
      'VU': '#ca8a04', // Vulnerable - Yellow
      'NT': '#65a30d', // Near Threatened - Light Green
      'LC': '#16a34a', // Least Concern - Green
    };
    return colors[status] || '#6b7280';
  };

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      className="h-full w-full rounded-xl overflow-hidden"
      style={{ minHeight: '400px' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {onMapClick && <LocationSelector onMapClick={onMapClick} />}

      {sightings.map((sighting) => (
        <Marker
          key={sighting.id}
          position={[sighting.latitude, sighting.longitude]}
          eventHandlers={{
            click: () => onSightingClick?.(sighting),
          }}
        >
          <Popup>
            <div className="text-sm p-1">
              <h4 className="font-semibold text-gray-900">
                {sighting.species?.common_name || 'Unknown Species'}
              </h4>
              <p className="text-gray-600 text-xs italic">
                {sighting.species?.scientific_name}
              </p>
              <p className="text-gray-500 mt-1">
                {sighting.location_name || 'Unknown location'}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(sighting.observed_at).toLocaleDateString()} •{' '}
                {sighting.count} observed
              </p>
              {sighting.notes && (
                <p className="text-xs text-gray-600 mt-2 border-t pt-2">
                  {sighting.notes}
                </p>
              )}
            </div>
          </Popup>
        </Marker>
      ))}

      {showSpeciesRanges &&
        species
          .filter((s) => ['CR', 'EN', 'VU'].includes(s.conservation_status))
          .map((sp) => {
            const coords = sp.geographic_range?.center;
            if (!coords) return null;

            return (
              <Circle
                key={sp.id}
                center={[coords.lat, coords.lng]}
                radius={sp.geographic_range?.radius_km ? sp.geographic_range.radius_km * 1000 : 50000}
                pathOptions={{
                  color: getStatusColor(sp.conservation_status),
                  fillColor: getStatusColor(sp.conservation_status),
                  fillOpacity: 0.15,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <h4 className="font-semibold">{sp.common_name}</h4>
                    <p className="text-xs italic text-gray-600">{sp.scientific_name}</p>
                    <span
                      className="inline-block mt-1 px-2 py-0.5 rounded text-xs text-white"
                      style={{ backgroundColor: getStatusColor(sp.conservation_status) }}
                    >
                      {sp.conservation_status}
                    </span>
                  </div>
                </Popup>
              </Circle>
            );
          })}
    </MapContainer>
  );
};

export default SpeciesMap;
