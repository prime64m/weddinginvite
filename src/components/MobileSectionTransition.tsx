'use client';

import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

type TransitionVariant = 'slideLeft' | 'slideRight' | 'slideUp' | 'scaleUp';

const variantConfigs: Record<TransitionVariant, { hidden: object; visible: object }> = {
    slideLeft: {
        hidden: { opacity: 0, x: -80 },
        visible: { opacity: 1, x: 0 },
    },
    slideRight: {
        hidden: { opacity: 0, x: 80 },
        visible: { opacity: 1, x: 0 },
    },
    slideUp: {
        hidden: { opacity: 0, y: 80 },
        visible: { opacity: 1, y: 0 },
    },
    scaleUp: {
        hidden: { opacity: 0, scale: 0.8 },
        visible: { opacity: 1, scale: 1 },
    },
};

interface Props {
    children: ReactNode;
    variant: TransitionVariant;
}

/**
 * Wraps a section with a scroll-triggered pop-up transition.
 * Uses whileInView so each section pops in once when scrolled into view.
 */
export function MobileSectionTransition({ children, variant }: Props) {
    const config = variantConfigs[variant];

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={{
                hidden: config.hidden,
                visible: config.visible,
            }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
            {children}
        </motion.div>
    );
}
