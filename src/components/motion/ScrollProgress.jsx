import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'

// A slim gold progress bar pinned under the header, filling as the reader
// scrolls down the current page. Purely decorative — skipped entirely for
// users who've asked for reduced motion.
export default function ScrollProgress() {
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  if (shouldReduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-brand-gold via-brand-gold to-brand-purplelight"
      style={{ scaleX }}
    />
  )
}
