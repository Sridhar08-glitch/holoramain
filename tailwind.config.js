/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#600782',
          purpledark: '#450261',
          purplelight: '#7a1ba3',
          gold: '#F4BE69',
          golddark: '#dda749',
          // Additive dark-mode surface tones (near-black purple) — not a
          // change to the two brand hex values above, just new neutrals so
          // dark mode reads as "deep purple-black" instead of an inverted
          // brand color.
          night: '#0f0813',
          nightsoft: '#1b0f26',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Fraunces', '"Plus Jakarta Sans"', 'serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'wheel-spin': {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        'wheel-pulse': {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.08)' },
        },
        'wheel-bg-drift-a': {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1)', opacity: '0.55' },
          '50%': { transform: 'translate(-50%, -50%) scale(1.25)', opacity: '0.85' },
        },
        'wheel-bg-drift-b': {
          '0%, 100%': { transform: 'translate(-50%, -50%) scale(1.1)', opacity: '0.35' },
          '50%': { transform: 'translate(-50%, -50%) scale(0.9)', opacity: '0.6' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'marquee-slow': 'marquee 55s linear infinite',
        'pulse-soft': 'pulse-soft 3s ease-in-out infinite',
        'wheel-spin': 'wheel-spin 9s linear infinite',
        'wheel-pulse': 'wheel-pulse 2.2s ease-in-out infinite',
        'wheel-bg-drift-a': 'wheel-bg-drift-a 7s ease-in-out infinite',
        'wheel-bg-drift-b': 'wheel-bg-drift-b 9s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
