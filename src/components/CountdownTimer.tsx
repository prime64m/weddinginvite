'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '@/config/wedding';
import { HINDI } from '@/config/translations';

/**
 * Countdown to wedding date
 * Days, Hours, Minutes, Seconds
 */
export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const target = new Date(WEDDING_CONFIG.weddingDate).getTime();

    const update = () => {
      const now = Date.now();
      const diff = Math.max(0, target - now);

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  const units = [
    { value: timeLeft.days, label: HINDI.days },
    { value: timeLeft.hours, label: HINDI.hours },
    { value: timeLeft.minutes, label: HINDI.mins },
    { value: timeLeft.seconds, label: HINDI.secs },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-wrap gap-3 md:gap-4 justify-center"
    >
      {units.map(({ value, label }) => (
        <div
          key={label}
          className="flex flex-col items-center rounded-lg sm:rounded-xl border border-gold-accent/50 bg-maroon-deep/50 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 backdrop-blur-sm shadow-[0_0_15px_rgba(212,175,55,0.1)]"
        >
          <span className="font-calligraphy text-xl sm:text-2xl md:text-4xl text-gold-light">{String(value).padStart(2, '0')}</span>
          <span className="text-[10px] sm:text-xs md:text-sm text-ivory-warm/70 mt-1">{label}</span>
        </div>
      ))}
    </motion.div>
  );
}
