/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Fredoka', 'sans-serif'],
      },
      colors: {
        cream: '#FFF9F0',
        pastel: {
          pink: '#FFB7B2',
          mint: '#B5EAD7',
          blue: '#C7CEEA',
          yellow: '#FFDAC1',
          purple: '#E2F0CB',
          'purple-dark': '#9B59B6',
        }
      },
      boxShadow: {
        'cartoon': '4px 4px 0px 0px rgba(0,0,0,0.1)',
        'cartoon-lg': '8px 8px 0px 0px rgba(0,0,0,0.1)',
      },
      animation: {
        'bounce-slow': 'bounce 3s infinite',
      }
    },
  },
  darkMode: 'class',
  plugins: [],
};