import { motion, useReducedMotion } from 'framer-motion'

// A refined custom easing curve — fast out, gentle settle — used for the
// directional slide/scale so route changes read as a deliberate, premium
// transition rather than a generic fade.
const EASE = [0.22, 1, 0.36, 1]

const variants = {
  initial: { opacity: 0, y: 28, scale: 0.985, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -18, scale: 0.985, filter: 'blur(4px)' },
}

// Wraps each routed page so navigation feels like a considered transition
// rather than a hard cut: a directional fade + rise with a subtle scale and
// focus-pull blur. AnimatePresence (mode="wait") lives in Layout.jsx, keyed
// on the route pathname, so the outgoing page fully exits before the next
// one enters. Renders children with no motion at all for readers who've
// asked for reduced motion.
export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return <>{children}</>
  }

  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
      transition={{
        duration: 0.55,
        ease: EASE,
        opacity: { duration: 0.4, ease: 'easeOut' },
        filter: { duration: 0.5, ease: 'easeOut' },
      }}
    >
      {children}
    </motion.div>
  )
}
