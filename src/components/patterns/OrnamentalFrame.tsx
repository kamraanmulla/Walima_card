interface CornerOrnamentProps {
  className?: string;
  color?: string;
  size?: number;
}

export function CornerOrnament({
  className = '',
  color = '#D4AF65',
  size = 44,
}: CornerOrnamentProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M2 2 H34 C24 6 16 14 12 24 C10 18 6 14 2 12 Z"
        stroke={color}
        strokeWidth="1"
        fill={color}
        fillOpacity="0.14"
      />
      <path
        d="M2 2 V34 M2 2 H34 M7 7 H25 M7 7 V25"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M7 18 C13 18 18 13 18 7"
        stroke={color}
        strokeWidth="1"
        fill="none"
      />
      <circle cx="14" cy="14" r="2.2" fill={color} />
      <circle cx="30" cy="7" r="1.4" fill={color} />
      <circle cx="7" cy="30" r="1.4" fill={color} />
    </svg>
  );
}

interface OrnamentalFrameProps {
  children?: React.ReactNode;
  variant?: 'dark' | 'ivory';
  className?: string;
  cornerSize?: number;
}

/**
 * Double champagne-gold ornamental frame with symmetric corner filigree.
 */
export function OrnamentalFrame({
  children,
  variant = 'dark',
  className = '',
  cornerSize = 42,
}: OrnamentalFrameProps) {
  const outerBorder =
    variant === 'ivory'
      ? 'border-gold-antique/55'
      : 'border-gold-champagne/40';
  const innerBorder =
    variant === 'ivory'
      ? 'border-emerald-deep/25'
      : 'border-gold-champagne/20';
  const cornerColor = variant === 'ivory' ? '#B08D45' : '#D4AF65';

  return (
    <div className={`relative border ${outerBorder} ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[6px] border ${innerBorder}`}
      />
      <CornerOrnament
        color={cornerColor}
        size={cornerSize}
        className="absolute left-1.5 top-1.5"
      />
      <CornerOrnament
        color={cornerColor}
        size={cornerSize}
        className="absolute right-1.5 top-1.5 -scale-x-100"
      />
      <CornerOrnament
        color={cornerColor}
        size={cornerSize}
        className="absolute bottom-1.5 left-1.5 -scale-y-100"
      />
      <CornerOrnament
        color={cornerColor}
        size={cornerSize}
        className="absolute bottom-1.5 right-1.5 -scale-x-100 -scale-y-100"
      />
      {children}
    </div>
  );
}
