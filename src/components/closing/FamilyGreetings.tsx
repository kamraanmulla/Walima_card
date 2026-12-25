import { motion } from 'framer-motion';
import {
  COMPLIMENTS_CLOSING,
  COMPLIMENTS_HEADING,
  COMPLIMENTS_NAMES,
} from '../../data/weddingData';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { SectionDivider } from '../ui/SectionDivider';

export function FamilyGreetings() {
  return (
    <section
      id="family"
      aria-labelledby="family-heading"
      className="relative px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="ivory-paper rounded-[4px] p-2.5 sm:p-4"
          style={{
            boxShadow:
              '0 26px 64px rgba(2, 44, 36, 0.62), 0 8px 22px rgba(0, 0, 0, 0.32), inset 0 0 0 1px rgba(212, 175, 101, 0.42)',
          }}
        >
          <OrnamentalFrame
            variant="ivory"
            cornerSize={44}
            className="px-5 py-12 text-center text-emerald-deep sm:px-10 sm:py-14"
          >
            <p className="font-display text-[10px] uppercase tracking-[0.34em] text-gold-antique">
              Warm Regards
            </p>
            <h2
              id="family-heading"
              className="mt-2 font-display text-xl font-semibold tracking-[0.18em] text-emerald-deep sm:text-2xl md:text-[1.75rem]"
            >
              {COMPLIMENTS_HEADING}
            </h2>
            <SectionDivider variant="emerald" widthClass="w-40" className="my-6" />

            {/* Every name from card.jpeg preserved verbatim */}
            <ul className="mx-auto grid max-w-3xl grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {COMPLIMENTS_NAMES.map((name, idx) => (
                <li
                  key={`${name}-${idx}`}
                  className="border-b border-gold-antique/20 py-2 font-serif text-lg font-medium tracking-wide text-emerald-deep sm:border-b-0 sm:py-1.5"
                >
                  {name}
                </li>
              ))}
            </ul>

            <div className="mx-auto mt-8 flex items-center justify-center gap-3">
              <span className="h-px w-10 bg-gold-antique/50" />
              <p className="font-serif text-lg italic font-semibold tracking-wide text-gold-antique sm:text-xl">
                {COMPLIMENTS_CLOSING}
              </p>
              <span className="h-px w-10 bg-gold-antique/50" />
            </div>
          </OrnamentalFrame>
        </motion.div>
      </div>
    </section>
  );
}
