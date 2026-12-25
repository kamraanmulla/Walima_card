import { motion } from 'framer-motion';
import { WEDDING_EVENTS } from '../../data/weddingData';
import { EventCard } from './EventCard';
import { SectionDivider } from '../ui/SectionDivider';

export function EventsSection() {
  const [firstNikah, secondNikah, waleema] = WEDDING_EVENTS;

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 text-center sm:mb-14"
        >
          <p className="font-display text-[11px] uppercase tracking-[0.34em] text-gold-champagne">
            Schedule of Ceremonies
          </p>
          <h2
            id="events-heading"
            className="gold-foil-text mt-2 font-display text-2xl font-semibold tracking-[0.18em] sm:text-3xl md:text-4xl"
          >
            Wedding Events
          </h2>
          <SectionDivider variant="gold" widthClass="w-44" className="mt-5" />
          <p className="mx-auto mt-4 max-w-lg font-serif text-base italic text-ivory-warm/80 sm:text-lg">
            Join us with your prayers and presence across the Nikah ceremonies and Waleema reception.
          </p>
        </motion.div>

        {/* Two Nikah Ceremonies side by side on desktop */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          <EventCard event={firstNikah} />
          <EventCard event={secondNikah} />
        </div>

        {/* Waleema & Reception full-width feature card */}
        <div className="mx-auto mt-8 max-w-3xl lg:mt-10">
          <EventCard event={waleema} featured />
        </div>
      </div>
    </section>
  );
}
