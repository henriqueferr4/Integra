/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mare: {
          50: '#effaf9',
          100: '#d6f1ef',
          200: '#afe3df',
          300: '#7ccdc9',
          400: '#4bb0ad',
          500: '#2f9593',
          600: '#227778',
          700: '#1f6062',
          800: '#1d4d50',
          900: '#1b4144',
          950: '#0b2628',
        },
        destaque: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
