/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#FBF3D5',
          200: '#F5E4AA',
          300: '#EFD47F',
          400: '#E5C158',
          500: '#D4AF37',
          600: '#B89428',
          700: '#96761B',
          800: '#735811',
        },
        mahogany: {
          950: '#0B0202',
          900: '#120303',
          850: '#170404',
          800: '#1F0606',
          700: '#2A0B0B',
          600: '#3A1212',
        },
        cardDark: '#190606',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 4px 25px -2px rgba(212, 175, 55, 0.25)',
        'luxe': '0 20px 40px -10px rgba(0, 0, 0, 0.7)',
      }
    },
  },
  plugins: [],
}
