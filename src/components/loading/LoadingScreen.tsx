'use client';

import { useState, useEffect } from 'react';
import { HINDI } from '@/config/translations';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

/**
 * Loading screen with animated progress ring
 * Simulates asset loading - completes when ready or after max time
 */
export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          onComplete();
          return 100;
        }
        return p + Math.random() * 8 + 4;
      });
    }, 150);
    const timeout = setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      onComplete();
    }, 3000);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: progress >= 100 ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0d0508]"
    >
      <div className="relative">
        <svg className="h-32 w-32 -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="rgba(212,175,55,0.2)"
            strokeWidth="4"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.3 }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-serif text-royal-gold">
          {Math.round(progress)}%
        </span>
      </div>
      <p className="mt-4 font-serif text-sm text-ivory/80">लोड हो रहा है...</p>
    </motion.div>
  );
}
