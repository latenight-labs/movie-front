/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Custom colors for CineQuest theme
        'cine-dark': '#0a0e27',
        'cine-card': '#1a1f3a',
        'cine-secondary': '#0f1324',
        'cine-tertiary': '#2a2f4a',
        'cine-pink': '#ff6b9d',
        'cine-gold': '#ffd700',
        'cine-text': '#f0e6d2',
        'cine-text-secondary': '#8b7fa8',
        'cine-accent': '#d63384',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'retro': '0 4px 0 #0f1324',
        'retro-hover': '0 8px 0 #0f1324',
        'retro-pink': '0 4px 0 #d63384',
        'retro-pink-hover': '0 8px 0 #d63384',
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 5px currentColor' },
          '50%': { boxShadow: '0 0 20px currentColor' },
        }
      }
    },
  },
  plugins: [],
}