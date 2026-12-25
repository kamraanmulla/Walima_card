import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Image as ImageIcon, RotateCcw, X } from 'lucide-react';
import { COUPLES, HOST_INFO, INVOCATION } from '../../data/weddingData';
import originalCardImg from '../../assets/original-card.jpeg';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { MinaretEmblem, SectionDivider } from '../ui/SectionDivider';
import { ActionButton } from '../ui/ActionButton';

interface ClosingSectionProps {
  onReplay: () => void;
}

export function ClosingSection({ onReplay }: ClosingSectionProps) {
  const [showOriginalCard, setShowOriginalCard] = useState(false);

  return (
    <footer
      aria-label="Closing message"
      className="relative px-4 pb-20 pt-10 sm:px-6 sm:pb-24 sm:pt-14"
    >
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          <OrnamentalFrame
            variant="dark"
            cornerSize={46}
            className="emerald-paper rounded-[4px] px-6 py-12 text-center shadow-[0_28px_70px_rgba(2,44,36,0.75)] sm:px-12 sm:py-16"
          >
            {/* Static respectful emblem & center phrase */}
            <MinaretEmblem color="#D4AF65" accent="#B08D45" />
            <p className="mt-2 font-serif text-2xl font-medium tracking-[0.1em] text-gold-champagne">
              {INVOCATION.centerPhrase}
            </p>

            <SectionDivider variant="gold" widthClass="w-40" className="my-6" />

            <p className="mx-auto max-w-lg font-serif text-lg italic leading-relaxed text-ivory-warm/90 sm:text-xl">
              {HOST_INFO.names} {HOST_INFO.message}.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-5">
              <p className="font-script text-3xl text-gold-champagne sm:text-[2.2rem]">
                {COUPLES.first.groom} &amp; {COUPLES.first.bride}
              </p>
              <span
                aria-hidden="true"
                className="hidden h-5 w-px bg-gold-champagne/40 sm:block"
              />
              <p className="font-script text-3xl text-gold-champagne sm:text-[2.2rem]">
                {COUPLES.second.groom} &amp; {COUPLES.second.bride}
              </p>
            </div>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <ActionButton variant="gold" onClick={onReplay} className="w-full sm:w-auto">
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Replay Entrance
              </ActionButton>
              <ActionButton
                variant="outline-gold"
                onClick={() => setShowOriginalCard(true)}
                className="w-full sm:w-auto"
              >
                <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                View Original Card
              </ActionButton>
            </div>

            <p className="mt-8 font-display text-[10px] uppercase tracking-[0.3em] text-gold-champagne/65">
              January 2027 · Shaban 1448 Hijri · Mumbai &amp; Uran
            </p>
          </OrnamentalFrame>
        </motion.div>
      </div>

      {/* Original printed invitation modal for reference */}
      <AnimatePresence>
        {showOriginalCard && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Original printed wedding invitation card"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-emerald-dark/92 p-4 backdrop-blur-sm"
            onClick={() => setShowOriginalCard(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-[4px] border border-gold-champagne/60 bg-ivory-warm p-2 shadow-2xl sm:p-3"
            >
              <button
                type="button"
                onClick={() => setShowOriginalCard(false)}
                aria-label="Close original card preview"
                className="sticky top-2 z-10 ml-auto mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-gold-champagne/60 bg-emerald-dark text-gold-champagne shadow-lg transition-colors hover:bg-emerald-deep"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={originalCardImg}
                alt="Original wedding invitation card from Mrs. & Mr. Mushtaque Ahmed Khan"
                loading="lazy"
                className="mx-auto block h-auto w-full rounded-[2px]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
