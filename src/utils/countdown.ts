export interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

/**
 * Calculates timezone-safe remaining time against an explicit offset ISO timestamp
 * (e.g. `2027-01-17T19:00:00+05:30` for Asia/Kolkata / IST).
 * Never returns negative values; marks invalid or past targets as complete.
 */
export function calculateTimeRemaining(
  targetIso: string,
  nowMs: number = Date.now()
): TimeRemaining {
  const targetMs = Date.parse(targetIso);

  if (!Number.isFinite(targetMs) || !Number.isFinite(nowMs)) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const diff = targetMs - nowMs;

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours,
    minutes,
    seconds,
    isComplete: false,
  };
}
