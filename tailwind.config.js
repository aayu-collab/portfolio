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
        void: '#1a1410',
        obsidian: '#282019',
        surface: '#3a2d23',
        umber: '#614E3E',
        mocha: {
          DEFAULT: '#9A8168',
          light: '#b99f84',
          soft: '#cbb6a0',
        },
        amber: {
          warm: '#DEB67C',
          light: '#edd9b7',
          deep: '#b98d4e',
        },
        cream: {
          DEFAULT: '#F5EBD4',
          muted: '#dfd3bc',
          subtle: '#b1a08d',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow':
          'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(154, 129, 104, 0.28), rgba(222, 182, 124, 0.16) 45%, transparent 75%)',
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
