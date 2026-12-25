import { useEffect, useState } from 'react';
import { Menu, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavControlsProps {
  visible: boolean;
  onReplay: () => void;
}

const NAV_ITEMS = [
  { id: 'invitation', href: '#invitation', label: 'Invitation' },
  { id: 'events', href: '#events', label: 'Events' },
  { id: 'countdown', href: '#countdown', label: 'Countdown' },
  { id: 'family', href: '#family', label: 'Compliments' },
];

/**
 * Royal Emerald Green & Champagne Gold sticky navigation header.
 * Uses explicit palette hex values so background color never collapses across states.
 */
export function NavControls({ visible, onReplay }: NavControlsProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('invitation');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!visible) return;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries.length > 0 && visibleEntries[0].target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [visible]);

  if (!visible) return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background: scrolled
          ? 'linear-gradient(180deg, #064E3B 0%, #022C24 100%)'
          : 'linear-gradient(180deg, rgba(6, 78, 59, 0.96) 0%, rgba(7, 92, 70, 0.92) 100%)',
        borderBottom: scrolled
          ? '1px solid rgba(212, 175, 101, 0.65)'
          : '1px solid rgba(212, 175, 101, 0.42)',
        boxShadow: scrolled
          ? '0 10px 28px rgba(2, 44, 36, 0.65), inset 0 1px 0 rgba(212, 175, 101, 0.22)'
          : '0 6px 20px rgba(2, 44, 36, 0.45), inset 0 1px 0 rgba(212, 175, 101, 0.16)',
      }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-md transition-all duration-300"
    >
      {/* Subtle champagne-gold hairline accent along top edge */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full"
        style={{
          background:
            'linear-gradient(90deg, rgba(176,141,69,0.2) 0%, #D4AF65 35%, #E8CE92 50%, #D4AF65 65%, rgba(176,141,69,0.2) 100%)',
        }}
      />

      <nav
        aria-label="Invitation navigation"
        className="mx-auto flex h-[60px] max-w-6xl items-center justify-between px-4 sm:h-[64px] sm:px-6 lg:px-8"
      >
        {/* Left: Emblem + Brand Title */}
        <a
          href="#invitation"
          onClick={() => setActiveSection('invitation')}
          className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#064E3B]"
        >
          <svg
            aria-hidden="true"
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            className="shrink-0 transition-transform duration-300 group-hover:scale-105"
          >
            <rect
              x="7"
              y="7"
              width="18"
              height="18"
              fill="#022C24"
              stroke="#D4AF65"
              strokeWidth="1.4"
            />
            <rect
              x="7"
              y="7"
              width="18"
              height="18"
              transform="rotate(45 16 16)"
              fill="#064E3B"
              fillOpacity="0.85"
              stroke="#D4AF65"
              strokeWidth="1.4"
            />
            <circle cx="16" cy="16" r="3.2" fill="#D4AF65" />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xs font-semibold tracking-[0.26em] text-[#D4AF65] sm:text-[13px]">
              KHAN FAMILY
            </span>
            <span className="mt-1 hidden font-serif text-[10px] italic tracking-[0.14em] text-[#FFFDF5]/75 sm:block">
              Wedding Invitation
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Links */}
        <div className="hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => setActiveSection(item.id)}
                className={`relative px-3.5 py-2 font-display text-[11px] uppercase tracking-[0.22em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#064E3B] lg:px-4 ${
                  isActive
                    ? 'font-semibold text-[#D4AF65]'
                    : 'text-[#FFFDF5] hover:text-[#D4AF65]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-0.5 h-[1.5px] lg:inset-x-4"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent 0%, #D4AF65 50%, transparent 100%)',
                    }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Right: Desktop Replay Action */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-[#D4AF65]/70 bg-[#022C24]/75 px-3.5 py-2 font-display text-[10px] font-medium uppercase tracking-[0.2em] text-[#D4AF65] shadow-[inset_0_1px_0_rgba(212,175,101,0.2)] transition-all duration-200 hover:border-[#D4AF65] hover:bg-[#075C46] hover:text-[#FFFDF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65] focus-visible:ring-offset-2 focus-visible:ring-offset-[#064E3B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#D4AF65]" aria-hidden="true" />
            Replay Entrance
          </button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay entrance animation"
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#D4AF65]/65 bg-[#022C24]/80 px-2.5 py-1.5 font-display text-[10px] uppercase tracking-[0.16em] text-[#D4AF65] transition-colors hover:bg-[#075C46] hover:text-[#FFFDF5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65]"
          >
            <RotateCcw className="h-3 w-3 text-[#D4AF65]" aria-hidden="true" />
            Replay
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#D4AF65]/60 bg-[#022C24]/80 text-[#D4AF65] transition-colors hover:bg-[#075C46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF65]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer — Solid Deep Emerald background */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: 'linear-gradient(180deg, #064E3B 0%, #022C24 100%)',
              borderTop: '1px solid rgba(212, 175, 101, 0.35)',
              borderBottom: '1px solid rgba(212, 175, 101, 0.5)',
            }}
            className="overflow-hidden shadow-[0_12px_28px_rgba(2,44,36,0.75)] md:hidden"
          >
            <div className="flex flex-col divide-y divide-[#D4AF65]/15 px-5 py-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileOpen(false);
                    }}
                    className={`flex items-center justify-between py-3.5 font-display text-xs uppercase tracking-[0.22em] transition-colors ${
                      isActive
                        ? 'font-semibold text-[#D4AF65]'
                        : 'text-[#FFFDF5] hover:text-[#D4AF65]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rotate-45 bg-[#D4AF65]"
                      />
                    )}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
