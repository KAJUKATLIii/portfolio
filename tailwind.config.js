/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        theme: {
          red: "#DC2626", // Crimson
          black: "#020617", // Onyx
          gold: "#F59E0B", // Amber/Gold
          dark: "#0F172A",
        },
        neon: {
          red: "#EF4444",
          gold: "#FBBF24",
        }
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s infinite ease-in-out',
        'typing': 'typing 3.5s steps(40, end), blink-caret .75s step-end infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%, 100%': { opacity: 0.5, filter: 'blur(10px)' },
          '50%': { opacity: 1, filter: 'blur(15px)' },
        },
        'typing': {
          from: { width: '0' },
          to: { width: '100% '},
        },
        'blink-caret': {
          'from, to': { borderColor: 'transparent' },
          '50%': { borderColor: 'white' },
        }
      }
    },
  },
  plugins: [],
}
