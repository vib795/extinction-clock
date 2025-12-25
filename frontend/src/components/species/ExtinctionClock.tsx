import React from 'react';
import { useExtinctionTimer } from '../../hooks/useExtinctionTimer';
import { ConservationStatus, UrgencyLevel } from '../../types/species';

interface ExtinctionClockProps {
  extinctionYear: number | null;
  speciesName: string;
  conservationStatus: ConservationStatus;
}

const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <span className="text-3xl font-bold font-mono">{value.toString().padStart(2, '0')}</span>
    <span className="text-xs uppercase tracking-wider opacity-70">{label}</span>
  </div>
);

const StatusBadge: React.FC<{ status: ConservationStatus }> = ({ status }) => {
  const colors: Record<ConservationStatus, string> = {
    'CR': 'bg-red-500',
    'EN': 'bg-orange-500',
    'VU': 'bg-yellow-500',
    'NT': 'bg-lime-500',
    'LC': 'bg-green-500',
    'DD': 'bg-gray-400',
    'NE': 'bg-gray-400',
  };
  return <span className={`w-2 h-2 rounded-full ${colors[status] || 'bg-gray-400'}`} />;
};

export const ExtinctionClock: React.FC<ExtinctionClockProps> = ({
  extinctionYear,
  speciesName,
  conservationStatus
}) => {
  const { years, days, hours, minutes, seconds, urgency } = useExtinctionTimer(extinctionYear);

  const urgencyColors: Record<UrgencyLevel, string> = {
    critical: 'from-red-600 to-red-800',
    high: 'from-orange-500 to-red-600',
    medium: 'from-yellow-500 to-orange-500',
    low: 'from-green-500 to-green-600',
    stable: 'from-blue-500 to-green-500'
  };

  if (!extinctionYear) {
    return (
      <div className="bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl p-6 text-white shadow-xl">
        <h3 className="text-lg font-semibold mb-2">Population Stable</h3>
        <p className="text-sm opacity-90">
          {speciesName} population is currently stable or increasing.
        </p>
      </div>
    );
  }

  return (
    <div className={`bg-gradient-to-br ${urgencyColors[urgency]} rounded-2xl p-6 text-white shadow-xl`}>
      <div className="text-center">
        <h3 className="text-sm uppercase tracking-wider opacity-80 mb-1">
          Time Remaining for {speciesName}
        </h3>

        <div className="grid grid-cols-5 gap-2 my-4">
          <TimeUnit value={years} label="Years" />
          <TimeUnit value={days} label="Days" />
          <TimeUnit value={hours} label="Hours" />
          <TimeUnit value={minutes} label="Mins" />
          <TimeUnit value={seconds} label="Secs" />
        </div>

        <div className="mt-4 pt-4 border-t border-white/20">
          <span className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm">
            <StatusBadge status={conservationStatus} />
            {conservationStatus}
          </span>
        </div>

        <p className="text-xs mt-3 opacity-70">
          Projected extinction: {extinctionYear}
        </p>
      </div>
    </div>
  );
};

export default ExtinctionClock;
