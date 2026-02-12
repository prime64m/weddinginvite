'use client';

import { useState, useCallback } from 'react';
import { AamantranPatra } from '@/components/landing/AamantranPatra';
import { AudioPlayer } from '@/components/audio/AudioPlayer';
import { BrideGroomSection } from '@/components/sections/BrideGroomSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { VenueSection } from '@/components/sections/VenueSection';
import { BlessingsSection } from '@/components/sections/BlessingsSection';
import { FinalSection } from '@/components/sections/FinalSection';
import { CountdownTimer } from '@/components/CountdownTimer';
import { ShlokaBackground } from '@/components/ShlokaBackground';
import { TraditionalWeddingCard } from '@/components/TraditionalWeddingCard';
import { WEDDING_CONFIG } from '@/config/wedding';
import { motion } from 'framer-motion';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnter = useCallback(() => setHasEntered(true), []);

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#7A0020] via-[#5A0018] to-[#7A0020]">
      {/* Aamantran Patra - Opening sequence with mantras and auto-play audio */}
      {!hasEntered && <AamantranPatra onComplete={handleEnter} />}

      {/* Animated shloka background */}
      {hasEntered && <ShlokaBackground />}


      {/* Main content - scrollable sections (visible after entering) */}
      {hasEntered && (
        <div className="relative z-10">
          {/* Traditional Wedding Card Header */}
          <section className="flex flex-col items-center justify-center px-4 sm:px-6 pt-8 sm:pt-12 pb-4">
            <TraditionalWeddingCard />
          </section>

          {/* Countdown Section */}
          <section className="flex flex-col min-h-[35vh] sm:min-h-[40vh] items-center justify-center px-4 sm:px-6 py-12 sm:py-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl w-full mx-auto"
            >
              <div className="rounded-2xl sm:rounded-3xl border-2 border-gold-accent/60 bg-maroon/80 backdrop-blur-lg p-5 sm:p-8 md:p-12 shadow-[0_0_40px_rgba(212,175,55,0.15)] text-center">
                <p className="mb-4 sm:mb-6 font-serif text-sm sm:text-lg text-gold-light uppercase tracking-widest">
                  शुभ विवाह की प्रतीक्षा
                </p>
                <CountdownTimer />
              </div>
            </motion.div>
          </section>

          <BrideGroomSection />
          <EventsSection />
          <VenueSection />
          <BlessingsSection />
          <FinalSection />
        </div>
      )}

      {/* Floating music control */}
      {hasEntered && <AudioPlayer src={WEDDING_CONFIG.musicUrl} />}
    </main>
  );
}
