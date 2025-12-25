export const CONSERVATION_STATUS_LABELS: Record<string, string> = {
  'CR': 'Critically Endangered',
  'EN': 'Endangered',
  'VU': 'Vulnerable',
  'NT': 'Near Threatened',
  'LC': 'Least Concern',
  'DD': 'Data Deficient',
  'NE': 'Not Evaluated',
};

export const URGENCY_COLORS = {
  critical: {
    bg: 'bg-red-600',
    text: 'text-red-600',
    gradient: 'from-red-600 to-red-800',
  },
  high: {
    bg: 'bg-orange-500',
    text: 'text-orange-600',
    gradient: 'from-orange-500 to-red-600',
  },
  medium: {
    bg: 'bg-yellow-500',
    text: 'text-yellow-600',
    gradient: 'from-yellow-500 to-orange-500',
  },
  low: {
    bg: 'bg-green-500',
    text: 'text-green-600',
    gradient: 'from-green-500 to-green-600',
  },
  stable: {
    bg: 'bg-blue-500',
    text: 'text-blue-600',
    gradient: 'from-blue-500 to-green-500',
  },
};
