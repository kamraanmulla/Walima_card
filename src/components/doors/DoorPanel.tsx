import { motion } from 'framer-motion';

interface DoorPanelProps {
  side: 'left' | 'right';
  isOpen: boolean;
  highlightHandles: boolean;
  goldLit: boolean;
}

/**
 * Single physically-hinged 3D Royal Emerald & Champagne-Gold palace door leaf.
 *
 * - Left door hinges on `left center` and rotates `-114deg` outward (+Z -> left)
 * - Right door hinges on `right center` and rotates `+114deg` outward (+Z -> right)
 * - Includes true door thickness edge strip, finished interior back face,
 *   3-tier carved architectural niches, 8-point Islamic Khatam star medallion,
 *   arabesque spandrels, brass hinges, and sculpted gold ring handle.
 */
export function DoorPanel({
  side,
  isOpen,
  highlightHandles,
  goldLit,
}: DoorPanelProps) {
  const isLeft = side === 'left';
  const targetAngle = isOpen ? (isLeft ? -114 : 114) : 0;
  const uid = isLeft ? 'left' : 'right';

  return (
    <motion.div
      className="preserve-3d relative h-full w-1/2"
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        zIndex: 10,
      }}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: targetAngle }}
      transition={{
        duration: 1.75,
        ease: [0.32, 0.04, 0.2, 1],
      }}
    >
      {/* EXTERIOR DOOR FACE (front) */}
      <div
        className="backface-hidden emerald-door-wood absolute inset-0 overflow-hidden"
        style={{
          transform: 'translateZ(6px)',
          boxShadow: isLeft
            ? 'inset -10px 0 22px rgba(2, 44, 36, 0.65), inset 4px 0 12px rgba(212, 175, 101, 0.14)'
            : 'inset 10px 0 22px rgba(2, 44, 36, 0.65), inset -4px 0 12px rgba(212, 175, 101, 0.14)',
        }}
      >
        {/* Detailed carved architectural molding & Islamic geometric relief SVG */}
        <svg
          viewBox="0 0 220 440"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`goldTrim-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#B08D45" />
              <stop offset="32%" stopColor="#E6C987" />
              <stop offset="56%" stopColor="#D4AF65" />
              <stop offset="84%" stopColor="#9C7A34" />
              <stop offset="100%" stopColor="#D4AF65" />
            </linearGradient>
            <linearGradient id={`panelRecess-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#022C24" stopOpacity="0.88" />
              <stop offset="50%" stopColor="#043E2F" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#022C24" stopOpacity="0.94" />
            </linearGradient>
            <linearGradient id={`panelLit-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#075C46" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#022C24" stopOpacity="0.65" />
            </linearGradient>
          </defs>

          {/* Outer recessed brass perimeter trim */}
          <rect
            x="6"
            y="6"
            width="208"
            height="428"
            fill="none"
            stroke={`url(#goldTrim-${uid})`}
            strokeWidth="2.4"
            strokeOpacity={goldLit ? 0.96 : 0.78}
          />
          <rect
            x="13"
            y="13"
            width="194"
            height="414"
            fill="none"
            stroke="#D4AF65"
            strokeWidth="0.9"
            strokeOpacity={goldLit ? 0.68 : 0.42}
          />

          {/* ── TIER 1: UPPER POINTED ISLAMIC ARCH NICHE ── */}
          <path
            d="M26,136 V72 C26,46 58,28 110,24 C162,28 194,46 194,72 V136 Z"
            fill={`url(#panelRecess-${uid})`}
            stroke={`url(#goldTrim-${uid})`}
            strokeWidth="1.9"
          />
          <path
            d="M34,129 V74 C34,52 62,36 110,33 C158,36 186,52 186,74 V129 Z"
            fill="none"
            stroke="#D4AF65"
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
          {/* Carved floral arabesque finial inside upper arch */}
          <g transform="translate(110 86)" stroke={`url(#goldTrim-${uid})`} fill="none">
            <path
              d="M0,-34 C12,-24 18,-10 18,4 C18,18 10,26 0,30 C-10,26 -18,18 -18,4 C-18,-10 -12,-24 0,-34 Z"
              strokeWidth="1.25"
              fill="#D4AF65"
              fillOpacity="0.1"
            />
            <path
              d="M0,-22 C8,-14 11,-4 11,4 C11,12 6,18 0,21 C-6,18 -11,12 -11,4 C-11,-4 -8,-14 0,-22 Z"
              strokeWidth="0.9"
            />
            <circle cx="0" cy="2" r="3.2" fill="#D4AF65" fillOpacity="0.85" />
            {/* Symmetric side scroll fronds */}
            <path d="M-18,4 C-30,4 -40,-6 -44,-16 C-34,-12 -24,-8 -18,0" strokeWidth="1" />
            <path d="M18,4 C30,4 40,-6 44,-16 C34,-12 24,-8 18,0" strokeWidth="1" />
            <path d="M-16,14 C-28,20 -38,20 -46,16" strokeWidth="0.9" strokeOpacity="0.7" />
            <path d="M16,14 C28,20 38,20 46,16" strokeWidth="0.9" strokeOpacity="0.7" />
            <circle cx="-48" cy="-16" r="1.8" fill="#D4AF65" />
            <circle cx="48" cy="-16" r="1.8" fill="#D4AF65" />
          </g>

          {/* Horizontal gold frieze divider */}
          <line x1="22" y1="150" x2="198" y2="150" stroke={`url(#goldTrim-${uid})`} strokeWidth="1.4" strokeOpacity="0.75" />
          <circle cx="110" cy="150" r="3.4" fill="#064E3B" stroke="#D4AF65" strokeWidth="1.2" />

          {/* ── TIER 2: GRAND CENTRAL ISLAMIC GEOMETRIC PANEL ── */}
          <rect
            x="24"
            y="164"
            width="172"
            height="148"
            rx="2"
            fill={`url(#panelRecess-${uid})`}
            stroke={`url(#goldTrim-${uid})`}
            strokeWidth="2.1"
          />
          <rect
            x="32"
            y="172"
            width="156"
            height="132"
            rx="1"
            fill={`url(#panelLit-${uid})`}
            stroke="#D4AF65"
            strokeOpacity="0.48"
            strokeWidth="0.9"
          />

          {/* Subtle corner spandrel triangles */}
          <path d="M32,198 L58,172 M188,198 L162,172 M32,278 L58,304 M188,278 L162,304" stroke="#D4AF65" strokeOpacity="0.45" strokeWidth="0.9" />
          <circle cx="40" cy="180" r="2" fill="#D4AF65" fillOpacity="0.75" />
          <circle cx="180" cy="180" r="2" fill="#D4AF65" fillOpacity="0.75" />
          <circle cx="40" cy="296" r="2" fill="#D4AF65" fillOpacity="0.75" />
          <circle cx="180" cy="296" r="2" fill="#D4AF65" fillOpacity="0.75" />

          {/* Grand carved 8-point Islamic Khatam star medallion */}
          <g transform="translate(110 238)">
            <circle r="48" fill="none" stroke={`url(#goldTrim-${uid})`} strokeWidth="1.1" strokeOpacity="0.58" />
            <circle r="43" fill="none" stroke="#D4AF65" strokeWidth="0.7" strokeDasharray="2 3" strokeOpacity="0.55" />
            <rect
              x="-27"
              y="-27"
              width="54"
              height="54"
              fill="#064E3B"
              fillOpacity="0.72"
              stroke={`url(#goldTrim-${uid})`}
              strokeWidth="1.7"
            />
            <rect
              x="-27"
              y="-27"
              width="54"
              height="54"
              transform="rotate(45)"
              fill="#064E3B"
              fillOpacity="0.65"
              stroke={`url(#goldTrim-${uid})`}
              strokeWidth="1.7"
            />
            <rect
              x="-16"
              y="-16"
              width="32"
              height="32"
              fill="none"
              stroke="#E6C987"
              strokeWidth="1"
              strokeOpacity="0.82"
            />
            <rect
              x="-16"
              y="-16"
              width="32"
              height="32"
              transform="rotate(45)"
              fill="none"
              stroke="#E6C987"
              strokeWidth="1"
              strokeOpacity="0.82"
            />
            <circle r="8.5" fill="#B08D45" fillOpacity="0.45" stroke="#E6C987" strokeWidth="1.2" />
            <circle r="3.2" fill="#FFFDF5" fillOpacity="0.88" />
          </g>

          {/* Horizontal gold frieze divider */}
          <line x1="22" y1="326" x2="198" y2="326" stroke={`url(#goldTrim-${uid})`} strokeWidth="1.4" strokeOpacity="0.75" />
          <circle cx="110" cy="326" r="3.4" fill="#064E3B" stroke="#D4AF65" strokeWidth="1.2" />

          {/* ── TIER 3: LOWER ARCHITECTURAL PANEL ── */}
          <rect
            x="26"
            y="340"
            width="168"
            height="76"
            rx="2"
            fill={`url(#panelRecess-${uid})`}
            stroke={`url(#goldTrim-${uid})`}
            strokeWidth="1.9"
          />
          <rect
            x="34"
            y="348"
            width="152"
            height="60"
            rx="1"
            fill="none"
            stroke="#D4AF65"
            strokeOpacity="0.42"
            strokeWidth="0.9"
          />
          <path
            d="M110,356 L152,378 L110,400 L68,378 Z"
            fill="#D4AF65"
            fillOpacity="0.08"
            stroke={`url(#goldTrim-${uid})`}
            strokeWidth="1.2"
          />
          <path
            d="M110,365 L134,378 L110,391 L86,378 Z"
            fill="none"
            stroke="#D4AF65"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <circle cx="110" cy="378" r="2.8" fill="#D4AF65" fillOpacity="0.85" />
        </svg>

        {/* Center vertical meeting astragal gold molding */}
        <div
          aria-hidden="true"
          className={`gold-foil-surface pointer-events-none absolute inset-y-0 w-[4px] ${
            isLeft ? 'right-0' : 'left-0'
          }`}
          style={{
            boxShadow: isLeft
              ? '-2px 0 6px rgba(2,44,36,0.65)'
              : '2px 0 6px rgba(2,44,36,0.65)',
          }}
        />

        {/* Brass Hinge Plates mounted on the outer vertical edge */}
        {[14, 50, 86].map((topPct) => (
          <div
            key={topPct}
            aria-hidden="true"
            className={`pointer-events-none absolute z-10 h-9 w-[10px] -translate-y-1/2 rounded-[1px] sm:h-11 sm:w-[12px] ${
              isLeft ? 'left-0' : 'right-0'
            }`}
            style={{
              top: `${topPct}%`,
              background:
                'linear-gradient(90deg, #7E6227 0%, #D4AF65 40%, #E8CE92 60%, #8C6D2E 100%)',
              boxShadow: '0 2px 6px rgba(2,44,36,0.75)',
              borderTop: '1px solid rgba(255,253,245,0.45)',
              borderBottom: '1px solid rgba(2,44,36,0.7)',
            }}
          >
            {/* Hinge pin segments */}
            <div className="mx-auto mt-1 h-[1px] w-full bg-emerald-dark/65" />
            <div className="mx-auto mt-3 h-[1px] w-full bg-emerald-dark/65" />
            <div className="mx-auto mt-3 h-[1px] w-full bg-emerald-dark/65" />
          </div>
        ))}

        {/* Realistic sculpted Champagne-Gold Door Handle & Palace Knocker Ring */}
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute top-[54%] z-20 -translate-y-1/2 ${
            isLeft ? 'right-[10px] sm:right-[14px]' : 'left-[10px] sm:left-[14px]'
          }`}
          animate={{
            filter: highlightHandles
              ? 'brightness(1.32) drop-shadow(0 0 12px rgba(232,206,146,0.68))'
              : 'brightness(1) drop-shadow(0 4px 7px rgba(2,44,36,0.82))',
            scale: highlightHandles ? 1.08 : 1,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg
            width="36"
            height="72"
            viewBox="0 0 36 72"
            fill="none"
            className="h-[52px] w-[26px] sm:h-[68px] sm:w-[34px]"
          >
            <defs>
              <linearGradient id={`handleBrass-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF5" />
                <stop offset="22%" stopColor="#E6C987" />
                <stop offset="56%" stopColor="#D4AF65" />
                <stop offset="86%" stopColor="#9B7933" />
                <stop offset="100%" stopColor="#6E541E" />
              </linearGradient>
            </defs>
            {/* Pointed Islamic mandorla escutcheon backplate */}
            <path
              d="M18,2 C27,13 31,24 31,36 C31,48 27,59 18,70 C9,59 5,48 5,36 C5,24 9,13 18,2 Z"
              fill={`url(#handleBrass-${uid})`}
              stroke="#5E4618"
              strokeWidth="1"
            />
            {/* Recessed inner emerald accent bezel */}
            <path
              d="M18,10 C24,18 26,27 26,36 C26,45 24,54 18,62 C12,54 10,45 10,36 C10,27 12,18 18,10 Z"
              fill="#064E3B"
              fillOpacity="0.88"
              stroke="#E6C987"
              strokeWidth="0.9"
            />
            {/* Center mounting boss */}
            <circle cx="18" cy="27" r="4.6" fill={`url(#handleBrass-${uid})`} stroke="#5E4618" strokeWidth="0.7" />
            {/* Heavy sculpted palace pull ring */}
            <circle
              cx="18"
              cy="41"
              r="10.5"
              fill="none"
              stroke={`url(#handleBrass-${uid})`}
              strokeWidth="3.6"
            />
            <circle
              cx="18"
              cy="41"
              r="10.5"
              fill="none"
              stroke="#FFFDF5"
              strokeOpacity="0.45"
              strokeWidth="0.8"
            />
            {/* Highlight specular glint on ring top */}
            <circle cx="18" cy="27" r="1.8" fill="#FFFDF5" fillOpacity="0.85" />
          </svg>
        </motion.div>

        {/* Subtle warm metallic light sweep across closed doors */}
        {!isOpen && (
          <div
            aria-hidden="true"
            className="door-gold-sheen pointer-events-none absolute inset-0 overflow-hidden"
          />
        )}

        {/* Warm golden spill highlight intensifying along the meeting edge as doors part */}
        <motion.div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 w-10 ${
            isLeft ? 'right-0' : 'left-0'
          }`}
          animate={{ opacity: goldLit ? 0.55 : 0 }}
          transition={{ duration: 0.7 }}
          style={{
            background: isLeft
              ? 'linear-gradient(270deg, rgba(232,206,146,0.5) 0%, transparent 100%)'
              : 'linear-gradient(90deg, rgba(232,206,146,0.5) 0%, transparent 100%)',
          }}
        />
      </div>

      {/* 3D INNER DOOR THICKNESS EDGE (visible on the meeting edge as doors swing open!) */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 w-[12px]"
        style={{
          [isLeft ? 'right' : 'left']: '-6px',
          transform: isLeft ? 'rotateY(90deg)' : 'rotateY(-90deg)',
          background:
            'linear-gradient(180deg, #8C6D2E 0%, #D4AF65 38%, #B08D45 72%, #6D531E 100%)',
          boxShadow: 'inset 0 0 8px rgba(2,44,36,0.4)',
        }}
      />

      {/* FINISHED INTERIOR DOOR BACK FACE (visible from inside as doors swing past 90°) */}
      <div
        aria-hidden="true"
        className="backface-hidden emerald-door-wood absolute inset-0 border border-gold-antique/50"
        style={{
          transform: 'rotateY(180deg) translateZ(6px)',
          boxShadow: 'inset 0 0 28px rgba(2,44,36,0.72)',
        }}
      >
        <div className="absolute inset-4 border border-gold-champagne/35" />
        <div className="absolute inset-6 border border-gold-antique/25" />
      </div>
    </motion.div>
  );
}
