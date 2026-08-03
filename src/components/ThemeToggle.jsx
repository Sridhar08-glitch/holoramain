import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme.jsx'

// Sun/moon theme toggle used in the header (desktop nav) and mobile menu.
// Icon swap is a small rotate + crossfade; falls back to an instant swap
// for reduced-motion readers. Colors follow the existing header language —
// white/90 idle, gold on hover/active, matching UnderlineLink/MagneticButton.
export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`group relative inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/90 transition-colors duration-300 hover:border-brand-gold/60 hover:text-brand-gold ${className}`}
    >
      <span className="sr-only">Toggle theme</span>
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.svg
            key="sun"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: -90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" strokeWidth={2} />
            <path
              strokeLinecap="round"
              strokeWidth={2}
              d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
            />
          </motion.svg>
        ) : (
          <motion.svg
            key="moon"
            initial={shouldReduceMotion ? false : { opacity: 0, rotate: 90, scale: 0.6 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 1020.354 15.354z" />
          </motion.svg>
        )}
      </AnimatePresence>
    </button>
  )
}
