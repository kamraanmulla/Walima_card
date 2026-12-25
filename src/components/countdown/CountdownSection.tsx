import { useState } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_EVENTS, type WeddingEvent } from '../../data/weddingData';
import { useCountdown } from '../../hooks/useCountdown';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { SectionDivider } from '../ui/SectionDivider';

export function CountdownSection() {
  // Default to Waleema & Reception (which has the exact 7:00 p.m. IST time)
  const [selectedId, setSelectedId] = useState<WeddingEvent['id']>('waleema');
  const activeEvent =
    WEDDING_EVENTS.find((ev) => ev.id === selectedId) ?? WEDDING_EVENTS[2];

  const { days, hours, minutes, seconds, isComplete } = useCountdown(
    activeEvent.countdown.targetIsoIST
  );

  const units = [
    { label: 'Days', value: String(days).padStart(2, '0') },
    { label: 'Hours', value: String(hours).padStart(2, '0') },
    { label: 'Minutes', value: String(minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrnamentalFrame
            variant="dark"
            cornerSize={44}
            className="emerald-paper rounded-[4px] px-5 py-12 text-center shadow-[0_28px_70px_rgba(2,44,36,0.72)] sm:px-10 sm:py-16"
          >
            <p className="font-display text-[10px] uppercase tracking-[0.34em] text-gold-champagne">
              Counting the Days · IST
            </p>
            <h2
              id="countdown-heading"
              className="gold-foil-text mt-2 font-display text-2xl font-semibold tracking-[0.18em] sm:text-3xl"
            >
              Wedding Countdown
            </h2>
            <SectionDivider variant="gold" widthClass="w-40" className="my-5" />

            {/* Event selector tabs */}
            <div
              role="tablist"
              aria-label="Select ceremony countdown"
              className="mx-auto mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
            >
              {WEDDING_EVENTS.map((ev) => {
                const isSelected = ev.id === selectedId;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(ev.id)}
                    className={`rounded-sm border px-4 py-2 font-display text-[10px] uppercase tracking-[0.2em] transition-all duration-300 sm:px-5 sm:text-[11px] ${
                      isSelected
                        ? 'gold-foil-surface border-gold-champagne font-semibold text-emerald-dark shadow-[0_4px_14px_rgba(2,44,36,0.45)]'
                        : 'border-gold-champagne/40 bg-emerald-dark/45 text-ivory-warm/85 hover:border-gold-champagne hover:text-gold-champagne'
                    }`}
                  >
                    {ev.navLabel}
                  </button>
                );
              })}
            </div>

            {/* Countdown tiles */}
            {isComplete ? (
              <div
                aria-live="polite"
                className="mx-auto mt-10 max-w-md rounded-[3px] border border-[#D4AF65]/50 bg-[#022C24]/75 px-6 py-7"
              >
                <p className="font-serif text-2xl italic text-[#D4AF65] sm:text-3xl">
                  This auspicious occasion has arrived.
                </p>
                <p className="mt-2 font-serif text-base text-[#FFFDF5]/85">
                  {activeEvent.countdown.targetNote}
                </p>
              </div>
            ) : (
              <div
                aria-live="polite"
                className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
              >
                {units.map((unit) => (
                  <div
                    key={unit.label}
                    className="relative rounded-[3px] border border-gold-champagne/45 bg-emerald-dark/70 px-3 py-5 shadow-[inset_0_1px_0_rgba(212,175,101,0.22),0_10px_24px_rgba(2,44,36,0.5)] sm:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-[4px] border border-gold-champagne/15"
                    />
                    <span className="gold-foil-text block font-display text-3xl font-semibold tabular-nums tracking-wider sm:text-4xl md:text-[2.75rem]">
                      {unit.value}
                    </span>
                    <span className="mt-2 block font-display text-[10px] uppercase tracking-[0.26em] text-ivory-warm/75">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Selected ceremony target metadata */}
            <div className="mt-8 space-y-1.5">
              <p className="font-serif text-lg font-medium text-ivory-warm sm:text-xl">
                {activeEvent.subtitle}
              </p>
              <p className="font-serif text-sm italic text-gold-champagne/90 sm:text-base">
                {activeEvent.countdown.targetNote}
              </p>
              {activeEvent.countdown.isDateOnlyNote && (
                <p className="mx-auto max-w-md pt-1 font-serif text-xs italic text-ivory-warm/65 sm:text-sm">
                  Countdown reflects the start of the ceremony date in India Standard Time (Asia/Kolkata). Exact Nikah timing follows the prayer schedule stated on the invitation.
                </p>
              )}
            </div>
          </OrnamentalFrame>
        </motion.div>
      </div>
    </section>
  );
}
