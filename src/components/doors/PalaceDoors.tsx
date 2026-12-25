import { motion } from 'framer-motion';
import { DoorPanel } from './DoorPanel';
import { GeometricPattern } from '../patterns/GeometricPattern';
import { COUPLES, HOST_INFO, INVOCATION } from '../../data/weddingData';

export type DoorPhase =
  | 'closed'
  | 'approach'
  | 'handles'
  | 'opening'
  | 'entering'
  | 'entered';

interface PalaceDoorsProps {
  phase: DoorPhase;
}

/**
 * Monumental Islamic architectural gateway featuring:
 * - Layered emerald stone/marble frame & fluted pilasters
 * - Pointed Islamic ogee archway tympanum with gold arabesque spandrels
 * - Warm sunlit Warm Ivory invitation sanctuary visible behind the doors
 * - Physically hinged 3D Royal Emerald double doors swinging outward
 * - Polished marble threshold reflecting golden sanctuary light
 */
export function PalaceDoors({ phase }: PalaceDoorsProps) {
  const isApproaching = phase !== 'closed';
  const isHandlesLit =
    phase === 'handles' || phase === 'opening' || phase === 'entering';
  const isGoldLit =
    phase === 'approach' ||
    phase === 'handles' ||
    phase === 'opening' ||
    phase === 'entering';
  const isDoorsOpen =
    phase === 'opening' || phase === 'entering' || phase === 'entered';
  const isEntering = phase === 'entering' || phase === 'entered';

  return (
    <div className="door-perspective relative mx-auto flex w-full max-w-[460px] flex-col items-center sm:max-w-[520px]">
      {/* Main architectural camera wrapper */}
      <motion.div
        className="preserve-3d relative w-full"
        animate={
          isEntering
            ? { scale: 1.5, y: 18, z: 220 }
            : phase === 'opening'
              ? { scale: 1.14, y: 4, z: 68 }
              : isApproaching
                ? { scale: 1.07, y: 0, z: 32 }
                : { scale: 1, y: 0, z: 0 }
        }
        transition={{
          duration: isEntering ? 1.15 : phase === 'opening' ? 1.65 : 0.65,
          ease: isEntering ? [0.42, 0, 0.2, 1] : [0.22, 1, 0.36, 1],
        }}
      >
        {/* Ambient architectural top crown shadow & halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 left-1/2 h-24 w-[82%] -translate-x-1/2 rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(ellipse, rgba(212,175,101,0.28) 0%, transparent 72%)',
            opacity: isGoldLit ? 0.95 : 0.55,
            transition: 'opacity 0.6s ease',
          }}
        />

        {/* ── GRAND OUTER ARCHITECTURAL PORTAL ── */}
        <div
          className="preserve-3d relative mx-auto w-[min(86vw,390px)] sm:w-[420px]"
          style={{
            filter: 'drop-shadow(0 30px 60px rgba(0, 0, 0, 0.65))',
          }}
        >
          {/* ── POINTED ISLAMIC ARCH TYMPANUM / CROWN ── */}
          <div className="relative mx-auto w-full">
            <svg
              viewBox="0 0 420 128"
              className="block h-auto w-full"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="archStoneGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stopColor="#075C46" />
                  <stop offset="48%" stopColor="#064E3B" />
                  <stop offset="100%" stopColor="#022C24" />
                </linearGradient>
                <linearGradient id="archGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#B08D45" />
                  <stop offset="32%" stopColor="#E8CE92" />
                  <stop offset="56%" stopColor="#D4AF65" />
                  <stop offset="85%" stopColor="#9B7933" />
                  <stop offset="100%" stopColor="#D4AF65" />
                </linearGradient>
                <radialGradient id="tympanumRecess" cx="50%" cy="76%" r="72%">
                  <stop offset="0%" stopColor="#075C46" stopOpacity="0.65" />
                  <stop offset="55%" stopColor="#03392C" />
                  <stop offset="100%" stopColor="#022C24" />
                </radialGradient>
              </defs>

              {/* Outer carved stone cornice top */}
              <rect x="4" y="6" width="412" height="12" rx="1" fill="#064E3B" stroke="url(#archGoldGrad)" strokeWidth="1.4" />
              <rect x="12" y="18" width="396" height="8" fill="#022C24" stroke="#B08D45" strokeOpacity="0.55" strokeWidth="0.9" />

              {/* Main rectangular arch surround block */}
              <rect x="16" y="26" width="388" height="102" fill="url(#archStoneGrad)" stroke="url(#archGoldGrad)" strokeWidth="1.6" />

              {/* Pointed Islamic ogee arch cutout / recessed tympanum */}
              <path
                d="M54,128 L54,108 C54,68 118,46 210,36 C302,46 366,68 366,108 L366,128 Z"
                fill="url(#tympanumRecess)"
                stroke="url(#archGoldGrad)"
                strokeWidth="2.8"
              />
              {/* Second inner gold arch molding */}
              <path
                d="M66,128 L66,110 C66,76 124,56 210,48 C296,56 354,76 354,110 L354,128 Z"
                fill="none"
                stroke="#D4AF65"
                strokeOpacity="0.55"
                strokeWidth="1"
              />

              {/* Subtle golden sanctuary glow inside arch transom when doors open */}
              <path
                d="M66,128 L66,110 C66,76 124,56 210,48 C296,56 354,76 354,110 L354,128 Z"
                fill="#E8CE92"
                fillOpacity={isDoorsOpen ? 0.24 : 0.05}
                style={{ transition: 'fill-opacity 1.2s ease' }}
              />

              {/* Ornate 8-point rosette medallion centered inside the arch tympanum */}
              <g transform="translate(210 92)">
                <circle r="24" fill="#064E3B" stroke="url(#archGoldGrad)" strokeWidth="1.4" />
                <circle r="20" fill="none" stroke="#D4AF65" strokeOpacity="0.45" strokeWidth="0.7" strokeDasharray="2 2.5" />
                <rect x="-12" y="-12" width="24" height="24" fill="#022C24" stroke="url(#archGoldGrad)" strokeWidth="1.2" />
                <rect
                  x="-12"
                  y="-12"
                  width="24"
                  height="24"
                  transform="rotate(45)"
                  fill="#022C24"
                  stroke="url(#archGoldGrad)"
                  strokeWidth="1.2"
                />
                <circle r="4.5" fill="#D4AF65" fillOpacity="0.88" />
                <circle r="1.8" fill="#FFFDF5" />
              </g>

              {/* Symmetric arabesque scroll arms filling the tympanum */}
              <g stroke="url(#archGoldGrad)" strokeWidth="1.15" fill="none" strokeOpacity="0.82">
                <path d="M180,92 C158,92 140,80 124,96 C110,110 94,112 80,108" />
                <path d="M240,92 C262,92 280,80 296,96 C310,110 326,112 340,108" />
                <path d="M186,82 C164,68 142,70 122,82" strokeOpacity="0.55" />
                <path d="M234,82 C256,68 278,70 298,82" strokeOpacity="0.55" />
              </g>

              {/* Corner spandrel filigree stars */}
              <circle cx="40" cy="48" r="5" fill="none" stroke="#D4AF65" strokeOpacity="0.55" strokeWidth="1" />
              <circle cx="40" cy="48" r="1.6" fill="#D4AF65" fillOpacity="0.8" />
              <circle cx="380" cy="48" r="5" fill="none" stroke="#D4AF65" strokeOpacity="0.55" strokeWidth="1" />
              <circle cx="380" cy="48" r="1.6" fill="#D4AF65" fillOpacity="0.8" />

              {/* Keystone finial jewel at apex of cornice */}
              <path d="M210,1 L217,12 L210,23 L203,12 Z" fill="url(#archGoldGrad)" stroke="#5E4618" strokeWidth="0.8" />
              <circle cx="210" cy="12" r="2.2" fill="#FFFDF5" fillOpacity="0.9" />
            </svg>
          </div>

          {/* ── DOORWAY BODY: LEFT PILASTER | DOUBLE DOORS | RIGHT PILASTER ── */}
          <div className="preserve-3d relative mx-auto flex h-[320px] w-full items-stretch justify-center sm:h-[385px]">
            {/* Left fluted emerald & gold architectural pilaster */}
            <div
              aria-hidden="true"
              className="relative z-20 flex w-[13%] flex-col justify-between border-y border-l border-gold-champagne/55"
              style={{
                background:
                  'linear-gradient(90deg, #022C24 0%, #075C46 38%, #064E3B 72%, #022C24 100%)',
                boxShadow: 'inset -6px 0 12px rgba(2,44,36,0.75)',
              }}
            >
              {/* Capital */}
              <div className="gold-foil-surface h-4 w-full border-b border-emerald-dark/60" />
              {/* Vertical gold fluting inlays */}
              <div className="flex flex-1 items-stretch justify-center gap-1.5 py-2 sm:gap-2">
                <span className="w-[1.5px] bg-gradient-to-b from-gold-champagne/55 via-gold-antique/25 to-gold-champagne/55" />
                <span className="w-[1px] bg-gradient-to-b from-gold-champagne/40 via-gold-antique/18 to-gold-champagne/40" />
                <span className="w-[1.5px] bg-gradient-to-b from-gold-champagne/55 via-gold-antique/25 to-gold-champagne/55" />
              </div>
              {/* Plinth base */}
              <div className="h-7 w-full border-t border-gold-champagne/65 bg-emerald-dark">
                <div className="gold-foil-surface h-[3px] w-full" />
              </div>
            </div>

            {/* Center 3D Doorway Opening & Recessed Sanctuary */}
            <div
              className="preserve-3d relative flex flex-1 items-stretch"
              style={{
                boxShadow:
                  'inset 0 10px 24px rgba(0, 0, 0, 0.55), 0 0 0 2px rgba(176, 141, 69, 0.65)',
              }}
            >
              {/* ── WARM GOLDEN SANCTUARY & INVITATION INTERIOR (behind doors) ── */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden px-4 py-6 text-center"
                style={{
                  transform: 'translateZ(-18px)',
                  background:
                    'radial-gradient(ellipse at 50% 42%, #FFFDF5 0%, #F7ECCE 36%, #E4C98A 68%, #9A7734 100%)',
                }}
              >
                {/* Faint sunlit geometric lattice in sanctuary interior */}
                <GeometricPattern
                  id="sanctuary-inner-lattice"
                  strokeColor="#064E3B"
                  opacity={0.08}
                  size={52}
                  className="absolute inset-0 h-full w-full"
                />

                {/* Soft warm golden volumetric shaft */}
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  animate={{
                    opacity: isDoorsOpen ? 0.92 : 0.2,
                  }}
                  transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, rgba(255,253,245,0.92) 0%, rgba(212,175,101,0.28) 54%, rgba(6,78,59,0.25) 100%)',
                  }}
                />

                {/* Serene preview of the wedding invitation awaiting inside */}
                <motion.div
                  className="relative z-10 flex flex-col items-center text-emerald-deep"
                  animate={{
                    opacity: isDoorsOpen ? 1 : 0.35,
                    scale: isEntering ? 1.06 : isDoorsOpen ? 1 : 0.95,
                  }}
                  transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="font-serif text-[10px] italic text-emerald-deep/85 sm:text-xs">
                    {INVOCATION.lead} <span className="font-semibold not-italic">{INVOCATION.name}</span>
                  </p>
                  <div className="my-2 h-px w-16 bg-gold-antique/60" />
                  <p className="font-display text-[9px] uppercase tracking-[0.26em] text-gold-antique sm:text-[10px]">
                    {HOST_INFO.names}
                  </p>
                  <p className="mt-3 font-script text-2xl leading-tight text-emerald-deep sm:text-3xl">
                    {COUPLES.first.groom}
                  </p>
                  <p className="font-serif text-xs italic text-gold-antique">&amp; {COUPLES.first.bride}</p>
                  <span className="my-2 block h-px w-10 bg-emerald-deep/25" />
                  <p className="font-script text-2xl leading-tight text-emerald-deep sm:text-3xl">
                    {COUPLES.second.groom}
                  </p>
                  <p className="font-serif text-xs italic text-gold-antique">&amp; {COUPLES.second.bride}</p>
                  <p className="mt-3 font-display text-[9px] uppercase tracking-[0.24em] text-emerald-deep/75">
                    January 2027
                  </p>
                </motion.div>
              </div>

              {/* Inner brass door frame rabbet strip along top */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[3px] gold-foil-surface opacity-85"
              />

              {/* ── BOTH 3D HINGED DOUBLE DOORS ── */}
              <div className="preserve-3d relative z-10 flex h-full w-full">
                <DoorPanel
                  side="left"
                  isOpen={isDoorsOpen}
                  highlightHandles={isHandlesLit}
                  goldLit={isGoldLit}
                />
                <DoorPanel
                  side="right"
                  isOpen={isDoorsOpen}
                  highlightHandles={isHandlesLit}
                  goldLit={isGoldLit}
                />
              </div>

              {/* Subtle golden beam emerging through center crack at start of opening */}
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1/2 z-0 w-10 -translate-x-1/2 blur-md"
                animate={{
                  opacity: isDoorsOpen ? 0.85 : isHandlesLit ? 0.35 : 0,
                  scaleX: isDoorsOpen ? 3.5 : 1,
                }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background:
                    'linear-gradient(180deg, rgba(255,253,245,0.2) 0%, rgba(232,206,146,0.92) 50%, rgba(255,253,245,0.4) 100%)',
                }}
              />
            </div>

            {/* Right fluted emerald & gold architectural pilaster */}
            <div
              aria-hidden="true"
              className="relative z-20 flex w-[13%] flex-col justify-between border-y border-r border-gold-champagne/55"
              style={{
                background:
                  'linear-gradient(270deg, #022C24 0%, #075C46 38%, #064E3B 72%, #022C24 100%)',
                boxShadow: 'inset 6px 0 12px rgba(2,44,36,0.75)',
              }}
            >
              {/* Capital */}
              <div className="gold-foil-surface h-4 w-full border-b border-emerald-dark/60" />
              {/* Vertical gold fluting inlays */}
              <div className="flex flex-1 items-stretch justify-center gap-1.5 py-2 sm:gap-2">
                <span className="w-[1.5px] bg-gradient-to-b from-gold-champagne/55 via-gold-antique/25 to-gold-champagne/55" />
                <span className="w-[1px] bg-gradient-to-b from-gold-champagne/40 via-gold-antique/18 to-gold-champagne/40" />
                <span className="w-[1.5px] bg-gradient-to-b from-gold-champagne/55 via-gold-antique/25 to-gold-champagne/55" />
              </div>
              {/* Plinth base */}
              <div className="h-7 w-full border-t border-gold-champagne/65 bg-emerald-dark">
                <div className="gold-foil-surface h-[3px] w-full" />
              </div>
            </div>
          </div>

          {/* ── STEPPED EMERALD MARBLE THRESHOLD & REFLECTION ── */}
          <div aria-hidden="true" className="relative mx-auto w-full">
            {/* Upper brass threshold sill */}
            <div className="mx-auto h-2 w-[104%] -translate-x-[2%] gold-foil-surface shadow-[0_3px_10px_rgba(0,0,0,0.5)]" />
            {/* First marble step */}
            <div
              className="mx-auto h-3.5 w-[108%] -translate-x-[4%] border-b border-gold-champagne/40"
              style={{
                background:
                  'linear-gradient(180deg, #064E3B 0%, #022C24 100%)',
              }}
            />
            {/* Warm golden light spilling onto the marble floor when doors open */}
            <motion.div
              animate={{
                opacity: isDoorsOpen ? 0.8 : isGoldLit ? 0.25 : 0.08,
                scaleX: isDoorsOpen ? 1.1 : 0.65,
              }}
              transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto h-8 w-[84%] rounded-b-full blur-xl"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 0%, rgba(232,206,146,0.55) 0%, rgba(212,175,101,0.18) 52%, transparent 80%)',
              }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
