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
import { FullScreenSlideshow } from '@/components/FullScreenSlideshow';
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

      {/* Main content - full-screen slideshow (visible after entering) */}
      {hasEntered && (
        <FullScreenSlideshow interval={4000}>
          {/* 1 — Traditional Wedding Card */}
          <section className="flex flex-col items-center justify-center px-4 sm:px-6">
            <TraditionalWeddingCard />
          </section>

          {/* 2 — Countdown */}
          <section className="flex flex-col items-center justify-center px-4 sm:px-6">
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

          {/* 3 — वर और वधू */}
          <BrideGroomSection />

          {/* 4 — मांगलिक कार्यक्रम */}
          <EventsSection />

          {/* 5 — स्थल */}
          <VenueSection />

          {/* 6 — आशीर्वाद */}
          <BlessingsSection />

          {/* 7 — अंत */}
          <FinalSection />
        </FullScreenSlideshow>
      )}

      {/* Floating music control */}
      {hasEntered && <AudioPlayer src={WEDDING_CONFIG.musicUrl} />}
    </main>
  );
}
