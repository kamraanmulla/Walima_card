import { useEffect, useState } from 'react';
import { calculateTimeRemaining, type TimeRemaining } from '../utils/countdown';

export function useCountdown(targetIso: string): TimeRemaining {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetIso)
  );

  useEffect(() => {
    setRemaining(calculateTimeRemaining(targetIso));
    const timer = window.setInterval(() => {
      setRemaining(calculateTimeRemaining(targetIso));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetIso]);

  return remaining;
}
