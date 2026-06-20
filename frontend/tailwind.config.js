/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        plaster: {
          DEFAULT: '#F7F4EE',
          dark: '#EFEAE0',
        },
        charcoal: {
          DEFAULT: '#1C1B19',
          soft: '#2A2826',
        },
        clay: {
          50:  '#FAF1EA',
          100: '#F2DECD',
          200: '#E3BC9C',
          300: '#D29B6E',
          400: '#A8754A',
          500: '#8B5E3C',
          600: '#714A2F',
          700: '#583A25',
        },
        sage: {
          50:  '#EEF2EC',
          100: '#D3DDD0',
          200: '#A7BBA1',
          300: '#7B9874',
          400: '#56795A',
          500: '#3D4F3E',
          600: '#303F31',
          700: '#252F26',
        },
        taupe: {
          DEFAULT: '#C9C2B4',
          light: '#E8E2D5',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.2em',
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(28 27 25 / 0.04), 0 1px 3px 0 rgb(28 27 25 / 0.06)',
        'card-hover': '0 8px 24px -4px rgb(28 27 25 / 0.12)',
        dossier: '0 2px 0 0 #1C1B19',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      },
      keyframes: {
        fadeUp: { from: { opacity: '0', transform: 'translateY(16px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
    },
  },
  plugins: [],
};
