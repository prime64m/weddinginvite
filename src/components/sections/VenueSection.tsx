'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { WEDDING_CONFIG } from '@/config/wedding';
import { HINDI } from '@/config/translations';

/**
 * Venue Section - Traditional card style with bells and decorative borders
 */
export function VenueSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section
      ref={ref}
      className="relative px-3 sm:px-6 py-4 sm:py-12 flex flex-col items-center justify-center"
    >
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
              ❧ {HINDI.venue} ❧
            </h2>
          </motion.div>

          {/* Horizontal Decorative Line */}
          <div className="flex items-center justify-center gap-4 px-6 py-1">
            <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-gold-accent/50 to-gold-accent" />
            <span className="text-gold-light text-xl">✦</span>
            <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-gold-accent/50 to-gold-accent" />
          </div>

          {/* Venue Content */}
          <div className="px-3 sm:px-8 py-3 sm:py-6 text-center">
            {/* Location Pin Animation */}
            <motion.div
              initial={{ opacity: 0, y: -50, scale: 0.5 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, type: 'spring', stiffness: 100, delay: 0.8 }}
              className="flex justify-center mb-2"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="text-gold-light"
              >
                <svg className="h-10 w-10 sm:h-20 sm:w-20" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                </svg>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <h3 className="font-calligraphy text-xl sm:text-3xl text-gold-light mb-1">
                {WEDDING_CONFIG.venue.name}
              </h3>
            </motion.div>

            {/* Division Line */}
            <div className="flex items-center justify-center gap-2 py-2">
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

            {/* Google Maps Button */}
            <motion.a
              href={WEDDING_CONFIG.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.2 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212,175,55,0.4)' }}
              className="inline-block mt-4 bg-gold-accent text-maroon-deep px-6 py-2 rounded-full font-serif text-sm sm:text-base font-semibold hover:bg-gold-light transition-colors"
            >
              {HINDI.openInMaps} →
            </motion.a>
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
