import { useEffect, useState } from 'react';
import { RotateCcw, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavControlsProps {
  visible: boolean;
  onReplay: () => void;
}

const NAV_ITEMS = [
  { href: '#invitation', label: 'Invitation' },
  { href: '#events', label: 'Events' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#family', label: 'Compliments' },
];

export function NavControls({ visible, onReplay }: NavControlsProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-gold-champagne/25 bg-emerald-dark/92 shadow-[0_6px_28px_rgba(2,44,36,0.55)] backdrop-blur-md'
          : 'bg-gradient-to-b from-emerald-dark/80 to-transparent'
      }`}
    >
      <nav
        aria-label="Invitation navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <a
          href="#invitation"
          className="font-display text-xs tracking-[0.26em] text-gold-champagne transition-opacity hover:opacity-85 sm:text-[13px]"
        >
          KHAN FAMILY
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-display text-[11px] uppercase tracking-[0.22em] text-ivory-warm/85 transition-colors hover:text-gold-champagne"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-1.5 rounded-sm border border-gold-champagne/50 px-3 py-1.5 font-display text-[10px] uppercase tracking-[0.2em] text-gold-champagne transition-colors hover:bg-gold-champagne/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne"
          >
            <RotateCcw className="h-3 w-3" />
            Replay Entrance
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay entrance animation"
            className="inline-flex items-center gap-1 rounded-sm border border-gold-champagne/45 px-2.5 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-gold-champagne transition-colors hover:bg-gold-champagne/15"
          >
            <RotateCcw className="h-3 w-3" />
            Replay
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-gold-champagne/35 text-gold-champagne"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-gold-champagne/20 bg-emerald-dark/96 backdrop-blur-md md:hidden"
          >
            <div className="flex flex-col divide-y divide-gold-champagne/10 px-5 py-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 font-display text-xs uppercase tracking-[0.22em] text-ivory-warm/90 transition-colors hover:text-gold-champagne"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
