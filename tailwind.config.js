/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        ivory: {
          50: '#fdfcf9',
          100: '#f9f6f0',
          200: '#f2ece1',
          300: '#e8dfcf',
        },
        charcoal: {
          50: '#3a3a3a',
          100: '#2e2d2d',
          200: '#262525',
          300: '#1f1e1e',
          400: '#181717',
          500: '#131212',
        },
        lavender: {
          100: '#ece8f6',
          200: '#d9d0ee',
          300: '#bfb0e0',
          400: '#a78fd1',
          500: '#8f6fc0',
          600: '#75519f',
        },
        sage: {
          100: '#e9eee6',
          200: '#cfd9c8',
          300: '#a9bba0',
          400: '#859a7b',
          500: '#647a5c',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
