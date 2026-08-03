import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export default function AnimatedLogo({ className = 'h-11', imgClassName = '' }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <Link
      to="/"
      className="group relative inline-flex items-center"
      aria-label="Holora Performance home"
    >
      <motion.span
        className="pointer-events-none absolute inset-0 -z-10 rounded-xl bg-brand-gold/40 blur-md"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0, scale: 0.8 }}
        whileHover={shouldReduceMotion ? undefined : { opacity: 0.7, scale: 1.2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        aria-hidden="true"
      />
      <motion.img
        src="/assets/logo.png"
        alt="Holora Performance"
        className={`${className} w-auto rounded-md shadow-[0_2px_14px_rgba(0,0,0,0.3)] ring-1 ring-white/10 ${imgClassName}`}
        initial={shouldReduceMotion ? false : { opacity: 0, y: -8, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.06, rotate: -2 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
      />
    </Link>
  )
}
