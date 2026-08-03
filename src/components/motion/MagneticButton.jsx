import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

const MotionLink = motion(Link)
const SPRING = { stiffness: 300, damping: 22, mass: 0.4 }
const HOVER_TRANSITION = { type: 'spring', stiffness: 400, damping: 24 }

// A tasteful "magnetic" hover for primary CTAs (.btn-gold / .btn-outline /
// .btn-purple / .btn-white). On hover the button lifts slightly with a soft
// shadow and scale, and gently pulls a few pixels toward the cursor; the
// pull resets with a spring when the cursor leaves. Kept subtle and
// professional — a few pixels of travel, not a bouncy gimmick.
//
// Renders a plain Link/anchor/button with no motion behaviour at all when
// the reader has requested reduced motion.
//
// Usage: <MagneticButton to="/contact" className="btn-gold"><span>Go</span></MagneticButton>
//        <MagneticButton as="a" href="mailto:x" className="btn-gold">...</MagneticButton>
//        <MagneticButton as="button" type="submit" className="btn-purple">...</MagneticButton>
export default function MagneticButton({ as = 'button', to, className = '', children, strength = 8, ...rest }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, SPRING)
  const springY = useSpring(y, SPRING)

  function handleMouseMove(e) {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * strength)
    y.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * strength)
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  if (shouldReduceMotion) {
    if (to) {
      return (
        <Link to={to} className={className} {...rest}>
          {children}
        </Link>
      )
    }
    const Tag = as
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    )
  }

  const sharedProps = {
    ref,
    className,
    onMouseMove: handleMouseMove,
    onMouseLeave: reset,
    style: { x: springX, y: springY },
    whileHover: { scale: 1.045, boxShadow: '0 20px 32px -14px rgba(69,2,97,0.45)' },
    whileTap: { scale: 0.96 },
    transition: HOVER_TRANSITION,
    ...rest,
  }

  if (to) {
    return (
      <MotionLink to={to} {...sharedProps}>
        {children}
      </MotionLink>
    )
  }

  const MotionTag = motion[as] || motion.button
  return <MotionTag {...sharedProps}>{children}</MotionTag>
}
