'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_CONFIG } from '@/config/wedding';
import { HINDI } from '@/config/translations';

interface LandingSectionProps {
  onEnter: () => void;
  hasEntered: boolean;
}

/**
 * Entry / Landing Scene
 * First: "आमंत्रण पत्र" animated text on load
 * Then: blessing, names, Enter button
 */
export function LandingSection({ onEnter, hasEntered }: LandingSectionProps) {
  const [showAamantran, setShowAamantran] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [showNames, setShowNames] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    const t0 = setTimeout(() => setShowAamantran(true), 400);
    const t1 = setTimeout(() => setShowContent(true), 2200);
    const t2 = setTimeout(() => setShowNames(true), 3400);
    const t3 = setTimeout(() => setShowButton(true), 4600);
    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {!hasEntered && (
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-[#0d0508]/70 backdrop-blur-sm"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-royal-gold/20 via-transparent to-transparent" />

          <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
            {/* आमंत्रण पत्र - First animated text on load */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={showAamantran ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-calligraphy text-2xl text-royal-gold md:text-4xl lg:text-5xl whitespace-nowrap"
            >
              {HINDI.aamantranPatra}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={showAamantran ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-serif text-base text-royal-gold/80 md:text-lg mt-2"
            >
              पाणिग्रहण संस्कार हेतु सादर आमंत्रण
            </motion.p>

            {/* With blessings */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={showContent ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="font-serif text-lg text-ivory md:text-xl"
            >
              {HINDI.withBlessings}
            </motion.p>

            {/* Names */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={showNames ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="font-calligraphy text-4xl text-royal-gold md:text-6xl"
            >
              {WEDDING_CONFIG.groomName} और {WEDDING_CONFIG.brideName}
            </motion.div>

            {/* Enter button */}
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={showButton ? { opacity: 1, y: 0 } : {}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={onEnter}
              className="relative overflow-hidden rounded-full border-2 border-royal-gold px-8 py-4 font-serif text-royal-gold transition-all hover:bg-royal-gold hover:text-black"
            >
              <span className="relative z-10">{HINDI.enterInvitation}</span>
              <motion.span
                className="absolute inset-0 bg-royal-gold"
                initial={{ x: '-100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
                style={{ zIndex: 0 }}
              />
            </motion.button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
