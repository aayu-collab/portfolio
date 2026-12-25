/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      colors: {
        void: '#0b1913',
        obsidian: '#12281f',
        surface: '#183428',
        ivory: {
          DEFAULT: '#F3EFE2',
          muted: '#cdc7b5',
          subtle: '#96998a',
        },
        sage: {
          DEFAULT: '#748563',
          light: '#99ab87',
          dark: '#4b583f',
        },
        sand: {
          DEFAULT: '#C4AF81',
          light: '#ddd0b0',
          brass: '#9A7E3B',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(116, 133, 99, 0.28), rgba(196, 175, 129, 0.14) 45%, transparent 75%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
