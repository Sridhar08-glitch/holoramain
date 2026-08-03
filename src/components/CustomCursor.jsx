import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

const HOVER_SELECTOR = 'a, button, input, textarea, select, [role="button"], img, .btn, .card, .cursor-hover'

// Subtle brand-colored ring + dot cursor for desktop (fine-pointer) devices
// only. Touch devices never see it: enablement is gated behind
// `matchMedia('(pointer: fine)')`, re-checked live in case of hybrid
// devices (e.g. a laptop with a touchscreen that also has a trackpad).
//
// The native cursor is only hidden (via the `custom-cursor-active` class on
// <html>, see index.css) once this component has confirmed a fine pointer,
// so click targets and accessibility are never affected on touch devices,
// and the real cursor stays available as a fallback everywhere else.
export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [finePointer, setFinePointer] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 })
  const dotX = useSpring(x, { stiffness: 900, damping: 40 })
  const dotY = useSpring(y, { stiffness: 900, damping: 40 })

  useEffect(() => {
    if (!window.matchMedia) return undefined
    const mq = window.matchMedia('(pointer: fine)')
    setFinePointer(mq.matches)
    function handleChange(e) {
      setFinePointer(e.matches)
    }
    mq.addEventListener ? mq.addEventListener('change', handleChange) : mq.addListener(handleChange)
    return () => {
      mq.removeEventListener ? mq.removeEventListener('change', handleChange) : mq.removeListener(handleChange)
    }
  }, [])

  const enabled = finePointer && !shouldReduceMotion

  useEffect(() => {
    const root = document.documentElement
    if (!enabled) {
      root.classList.remove('custom-cursor-active')
      return undefined
    }
    root.classList.add('custom-cursor-active')

    function onMove(e) {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const target = e.target && e.target.closest ? e.target.closest(HOVER_SELECTOR) : null
      setHovering(Boolean(target))
    }
    function onLeaveWindow() {
      setVisible(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeaveWindow)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow)
      root.classList.remove('custom-cursor-active')
    }
  }, [enabled, x, y])

  if (!enabled) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[999] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-brand-gold"
        style={{ x: ringX, y: ringY, opacity: visible ? 1 : 0 }}
        animate={{ scale: hovering ? 1.7 : 1 }}
        transition={{ scale: { type: 'spring', stiffness: 300, damping: 20 }, opacity: { duration: 0.2 } }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[999] h-1.5 w-1.5 rounded-full bg-brand-gold"
        style={{ x: dotX, y: dotY, opacity: visible ? 1 : 0 }}
        animate={{ scale: hovering ? 0 : 1 }}
        transition={{ scale: { duration: 0.15 }, opacity: { duration: 0.2 } }}
      />
    </>
  )
}
