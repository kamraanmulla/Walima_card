import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PalaceDoors, type DoorPhase } from './PalaceDoors';
import { GeometricPattern } from '../patterns/GeometricPattern';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { SectionDivider } from '../ui/SectionDivider';
import { ActionButton } from '../ui/ActionButton';
import { HOST_INFO, INVOCATION } from '../../data/weddingData';

interface DoorEntranceStageProps {
  onEnterComplete: () => void;
  resetToken: number;
}

/**
 * Full-screen cinematic Islamic architectural entrance stage.
 * Orchestrates the 3D double-door opening sequence with deterministic timing.
 */
export function DoorEntranceStage({
  onEnterComplete,
  resetToken,
}: DoorEntranceStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [phase, setPhase] = useState<DoorPhase>('closed');
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    clearTimers();
    setPhase('closed');
    return clearTimers;
  }, [resetToken, clearTimers]);

  const handleEnter = useCallback(() => {
    if (phase !== 'closed') return;
    clearTimers();

    if (prefersReducedMotion) {
      setPhase('entered');
      onEnterComplete();
      return;
    }

    // Stage 1 & 2: Camera approaches closed grand door; gold detailing catches warm light
    setPhase('approach');

    // Stage 3: Door handles become visually prominent
    timersRef.current.push(
      window.setTimeout(() => setPhase('handles'), 520)
    );

    // Stage 4–7: Both emerald double doors swing outward around their actual hinges,
    // revealing golden sanctuary light and the invitation interior
    timersRef.current.push(
      window.setTimeout(() => setPhase('opening'), 980)
    );

    // Stage 8–9: Camera glides forward through the open archway into the invitation
    timersRef.current.push(
      window.setTimeout(() => setPhase('entering'), 2680)
    );

    // Hand full focus to the scrollable wedding invitation
    timersRef.current.push(
      window.setTimeout(() => {
        setPhase('entered');
        onEnterComplete();
      }, 3720)
    );
  }, [phase, prefersReducedMotion, clearTimers, onEnterComplete]);

  const isEnteringActive = phase !== 'closed';
  const showChrome = phase === 'closed';

  return (
    <motion.section
      aria-label="Royal Islamic entrance doors"
      className="emerald-marble-wall relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-4 py-8 sm:px-8 sm:py-10"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } }}
    >
      {/* Subtle etched Islamic geometric pattern across surrounding emerald stone */}
      <GeometricPattern
        id="palace-wall-lattice"
        opacity={0.075}
        strokeColor="#D4AF65"
        size={96}
        className="absolute inset-0 h-full w-full"
      />

      {/* Warm golden architectural ceiling spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[720px] -translate-x-1/2 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(212,175,101,0.22) 0%, rgba(7,92,70,0.08) 45%, transparent 74%)',
        }}
      />

      {/* Subtle vignette framing the viewport like a palace vestibule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-5"
      >
        <OrnamentalFrame variant="dark" className="h-full w-full" cornerSize={36} />
      </div>

      {/* Main centered entrance composition */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center">
        {/* Static dignified invocation header */}
        <motion.div
          animate={{
            opacity: showChrome ? 1 : 0,
            y: showChrome ? 0 : -14,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 max-w-xl sm:mb-6"
        >
          <p className="font-serif text-base italic tracking-wide text-gold-champagne sm:text-lg">
            {INVOCATION.lead}{' '}
            <span className="font-semibold not-italic tracking-[0.04em] text-ivory-warm">
              {INVOCATION.name}
            </span>
          </p>
          <p className="mt-0.5 font-serif text-sm italic text-ivory-warm/80 sm:text-base">
            {INVOCATION.closing}
          </p>
          <SectionDivider variant="gold" widthClass="w-36" className="my-3" />
          <p className="font-display text-[10px] uppercase tracking-[0.34em] text-gold-champagne/90 sm:text-xs">
            {HOST_INFO.names}
          </p>
        </motion.div>

        {/* Monumental 3D Islamic Palace Double Doors */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          <PalaceDoors phase={phase} />
        </motion.div>

        {/* Enter trigger button */}
        <motion.div
          animate={{
            opacity: showChrome ? 1 : 0,
            y: showChrome ? 0 : 16,
          }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 flex flex-col items-center gap-2 sm:mt-4"
        >
          <ActionButton
            variant="gold"
            onClick={handleEnter}
            disabled={isEnteringActive}
            className="px-9 py-3.5 text-xs tracking-[0.26em]"
          >
            Enter Invitation
          </ActionButton>
        </motion.div>
      </div>

      {/* Gentle warm ivory-gold threshold wash during camera pass-through */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30"
        animate={{
          opacity: phase === 'entering' ? 0.52 : 0,
        }}
        transition={{ duration: 0.85, ease: [0.42, 0, 0.2, 1] }}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,253,245,0.92) 0%, rgba(212,175,101,0.38) 55%, rgba(6,78,59,0.2) 100%)',
        }}
      />
    </motion.section>
  );
}
