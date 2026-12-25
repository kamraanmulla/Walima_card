interface SectionDividerProps {
  variant?: 'gold' | 'emerald';
  widthClass?: string;
  className?: string;
}

/**
 * Static geometric diamond divider inspired by engraved Islamic print stationery.
 */
export function SectionDivider({
  variant = 'gold',
  widthClass = 'w-48',
  className = '',
}: SectionDividerProps) {
  const color = variant === 'emerald' ? '#064E3B' : '#D4AF65';
  const accent = variant === 'emerald' ? '#B08D45' : '#B08D45';

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${widthClass} ${className}`}
    >
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${color} 100%)`,
          opacity: 0.72,
        }}
      />
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path
          d="M12 1 L17 7 L12 13 L7 7 Z"
          stroke={color}
          strokeWidth="1.1"
          fill={accent}
          fillOpacity="0.22"
        />
        <circle cx="12" cy="7" r="1.8" fill={accent} />
        <circle cx="3" cy="7" r="1.2" fill={color} fillOpacity="0.7" />
        <circle cx="21" cy="7" r="1.2" fill={color} fillOpacity="0.7" />
      </svg>
      <span
        className="h-px flex-1"
        style={{
          background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
          opacity: 0.72,
        }}
      />
    </div>
  );
}

/**
 * Dignified static twin-minaret emblem echoing the center motif of card.jpeg.
 */
export function MinaretEmblem({ color = '#064E3B', accent = '#B08D45' }: { color?: string; accent?: string }) {
  return (
    <svg
      aria-hidden="true"
      width="56"
      height="32"
      viewBox="0 0 56 32"
      fill="none"
      className="mx-auto"
    >
      {/* Left minaret */}
      <path
        d="M17 29 V12 M13.5 12 H20.5 M14.5 12 C14.5 8 17 5.5 17 3 C17 5.5 19.5 8 19.5 12"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right minaret */}
      <path
        d="M39 29 V12 M35.5 12 H42.5 M36.5 12 C36.5 8 39 5.5 39 3 C39 5.5 41.5 8 41.5 12"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gentle base line */}
      <path d="M11 29 H45" stroke={accent} strokeWidth="1" strokeLinecap="round" />
      <circle cx="28" cy="24" r="1.6" fill={accent} />
    </svg>
  );
}
