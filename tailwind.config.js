/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./categories.html",
    "./product.html",
    "./wishlist.html",
    "./admin.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pastel-pink': '#FFD1DC',
        'pastel-lavender': '#E6E6FA',
        'pastel-peach': '#FFDAB9',
        'pastel-white': '#FFF5F5',
        'accent': '#FF6B81',
        'primary-dark': '#2D3748',
        'primary-text': '#4A5568',
        'dark-bg': '#1a1625',
        'dark-surface': '#2d2438'
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
      },
      animation: {
        'heart-beat': 'heartBeat 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out forwards',
      },
      keyframes: {
        heartBeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    },
  },
  plugins: [],
}
