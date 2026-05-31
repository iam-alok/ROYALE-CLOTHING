import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        base: '#06060a',
        surface: '#0d0d14',
        'surface-2': '#15151f',
        'surface-3': '#1d1d2b',
        accent: '#b388ff',
        'accent-2': '#7c4dff',
        gold: '#e8c87e',
        glow: '#a06bff',
        muted: '#8a8aa0',
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      backgroundImage: {
        'lux-radial':
          'radial-gradient(circle at 20% 20%, rgba(124,77,255,0.18), transparent 40%), radial-gradient(circle at 80% 0%, rgba(232,200,126,0.10), transparent 35%), radial-gradient(circle at 50% 100%, rgba(160,107,255,0.12), transparent 45%)',
        'gold-gradient': 'linear-gradient(135deg, #e8c87e 0%, #f5e3b3 50%, #c9a050 100%)',
        'accent-gradient': 'linear-gradient(135deg, #b388ff 0%, #7c4dff 100%)',
      },
      boxShadow: {
        neon: '0 0 24px rgba(160,107,255,0.45)',
        'neon-strong': '0 0 40px rgba(160,107,255,0.65)',
        gold: '0 0 28px rgba(232,200,126,0.45)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 60px -20px rgba(0,0,0,0.7)',
      },
      borderRadius: {
        xl2: '1.5rem',
        xl3: '2rem',
      },
      screens: {
        sm: '640px',
        md: '768px',
        lg: '1024px',
        xl: '1280px',
        '2xl': '1536px',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.6' },
          '50%': { opacity: '1' },
        },
        'gradient-x': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
      },
    },
  },
  plugins: [],
};

export default config;
