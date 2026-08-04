/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#004165',
          50: '#EAF2F8',
          100: '#D0E3EF',
          200: '#A3C7DF',
          300: '#6FA4C9',
          400: '#3C7AA4',
          500: '#004165',
          600: '#003654',
          700: '#002943',
          800: '#001D32',
          900: '#00121F',
        },
        gold: {
          DEFAULT: '#D4AF37',
          50: '#FBF6E3',
          100: '#F5EAC0',
          200: '#EBD98A',
          300: '#E0C955',
          400: '#D4AF37',
          500: '#B8932B',
          600: '#927423',
          700: '#6B551A',
        },
        cream: '#F7F9FC',
        ink: '#1A1A1A',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 65, 101, 0.06), 0 12px 32px rgba(0, 65, 101, 0.08)',
        'card-hover': '0 8px 24px rgba(0, 65, 101, 0.12), 0 24px 56px rgba(0, 65, 101, 0.16)',
        drawer: '-8px 0 40px rgba(0, 0, 0, 0.18)',
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-in': 'fade-in 0.6s ease-out both',
        'slide-in-right': 'slide-in-right 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        'scale-in': 'scale-in 0.3s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
  plugins: [],
};
