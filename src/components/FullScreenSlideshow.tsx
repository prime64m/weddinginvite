'use client';

import { useState, useEffect, useRef, useCallback, type ReactNode, Children } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FullScreenSlideshowProps {
    children: ReactNode;
    /** Time in milliseconds between auto-advances */
    interval?: number;
    /** Minimum px distance for a swipe to register */
    swipeThreshold?: number;
}

/** Direction-aware slide variants */
const getVariants = (direction: number) => ({
    enter: { opacity: 0, x: direction > 0 ? 200 : -200 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: direction > 0 ? -200 : 200 },
});

/**
 * Full-screen slideshow with swipe + hold support.
 * Uses native event listeners in capture phase for reliable touch detection.
 */
export function FullScreenSlideshow({
    children,
    interval = 4000,
    swipeThreshold = 30,
}: FullScreenSlideshowProps) {
    const slides = Children.toArray(children);
    const totalSlides = slides.length;

    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [direction, setDirection] = useState(1);

    const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const touchStartX = useRef(0);
    const touchStartY = useRef(0);
    const touchStartTime = useRef(0);

    // Store latest callbacks in refs so native listeners always call current versions
    const activeIndexRef = useRef(activeIndex);
    activeIndexRef.current = activeIndex;

    // --------------- navigation helpers ---------------
    const goNext = useCallback(() => {
        setDirection(1);
        setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const goPrev = useCallback(() => {
        setDirection(-1);
        setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }, [totalSlides]);

    const goTo = useCallback((i: number) => {
        setDirection(i > activeIndexRef.current ? 1 : -1);
        setActiveIndex(i);
    }, []);

    // --------------- auto-advance timer ---------------
    const startTimer = useCallback(() => {
        if (timerRef.current) clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setDirection(1);
            setActiveIndex((prev) => (prev + 1) % totalSlides);
        }, interval);
    }, [interval, totalSlides]);

    const stopTimer = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
    }, []);

    useEffect(() => {
        if (!isPaused) {
            startTimer();
        } else {
            stopTimer();
        }
        return stopTimer;
    }, [isPaused, startTimer, stopTimer]);

    // --------------- native touch listeners (capture phase) ---------------
    // Using refs for callbacks so the native listener always has the latest
    const goNextRef = useRef(goNext);
    goNextRef.current = goNext;
    const goPrevRef = useRef(goPrev);
    goPrevRef.current = goPrev;
    const startTimerRef = useRef(startTimer);
    startTimerRef.current = startTimer;

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const onTouchStart = (e: globalThis.TouchEvent) => {
            const t = e.touches[0];
            touchStartX.current = t.clientX;
            touchStartY.current = t.clientY;
            touchStartTime.current = Date.now();
            setIsPaused(true);
        };

        const onTouchMove = (e: globalThis.TouchEvent) => {
            // Prevent any scroll within the slideshow
            e.preventDefault();
        };

        const onTouchEnd = (e: globalThis.TouchEvent) => {
            const t = e.changedTouches[0];
            const dx = t.clientX - touchStartX.current;
            const dy = t.clientY - touchStartY.current;
            const absDx = Math.abs(dx);
            const absDy = Math.abs(dy);

            if (absDx > swipeThreshold || absDy > swipeThreshold) {
                if (absDx >= absDy) {
                    // Horizontal swipe
                    if (dx < 0) goNextRef.current();  // swipe left → next
                    else goPrevRef.current();          // swipe right → prev
                } else {
                    // Vertical swipe
                    if (dy < 0) goNextRef.current();  // swipe up → next
                    else goPrevRef.current();          // swipe down → prev
                }
                startTimerRef.current();
            }

            setIsPaused(false);
        };

        // Attach in CAPTURE phase so we get the events before any child
        el.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
        el.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
        el.addEventListener('touchend', onTouchEnd, { capture: true, passive: true });

        return () => {
            el.removeEventListener('touchstart', onTouchStart, { capture: true });
            el.removeEventListener('touchmove', onTouchMove, { capture: true });
            el.removeEventListener('touchend', onTouchEnd, { capture: true });
        };
    }, [swipeThreshold]);

    // --------------- mouse handlers (desktop hold) ---------------
    const handleMouseDown = useCallback(() => setIsPaused(true), []);
    const handleMouseUp = useCallback(() => setIsPaused(false), []);

    const variants = getVariants(direction);

    return (
        <div
            ref={containerRef}
            className="slideshow-container"
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
        >
            <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                    key={activeIndex}
                    className="slideshow-section"
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                >
                    {slides[activeIndex]}
                </motion.div>
            </AnimatePresence>

            {/* Dot indicators */}
            <div className="slideshow-dots">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        className={`slideshow-dot ${i === activeIndex ? 'active' : ''}`}
                        onClick={() => {
                            goTo(i);
                            if (!isPaused) startTimer();
                        }}
                        aria-label={`Go to section ${i + 1}`}
                    />
                ))}
            </div>

            {/* Paused indicator */}
            <AnimatePresence>
                {isPaused && (
                    <motion.div
                        className="slideshow-paused-indicator"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.25 }}
                    >
                        ॥ रुकें ॥
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
