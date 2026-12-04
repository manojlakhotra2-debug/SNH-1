/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f2f6fb',
          100: '#e3ecf6',
          200: '#c2d5e9',
          300: '#8fb1d1',
          400: '#5a86b3',
          500: '#34659a',
          600: '#246BCE',
          700: '#1d4f8c',
          800: '#1a3d68',
          900: '#142B45',
          950: '#0c1a2b',
        },
        brand: {
          50: '#eef5fd',
          100: '#d9e9fa',
          200: '#b3d0f4',
          300: '#82b1eb',
          400: '#4f8ddf',
          500: '#246BCE',
          600: '#1e57a8',
          700: '#1a4685',
          800: '#163a6b',
          900: '#142B45',
        },
        gold: {
          400: '#e3b458',
          500: '#d4a03f',
          600: '#b5852e',
        },
        surface: {
          50: '#f7f9fb',
          100: '#eef2f6',
          200: '#e2e8ee',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(20,43,69,0.06), 0 8px 24px rgba(20,43,69,0.08)',
        'card-lg': '0 2px 4px rgba(20,43,69,0.06), 0 16px 48px rgba(20,43,69,0.14)',
      },
      backgroundImage: {
        'hero-navy': 'linear-gradient(135deg, #142B45 0%, #1a3d68 55%, #246BCE 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
      },
    },
  },
  plugins: [],
};
