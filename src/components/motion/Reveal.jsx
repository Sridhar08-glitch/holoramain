import { motion, useReducedMotion } from 'framer-motion'

// Scroll-triggered fade + rise reveal. Wrap any section/element in this to
// bring it in as it crosses the viewport. Respects prefers-reduced-motion by
// rendering a static, already-visible element instead.
export default function Reveal({
  children,
  as = 'div',
  className = '',
  delay = 0,
  y = 28,
  duration = 0.65,
  once = true,
  amount = 0.25,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()
  const MotionTag = motion[as] || motion.div

  if (shouldReduceMotion) {
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
