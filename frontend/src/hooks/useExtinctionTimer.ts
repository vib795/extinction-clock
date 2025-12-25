import { useState, useEffect, useMemo } from 'react';
import { UrgencyLevel } from '../types/species';

interface ExtinctionTimerResult {
  years: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  urgency: UrgencyLevel;
  isExpired: boolean;
}

export const useExtinctionTimer = (extinctionYear: number | null): ExtinctionTimerResult => {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return useMemo(() => {
    if (!extinctionYear) {
      return {
        years: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalSeconds: 0,
        urgency: 'stable' as const,
        isExpired: false,
      };
    }

    const extinctionDate = new Date(extinctionYear, 11, 31, 23, 59, 59);
    const diffMs = extinctionDate.getTime() - now.getTime();

    if (diffMs <= 0) {
      return {
        years: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        totalSeconds: 0,
        urgency: 'critical' as const,
        isExpired: true,
      };
    }

    const totalSeconds = Math.floor(diffMs / 1000);
    const years = Math.floor(totalSeconds / (365 * 24 * 60 * 60));
    const days = Math.floor((totalSeconds % (365 * 24 * 60 * 60)) / (24 * 60 * 60));
    const hours = Math.floor((totalSeconds % (24 * 60 * 60)) / (60 * 60));
    const minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
    const seconds = totalSeconds % 60;

    let urgency: UrgencyLevel = 'low';
    if (years < 10) urgency = 'critical';
    else if (years < 25) urgency = 'high';
    else if (years < 50) urgency = 'medium';

    return {
      years,
      days,
      hours,
      minutes,
      seconds,
      totalSeconds,
      urgency,
      isExpired: false,
    };
  }, [now, extinctionYear]);
};
