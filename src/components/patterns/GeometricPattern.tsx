interface GeometricPatternProps {
  id?: string;
  opacity?: number;
  strokeColor?: string;
  size?: number;
  className?: string;
}

/**
 * Subtle repeating Islamic 8-point star (Khatam) geometric lattice.
 * Rendered statically to maintain elegance and strong mobile performance.
 */
export function GeometricPattern({
  id = 'islamic-lattice',
  opacity = 0.08,
  strokeColor = '#D4AF65',
  size = 96,
  className = '',
}: GeometricPatternProps) {
  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id={id}
          width={size}
          height={size}
          patternUnits="userSpaceOnUse"
        >
          <g
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.7"
            strokeOpacity={opacity}
          >
            {/* Outer connecting diamond frame */}
            <path d={`M ${size / 2} 0 L ${size} ${size / 2} L ${size / 2} ${size} L 0 ${size / 2} Z`} />
            {/* Central 8-point star formed by two rotated squares */}
            <rect
              x={size * 0.28}
              y={size * 0.28}
              width={size * 0.44}
              height={size * 0.44}
            />
            <rect
              x={size * 0.28}
              y={size * 0.28}
              width={size * 0.44}
              height={size * 0.44}
              transform={`rotate(45 ${size / 2} ${size / 2})`}
            />
            {/* Inner subtle rosette circle */}
            <circle cx={size / 2} cy={size / 2} r={size * 0.11} />
            {/* Corner half-stars tying neighboring tiles seamlessly */}
            <circle cx="0" cy="0" r={size * 0.14} />
            <circle cx={size} cy="0" r={size * 0.14} />
            <circle cx="0" cy={size} r={size * 0.14} />
            <circle cx={size} cy={size} r={size * 0.14} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
