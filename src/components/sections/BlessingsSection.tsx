'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { WEDDING_CONFIG } from '@/config/wedding';
import { HINDI } from '@/config/translations';

/**
 * Blessings Section - Traditional card style with bells and decorative borders
 */
export function BlessingsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [displayText, setDisplayText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = WEDDING_CONFIG.blessingQuote;

  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setDisplayText(fullText.slice(0, i));
        i++;
        if (i > fullText.length) setIsTypingComplete(true);
      } else {
        clearInterval(interval);
      }
    }, 35);
    return () => clearInterval(interval);
  }, [isInView, fullText]);

  return (
    <section
      ref={ref}
      className="relative px-3 sm:px-6 py-4 sm:py-12 flex flex-col items-center justify-center overflow-hidden"
    >
      {/* CSS petal rain - decorative only */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: -20 }}
            animate={
              isInView
                ? {
                  opacity: 0.6,
                  y: '100vh',
                  x: Math.sin(i * 0.5) * 50,
                }
                : {}
            }
            transition={{
              duration: 8 + i * 0.5,
              delay: i * 0.3,
              repeat: Infinity,
            }}
            className="absolute text-2xl text-gold-accent/30"
            style={{ left: `${(i * 7) % 100}%` }}
          >
            ✿
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="relative w-full max-w-4xl mx-auto"
      >
        {/* Main Card Container */}
        <div className="relative bg-gradient-to-b from-maroon/95 via-[#6B0020]/95 to-maroon/95 backdrop-blur-sm rounded-lg border-4 border-gold-accent/60 shadow-[0_0_40px_rgba(212,175,55,0.15)] overflow-hidden">

          {/* Top Decorative Border */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-gold-accent/20 to-transparent" />

          {/* Animated Corner Decorations */}
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-1 left-1 text-xl sm:text-4xl"
          >
            🔔
          </motion.div>
          <motion.div
            animate={{ rotate: [0, -5, 5, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute top-1 right-1 text-xl sm:text-4xl"
          >
            🔔
          </motion.div>

          {/* Top Center - Ganesh */}
          <div className="flex justify-center pt-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-center"
            >
              <p className="text-gold-light font-serif text-sm sm:text-xl font-semibold">॥ श्री गणेशाय नमः ॥</p>
            </motion.div>
          </div>

          {/* Sanskrit Shlokas */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-center px-4 py-1 text-gold-accent/70 font-serif text-[10px] sm:text-sm"
          >
            <p>मंगलम् भगवान विष्णुः। मंगलम् गरुडध्वजः।</p>
            <p>मंगलम् पुण्डरीकाक्षः। मंगलम् तनोहरि॥</p>
          </motion.div>

          {/* Main Title */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={isInView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center py-1"
          >
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-calligraphy text-gold-light drop-shadow-[0_2px_4px_rgba(212,175,55,0.4)]">
              ❧ {HINDI.blessings} ❧
            </h2>
          </motion.div>

          {/* Horizontal Decorative Line */}
          <div className="flex items-center justify-center gap-4 px-6 py-1">
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-gold-accent/50 to-gold-accent" />
            <span className="text-gold-light text-xl">✦</span>
            <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-gold-accent/50 to-gold-accent" />
          </div>

          {/* Blessings Content */}
          <div className="px-3 sm:px-8 py-4 sm:py-8 text-center">
            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1 }}
              className="max-w-2xl mx-auto font-serif text-sm sm:text-lg md:text-xl text-ivory-warm leading-relaxed"
            >
              {displayText}
              {!isTypingComplete && <span className="animate-pulse">|</span>}
            </motion.blockquote>

            {/* Division Line */}
            <div className="flex items-center justify-center gap-2 py-3">
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-gold-accent"
              >
                ✿
              </motion.span>
              <div className="w-32 h-px bg-gold-accent/40" />
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                className="text-gold-accent"
              >
                ✿
              </motion.span>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 2 }}
              className="font-calligraphy text-base sm:text-2xl text-gold-light"
            >
              आपकी स्नेहिल उपस्थिति इस पावन अवसर को और अधिक पावन एवं स्मरणीय बनाएगी।
            </motion.p>
          </div>

          {/* Bottom Decorative Pattern */}
          <div className="h-6 bg-gold-accent/10 border-t-2 border-dashed border-gold-accent/30 flex items-center justify-center gap-3">
            {[...Array(7)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                className="text-gold-accent/60 text-sm"
              >
                ❖
              </motion.span>
            ))}
          </div>

          {/* Side Decorative Pillars */}
          <div className="absolute left-0 top-0 bottom-0 w-2 sm:w-3 bg-gradient-to-r from-gold-accent/30 to-transparent" />
          <div className="absolute right-0 top-0 bottom-0 w-2 sm:w-3 bg-gradient-to-l from-gold-accent/30 to-transparent" />
        </div>

        {/* Floating decorative elements */}
        <motion.div
          animate={{ y: [-5, 5, -5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-2 sm:-left-6 top-1/4 text-2xl sm:text-4xl opacity-60"
        >
          🌸
        </motion.div>
        <motion.div
          animate={{ y: [5, -5, 5] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-2 sm:-right-6 top-1/4 text-2xl sm:text-4xl opacity-60"
        >
          🌸
        </motion.div>
      </motion.div>
    </section>
  );
}
