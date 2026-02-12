'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HINDI } from '@/config/translations';
import { WEDDING_CONFIG } from '@/config/wedding';

interface AamantranPatraProps {
    onComplete: () => void;
}

/**
 * Aamantran Patra - Simple animated opening sequence
 * Shows "आमंत्रण पत्र" and "देखें" button only
 */
export function AamantranPatra({ onComplete }: AamantranPatraProps) {
    const [showTitle, setShowTitle] = useState(false);
    const [showEnterButton, setShowEnterButton] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const hasPlayedAudio = useRef(false);

    // Initialize and auto-play audio
    const playAudio = useCallback(() => {
        if (hasPlayedAudio.current) return;
        hasPlayedAudio.current = true;

        const audio = new Audio(WEDDING_CONFIG.musicUrl);
        audio.volume = 0.6;
        audio.loop = true;
        audioRef.current = audio;

        audio.play().catch(() => { });
    }, []);

    // Phase progression - simplified
    useEffect(() => {
        const timers: NodeJS.Timeout[] = [];

        // Show title (at 0.5s)
        timers.push(setTimeout(() => {
            setShowTitle(true);
            playAudio();
        }, 500));

        // Show enter button (at 2s)
        timers.push(setTimeout(() => setShowEnterButton(true), 2000));

        return () => timers.forEach(clearTimeout);
    }, [playAudio]);

    const handleEnter = useCallback(() => {
        // Stop this audio so AudioPlayer can take over
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
        onComplete();
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#7A0020] via-[#5A0018] to-[#7A0020] overflow-y-auto py-8 px-4"
        >
            {/* Decorative background glow */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-gold-accent/15 via-transparent to-transparent" />

            {/* Main content container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 mx-2 sm:mx-4 max-w-2xl w-full"
            >
                {/* Main invitation card */}
                <div className="rounded-2xl sm:rounded-3xl border-2 border-gold-accent/60 bg-maroon/80 backdrop-blur-lg p-8 sm:p-12 md:p-16 shadow-[0_0_60px_rgba(212,175,55,0.15)]">
                    {/* Decorative top border */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />

                    <div className="flex flex-col items-center gap-8 sm:gap-12 text-center">
                        {/* आमंत्रण पत्र Title */}
                        <AnimatePresence>
                            {showTitle && (
                                <>
                                    <motion.h1
                                        initial={{ opacity: 0, scale: 0.7, y: 30 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                                        className="font-calligraphy text-2xl sm:text-4xl md:text-5xl text-gold-light drop-shadow-[0_0_20px_rgba(212,175,55,0.4)] whitespace-nowrap"
                                    >
                                        {HINDI.aamantranPatra}
                                    </motion.h1>
                                    <motion.p
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 1, delay: 0.5 }}
                                        className="font-serif text-base sm:text-lg md:text-xl text-gold-accent/80 mt-2"
                                    >
                                        पाणिग्रहण संस्कार हेतु सादर आमंत्रण
                                    </motion.p>
                                </>
                            )}
                        </AnimatePresence>

                        {/* देखें Button */}
                        <AnimatePresence>
                            {showEnterButton && (
                                <motion.button
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleEnter}
                                    className="relative mt-4 overflow-hidden rounded-full border-2 border-gold-accent bg-gold-accent px-8 sm:px-12 py-3 sm:py-4 font-serif text-lg sm:text-xl text-maroon-deep transition-all hover:bg-gold-light shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                                >
                                    <span className="relative z-10">{HINDI.enterInvitation}</span>
                                    <motion.span
                                        className="absolute inset-0 bg-gold-light"
                                        initial={{ x: '-100%' }}
                                        whileHover={{ x: 0 }}
                                        transition={{ duration: 0.3 }}
                                        style={{ zIndex: 0 }}
                                    />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Decorative bottom border */}
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-gold-accent to-transparent" />
                </div>
            </motion.div>

            {/* Audio playing indicator */}
            {showTitle && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 flex items-center gap-2 text-gold-accent/70 text-xs sm:text-sm"
                >
                    <motion.span
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ repeat: Infinity, duration: 1 }}
                    >
                        ♪
                    </motion.span>
                    <span className="font-serif">संगीत चल रहा है</span>
                </motion.div>
            )}
        </motion.div>
    );
}
