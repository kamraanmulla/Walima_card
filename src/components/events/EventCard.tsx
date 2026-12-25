import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import type { WeddingEvent } from '../../data/weddingData';
import waleemaQrImg from '../../assets/waleema-qr.jpeg';
import { OrnamentalFrame } from '../patterns/OrnamentalFrame';
import { SectionDivider } from '../ui/SectionDivider';

interface EventCardProps {
  event: WeddingEvent;
  featured?: boolean;
}

export function EventCard({ event, featured = false }: EventCardProps) {
  return (
    <motion.article
      id={event.id}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={featured ? 'w-full' : 'flex w-full'}
    >
      <div
        className="ivory-paper flex w-full flex-col rounded-[4px] p-2 sm:p-3"
        style={{
          boxShadow:
            '0 22px 52px rgba(2, 44, 36, 0.56), 0 6px 18px rgba(0, 0, 0, 0.28), inset 0 0 0 1px rgba(212, 175, 101, 0.42)',
        }}
      >
        <OrnamentalFrame
          variant="ivory"
          cornerSize={36}
          className="flex flex-1 flex-col items-center px-5 py-8 text-center text-emerald-deep sm:px-8 sm:py-10"
        >
          <p className="font-display text-[10px] uppercase tracking-[0.3em] text-gold-antique">
            {event.categoryLabel}
          </p>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-[0.22em] text-emerald-deep sm:text-2xl">
            {event.title}
          </h3>

          <SectionDivider variant="emerald" widthClass="w-32" className="my-4" />

          {/* Couple names for Nikah cards */}
          {event.couple ? (
            <div className="mb-6">
              <p className="font-script text-[2.2rem] leading-tight text-emerald-deep sm:text-[2.6rem]">
                {event.couple.groom}
              </p>
              <p className="font-serif text-sm italic text-emerald-deep/75">
                {event.couple.groomParentage}
              </p>
              <p className="my-1.5 font-serif text-sm italic tracking-widest text-gold-antique">
                weds
              </p>
              <p className="font-script text-[2.2rem] leading-tight text-emerald-deep sm:text-[2.6rem]">
                {event.couple.bride}
              </p>
              <p className="font-serif text-sm italic text-emerald-deep/75">
                {event.couple.brideParentage}
              </p>
            </div>
          ) : (
            <p className="mb-6 font-serif text-lg italic text-emerald-deep/85 sm:text-xl">
              {event.subtitle}
            </p>
          )}

          {/* Structured schedule details — no calendar or map buttons */}
          <div
            className={`w-full space-y-3.5 border-y border-gold-antique/30 py-5 ${
              featured ? 'max-w-xl' : 'max-w-sm'
            }`}
          >
            <div className="flex flex-col items-center gap-0.5">
              <p className="font-serif text-lg font-semibold text-emerald-deep sm:text-xl">
                {event.dayAndDate}
              </p>
              <p className="font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                ({event.hijriDate})
              </p>
            </div>

            <div className="flex flex-col items-center gap-1 pt-1">
              <Clock className="h-4 w-4 text-gold-antique" aria-hidden="true" />
              <p className="font-serif text-base font-medium text-emerald-deep sm:text-lg">
                {event.timeDisplay}
              </p>
            </div>

            <div className="flex flex-col items-center gap-1 pt-1">
              {/* Show subtle pin marker only for Waleema alongside its location QR; Nikah venues stay pure text */}
              {event.hasLocationQr && (
                <MapPin className="h-4 w-4 text-gold-antique" aria-hidden="true" />
              )}
              <address className="font-serif text-base not-italic leading-snug text-emerald-deep/90 sm:text-lg">
                {event.venueLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
          </div>

          {/* Supplied Waleema Location QR Code — rendered strictly unmodified for full scannability */}
          {event.hasLocationQr && (
            <div className="mt-8 flex flex-col items-center">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-antique">
                Waleema Location QR Code
              </p>
              <p className="mt-1 font-serif text-sm italic text-emerald-deep/80 sm:text-base">
                Scan to view the venue location
              </p>

              {/* Champagne-gold frame wrapping crisp white quiet zone — zero distortion or filters */}
              <div
                className="mt-4 rounded-[4px] border-2 border-gold-champagne bg-ivory-warm p-2 shadow-[0_12px_30px_rgba(2,44,36,0.22)]"
                style={{
                  boxShadow:
                    '0 12px 28px rgba(2, 44, 36, 0.2), inset 0 0 0 1px rgba(176, 141, 69, 0.45)',
                }}
              >
                <div className="rounded-[2px] border border-gold-antique/35 bg-white p-2.5 sm:p-3">
                  <img
                    src={waleemaQrImg}
                    alt="Waleema Location QR Code for Bharti Banquet Hall, Karanja Road, Uran - 400 702"
                    className="block aspect-square h-44 w-44 object-contain sm:h-52 sm:w-52"
                  />
                </div>
              </div>
            </div>
          )}
        </OrnamentalFrame>
      </div>
    </motion.article>
  );
}
