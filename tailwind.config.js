/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        serif: ['"Source Serif Pro"', 'serif'],
      },
      colors: {
        cream: '#D8E6D4', // Slightly darker cream for better contrast
        'brown': {
          50: '#F5F7F5',
          100: '#E6EBE6',
          200: '#C5D1C5',
          300: '#A3B5A3',
          400: '#829882',
          500: '#637B63',
          600: '#4A5E4A',
          700: '#374437',
          800: '#243024',
          900: '#151C15',
        },
        vernil: {
          50: '#D8E6D4',
          100: '#B9D4B2',
          200: '#8FB584',
          300: '#649656',
          400: '#477B39',
          500: '#2A5F1D',
          600: '#204817',
          700: '#163211',
          800: '#0D1C0B',
          900: '#040604'
        }
      },
    },
  },
  plugins: [],
};