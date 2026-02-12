'use client';

import { motion } from 'framer-motion';

// Wedding-related Sanskrit shlokas for background animation
const WEDDING_SHLOKAS = [
    'ॐ गणेशाय नमः',
    'शुभ विवाह',
    'सुमंगलम्',
    'मङ्गलम् भगवान विष्णुः',
    'सर्वमङ्गल माङ्गल्ये',
    'शिवे सर्वार्थ साधिके',
    'शरणये त्र्यम्बके गौरि',
    'नारायणाय नमः',
    'ॐ नमः शिवाय',
    'स्वस्ति प्रजाभ्यः',
    'कल्याणमस्तु',
    'दीर्घायुष्य',
    'सौभाग्यवती भव',
    'अखण्ड सौभाग्य',
    'सप्तपदी',
    'वरमाला',
];

/**
 * Animated background with faded wedding shlokas
 * Moving text elements that create an elegant atmosphere
 */
export function ShlokaBackground() {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
            {/* Row 1 - Left to Right */}
            <div className="absolute top-[10%] left-0 w-full">
                <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{
                        duration: 60,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS, ...WEDDING_SHLOKAS].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-16 font-serif text-xl text-gold-accent/[0.12]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Row 2 - Right to Left */}
            <div className="absolute top-[25%] left-0 w-full">
                <motion.div
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{
                        duration: 55,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS.slice(5), ...WEDDING_SHLOKAS.slice(5)].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-16 font-serif text-lg text-gold-accent/[0.10]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Row 3 - Left to Right (slower) */}
            <div className="absolute top-[40%] left-0 w-full">
                <motion.div
                    animate={{ x: ['-50%', '50%'] }}
                    transition={{
                        duration: 70,
                        repeat: Infinity,
                        ease: 'linear',
                        repeatType: 'reverse',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS.slice(3), ...WEDDING_SHLOKAS.slice(3)].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-20 font-serif text-2xl text-gold-accent/[0.12]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Row 4 - Right to Left */}
            <div className="absolute top-[55%] left-0 w-full">
                <motion.div
                    animate={{ x: ['50%', '-50%'] }}
                    transition={{
                        duration: 65,
                        repeat: Infinity,
                        ease: 'linear',
                        repeatType: 'reverse',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS.slice(8), ...WEDDING_SHLOKAS.slice(8)].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-14 font-serif text-lg text-gold-accent/[0.08]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Row 5 - Left to Right */}
            <div className="absolute top-[70%] left-0 w-full">
                <motion.div
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{
                        duration: 75,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS.slice(2), ...WEDDING_SHLOKAS.slice(2)].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-18 font-serif text-xl text-gold-accent/[0.10]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* Row 6 - Right to Left */}
            <div className="absolute top-[85%] left-0 w-full">
                <motion.div
                    animate={{ x: ['100%', '-100%'] }}
                    transition={{
                        duration: 50,
                        repeat: Infinity,
                        ease: 'linear',
                    }}
                    className="whitespace-nowrap"
                >
                    {[...WEDDING_SHLOKAS, ...WEDDING_SHLOKAS].map((shloka, i) => (
                        <span
                            key={i}
                            className="inline-block mx-12 font-serif text-base text-gold-accent/[0.12]"
                        >
                            {shloka}
                        </span>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}
