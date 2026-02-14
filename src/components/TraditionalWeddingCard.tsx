'use client';

import { motion } from 'framer-motion';
import { WEDDING_CONFIG } from '@/config/wedding';

/**
 * Traditional Indian Wedding Card Header
 * Animated ornate design with bells, decorative borders, and wedding details
 */
export function TraditionalWeddingCard() {
    return (
        <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative w-full max-w-4xl mx-auto px-2 sm:px-4"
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
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="text-center"
                    >
                        <p className="text-gold-light font-serif text-sm sm:text-xl font-semibold">॥ श्री गणेशाय नमः ॥</p>
                    </motion.div>
                </div>

                {/* Sanskrit Shlokas */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-center px-4 py-1 text-gold-accent/70 font-serif text-[10px] sm:text-sm"
                >
                    <p>मंगलम् भगवान विष्णुः। मंगलम् गरुडध्वजः।</p>
                    <p>मंगलम् पुण्डरीकाक्षः। मंगलम् तनोहरि॥</p>
                </motion.div>

                {/* Main Title */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-center py-1"
                >
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-calligraphy text-gold-light drop-shadow-[0_2px_4px_rgba(212,175,55,0.4)]">
                        ❧ मांगलिक कार्यक्रम ❧
                    </h1>
                </motion.div>

                {/* Horizontal Decorative Line */}
                <div className="flex items-center justify-center gap-4 px-6 py-2">
                    <div className="flex-1 h-0.5 bg-gradient-to-r from-transparent via-gold-accent/50 to-gold-accent" />
                    <span className="text-gold-light text-xl">✦</span>
                    <div className="flex-1 h-0.5 bg-gradient-to-l from-transparent via-gold-accent/50 to-gold-accent" />
                </div>

                {/* Shubh Vivahotsav Text */}
                <div className="px-3 sm:px-8 py-2 sm:py-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="text-center"
                    >
                        <p className="text-base sm:text-xl md:text-2xl font-calligraphy text-gold-light mb-1">
                            ॥ शुभ विवाहोत्सव ॥
                        </p>
                        <p className="text-xs sm:text-base md:text-lg font-serif text-ivory-warm leading-snug">
                            इस मांगलिक बंधन के शुभ अवसर पर आप सपरिवार सादर आमंत्रित हैं।
                        </p>
                        <p className="text-xs sm:text-base md:text-lg font-serif text-ivory-warm leading-snug">
                            कृपया वर-वधू को आशीर्वाद देकर हमें अनुग्रहीत करें।
                        </p>
                    </motion.div>
                </div>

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
    );
}
