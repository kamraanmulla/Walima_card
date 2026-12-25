import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DoorEntranceStage } from './components/doors/DoorEntranceStage';
import { InvitationCard } from './components/invitation/InvitationCard';
import { EventsSection } from './components/events/EventsSection';
import { CountdownSection } from './components/countdown/CountdownSection';
import { FamilyGreetings } from './components/closing/FamilyGreetings';
import { ClosingSection } from './components/closing/ClosingSection';
import { GeometricPattern } from './components/patterns/GeometricPattern';
import { NavControls } from './components/ui/NavControls';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [resetToken, setResetToken] = useState(0);

  const handleEnterComplete = useCallback(() => {
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasEntered(false);
    setResetToken((prev) => prev + 1);
  }, []);

  return (
    <div className="emerald-stage-bg relative min-h-screen w-full overflow-x-clip text-ivory-warm">
      {/* Persistent minimal navigation once inside the invitation */}
      <NavControls visible={hasEntered} onReplay={handleReplay} />

      <AnimatePresence mode="wait">
        {!hasEntered ? (
          <DoorEntranceStage
            key={`door-stage-${resetToken}`}
            resetToken={resetToken}
            onEnterComplete={handleEnterComplete}
          />
        ) : (
          <motion.main
            key="main-invitation-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-screen w-full"
          >
            {/* Subtle continuous Islamic geometric backdrop */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
              <GeometricPattern
                id="main-bg-lattice"
                opacity={0.055}
                strokeColor="#D4AF65"
                size={112}
                className="h-full w-full"
              />
            </div>

            <div className="relative z-10">
              <InvitationCard />
              <EventsSection />
              <CountdownSection />
              <FamilyGreetings />
              <ClosingSection onReplay={handleReplay} />
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
