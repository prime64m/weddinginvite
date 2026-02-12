import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Indian Wedding Red/Maroon Theme
        'wedding-red': '#C41E3A',       // Crimson red (primary)
        'wedding-red-dark': '#8B0000',  // Dark red
        'wedding-red-light': '#E8434A', // Bright red
        'crimson': '#DC143C',           // Classic crimson
        'maroon': '#800020',            // Deep maroon
        'maroon-deep': '#4A0012',       // Very deep maroon
        'gold-accent': '#D4AF37',
        'gold-light': '#FFD700',
        'ivory': '#FFFFF0',
        'ivory-warm': '#FFF8F0',
        'rose-pink': '#FFB6C1',         // Light rose pink
        'rose-pink-light': '#FFE4E8',   // Very light pink
        // Keep royal-gold for backwards compatibility
        'royal-gold': '#D4AF37',
        'royal-gold-light': '#FFD700',
        'royal-gold-dark': '#B8860B',
      },
      fontFamily: {
        calligraphy: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: '1', filter: 'brightness(1)' },
          '50%': { opacity: '0.8', filter: 'brightness(1.2)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'golden-glow': 'radial-gradient(ellipse at center, rgba(212,175,55,0.25) 0%, transparent 70%)',
        'red-glow': 'radial-gradient(ellipse at center, rgba(196,30,58,0.3) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};
export default config;
