import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { MinaretEmblem, SectionDivider } from '../ui/SectionDivider';
import { COUPLES, HOST_INFO, INVOCATION, WEDDING_EVENTS } from '../../data/weddingData';

const STAGE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Centerpiece Warm Ivory luxury invitation card mirroring card.jpeg faithfully.
 * Sacred wording remains strictly static and dignified (no bounce, warp, or spin).
 */
export function InvitationCard() {
  const firstNikah = WEDDING_EVENTS[0];
  const secondNikah = WEDDING_EVENTS[1];
  const waleema = WEDDING_EVENTS[2];

  return (
    <section
      id="invitation"
      aria-label="Main wedding invitation"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28"
    >
      {/* Card elevation wrapper */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: STAGE_EASE }}
        className="w-full max-w-4xl"
      >
        <div
          className="ivory-paper relative rounded-[4px] p-2.5 sm:p-4"
          style={{
            boxShadow:
              '0 32px 80px rgba(2, 44, 36, 0.72), 0 12px 30px rgba(0, 0, 0, 0.4), inset 0 0 0 1px rgba(212, 175, 101, 0.45)',
          }}
        >
          <OrnamentalFrame
            variant="ivory"
            cornerSize={52}
            className="px-5 py-10 text-center text-emerald-deep sm:px-10 sm:py-14 md:px-14 md:py-16"
          >
            {/* Opening Invocation — strictly static & dignified */}
            <div className="mx-auto max-w-md">
              <p className="font-serif text-base italic tracking-wide text-emerald-deep/90 sm:text-lg">
                {INVOCATION.lead}
              </p>
              <p className="mt-0.5 font-serif text-3xl font-semibold tracking-wide text-emerald-deep sm:text-4xl">
                {INVOCATION.name}
              </p>
              <p className="mt-1 font-serif text-base italic text-emerald-deep/85 sm:text-lg">
                {INVOCATION.closing}
              </p>
            </div>

            <SectionDivider variant="emerald" widthClass="w-44" className="my-6 sm:my-7" />

            {/* Host Invitation */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25, ease: STAGE_EASE }}
              className="mx-auto max-w-xl"
            >
              <h1 className="font-serif text-2xl font-semibold tracking-wide text-emerald-deep sm:text-3xl md:text-[34px]">
                {HOST_INFO.names}
              </h1>
              <p className="mt-2.5 font-serif text-lg italic leading-relaxed text-emerald-deep/85 sm:text-xl">
                {HOST_INFO.message}
              </p>
            </motion.div>

            {/* Dual Couples Layout mirroring the original card composition */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.45, ease: STAGE_EASE }}
              className="relative mt-10 grid grid-cols-1 items-start gap-10 md:mt-12 md:grid-cols-[1fr_auto_1fr] md:gap-6"
            >
              {/* First Couple: Imran Khan & Nargis Bano */}
              <div className="flex flex-col items-center px-2">
                <p className="font-script text-[2.6rem] leading-[1.08] text-emerald-deep sm:text-[3.2rem]">
                  {COUPLES.first.groom}
                </p>
                <p className="mt-1 font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                  {COUPLES.first.groomParentage}
                </p>

                <div className="my-3 flex items-center gap-3 text-gold-antique">
                  <span className="h-px w-8 bg-gold-antique/55" />
                  <span className="font-serif text-base italic tracking-widest text-gold-antique sm:text-lg">
                    weds
                  </span>
                  <span className="h-px w-8 bg-gold-antique/55" />
                </div>

                <p className="font-script text-[2.6rem] leading-[1.08] text-emerald-deep sm:text-[3.2rem]">
                  {COUPLES.first.bride}
                </p>
                <p className="mt-1 font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                  {COUPLES.first.brideParentage}
                </p>

                <div className="mt-6 w-full max-w-xs border-t border-gold-antique/40 pt-5">
                  <p className="font-display text-xs font-semibold tracking-[0.28em] text-gold-antique">
                    {firstNikah.title}
                  </p>
                  <p className="mt-2 font-serif text-base font-medium text-emerald-deep sm:text-lg">
                    {firstNikah.dayAndDate}
                  </p>
                  <p className="font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                    ({firstNikah.hijriDate})
                  </p>
                  <p className="mt-2 font-serif text-base text-emerald-deep/90">
                    <span className="font-semibold">Time :</span> {firstNikah.timeDisplay}
                  </p>
                  <p className="mt-1 font-serif text-base leading-snug text-emerald-deep/90">
                    <span className="font-semibold">At :</span> {firstNikah.venueLines.join(' ')}
                  </p>
                </div>
              </div>

              {/* Center Ornamental Vertical Divider (Desktop) / Horizontal (Mobile) */}
              <div className="flex flex-col items-center justify-center md:self-stretch md:py-4">
                <div
                  aria-hidden="true"
                  className="hidden h-full w-px flex-col items-center justify-center md:flex"
                >
                  <span className="w-px flex-1 bg-gradient-to-b from-transparent via-gold-antique/55 to-gold-antique/35" />
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="my-3 shrink-0"
                  >
                    <rect
                      x="6"
                      y="6"
                      width="12"
                      height="12"
                      stroke="#B08D45"
                      strokeWidth="1"
                      fill="#D4AF65"
                      fillOpacity="0.16"
                    />
                    <rect
                      x="6"
                      y="6"
                      width="12"
                      height="12"
                      transform="rotate(45 12 12)"
                      stroke="#064E3B"
                      strokeOpacity="0.55"
                      strokeWidth="0.9"
                    />
                    <circle cx="12" cy="12" r="2" fill="#B08D45" />
                  </svg>
                  <span className="w-px flex-1 bg-gradient-to-t from-transparent via-gold-antique/55 to-gold-antique/35" />
                </div>
                <SectionDivider variant="emerald" widthClass="w-48" className="md:hidden" />
              </div>

              {/* Second Couple: Saddam Hussain & Saniya */}
              <div className="flex flex-col items-center px-2">
                <p className="font-script text-[2.6rem] leading-[1.08] text-emerald-deep sm:text-[3.2rem]">
                  {COUPLES.second.groom}
                </p>
                <p className="mt-1 font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                  {COUPLES.second.groomParentage}
                </p>

                <div className="my-3 flex items-center gap-3 text-gold-antique">
                  <span className="h-px w-8 bg-gold-antique/55" />
                  <span className="font-serif text-base italic tracking-widest text-gold-antique sm:text-lg">
                    weds
                  </span>
                  <span className="h-px w-8 bg-gold-antique/55" />
                </div>

                <p className="font-script text-[2.6rem] leading-[1.08] text-emerald-deep sm:text-[3.2rem]">
                  {COUPLES.second.bride}
                </p>
                <p className="mt-1 font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                  {COUPLES.second.brideParentage}
                </p>

                <div className="mt-6 w-full max-w-xs border-t border-gold-antique/40 pt-5">
                  <p className="font-display text-xs font-semibold tracking-[0.28em] text-gold-antique">
                    {secondNikah.title}
                  </p>
                  <p className="mt-2 font-serif text-base font-medium text-emerald-deep sm:text-lg">
                    {secondNikah.dayAndDate}
                  </p>
                  <p className="font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                    ({secondNikah.hijriDate})
                  </p>
                  <p className="mt-2 font-serif text-base text-emerald-deep/90">
                    <span className="font-semibold">Time :</span> {secondNikah.timeDisplay}
                  </p>
                  <p className="mt-1 font-serif text-base leading-snug text-emerald-deep/90">
                    <span className="font-semibold">At :</span> {secondNikah.venueLines.join(' ')}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Static Dignified Center Phrase: Insha-Allah */}
            <div className="mt-9 flex flex-col items-center sm:mt-10">
              <MinaretEmblem color="#064E3B" accent="#B08D45" />
              <p className="mt-1 font-serif text-xl font-medium tracking-[0.08em] text-emerald-deep sm:text-2xl">
                {INVOCATION.centerPhrase}
              </p>
            </div>

            <SectionDivider variant="emerald" widthClass="w-56" className="my-6 sm:my-7" />

            {/* Waleema & Reception Summary */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.65, ease: STAGE_EASE }}
              className="mx-auto max-w-xl"
            >
              <p className="font-display text-xs font-semibold tracking-[0.28em] text-gold-antique sm:text-[13px]">
                {waleema.title}
              </p>
              <p className="mt-2 font-serif text-lg font-medium text-emerald-deep sm:text-xl">
                {waleema.dayAndDate} ({waleema.hijriDate})
              </p>
              <p className="mt-1 font-serif text-base text-emerald-deep/90 sm:text-lg">
                <span className="font-semibold">Time :</span> {waleema.timeDisplay}
              </p>
              <p className="mt-1 font-serif text-base leading-relaxed text-emerald-deep/90 sm:text-lg">
                <span className="font-semibold">Venue :</span>{' '}
                {waleema.venueLines.join(' ')}
              </p>
            </motion.div>
          </OrnamentalFrame>
        </div>
      </motion.div>

      {/* Scroll cue into full events */}
      <motion.a
        href="#events"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="mt-8 inline-flex flex-col items-center gap-1.5 font-display text-[10px] uppercase tracking-[0.28em] text-gold-champagne/85 transition-colors hover:text-gold-champagne"
      >
        <span>Wedding Events &amp; Details</span>
        <ChevronDown className="h-4 w-4 text-gold-champagne" />
      </motion.a>
    </section>
  );
}
