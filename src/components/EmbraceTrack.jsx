import { Fragment, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'
import Reveal from './motion/Reveal.jsx'

// Horizontal auto-cycling module track — the "different method" version of
// the ecosystem wheel's auto-loop + synced detail panel mechanic, built for
// the About page's module list instead of the home page's radial layout.
const LOOP_INTERVAL_MS = 3200

function IconPlay({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M10.4 8.6v6.8l5.4-3.4Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconApple({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 8.7c-1.5-1.7-3.8-1.9-5.3-.4-1.9 1.9-1.8 5.6.5 8.7 1 1.4 2.2 2.5 3.3 2.5.8 0 1.2-.3 1.9-.3s1.2.3 1.9.3c1.1 0 2.4-1.3 3.4-2.6.8-1.1 1.2-2 1.4-2.8-2-.6-3-2.3-3-3.9 0-1.4.9-2.6 2-3.2-1-1.3-2.5-1.6-3.3-1.6-1 0-1.8.4-2.3.4Z" />
      <path d="M12.4 7c0-1.3.8-2.4 1.9-2.9" />
    </svg>
  )
}

function IconBag({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M6 8h12l-1 12H7Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

function IconChart({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 20v-7" />
      <path d="M10 20V8" />
      <path d="M16 20V4" />
      <path d="M3 20h18" strokeOpacity="0.4" />
    </svg>
  )
}

function IconUsers({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="9" cy="9" r="3" />
      <path d="M3.5 19c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M15 13.6c2.4.4 4.5 2.3 4.5 5.4" />
    </svg>
  )
}

function IconHeart({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 20s-7-4.4-9.3-9C1.2 7.8 2.6 5 5.6 5c1.8 0 3.2 1 4.4 2.6C11.2 6 12.6 5 14.4 5c3 0 4.4 2.8 2.9 6-2.3 4.6-9.3 9-9.3 9Z" />
    </svg>
  )
}

function IconFist({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 10.5V7.3a1.8 1.8 0 0 1 3.6 0v2" />
      <path d="M10.6 9.3V6.2a1.8 1.8 0 0 1 3.6 0v3.1" />
      <path d="M14.2 9.8V8a1.8 1.8 0 0 1 3.6 0v6.2a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-2a1.8 1.8 0 0 1 3.6 0" />
    </svg>
  )
}

const ICONS = {
  'Global Gym': IconPlay,
  Nutrition: IconApple,
  Shop: IconBag,
  Analytics: IconChart,
  NextGen: IconUsers,
  Recovery: IconHeart,
  'Fight Club': IconFist,
}

export default function EmbraceTrack({ modules }) {
  const shouldReduceMotion = useReducedMotion()
  const trackRef = useRef(null)
  const isInView = useInView(trackRef, { once: true, amount: 0.3 })
  const [activeIndex, setActiveIndex] = useState(0)
  const [manualTick, setManualTick] = useState(0)
  const active = modules[activeIndex]

  // Auto-advances one module at a time, only once the track has actually
  // scrolled into view — and restarts its own timer whenever someone taps a
  // node directly, so a manual pick isn't immediately overridden.
  useEffect(() => {
    if (shouldReduceMotion || !isInView || modules.length === 0) return undefined
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % modules.length)
    }, LOOP_INTERVAL_MS)
    return () => clearInterval(id)
  }, [shouldReduceMotion, isInView, modules.length, manualTick])

  function selectIndex(i) {
    setActiveIndex(i)
    setManualTick((t) => t + 1)
  }

  return (
    <Reveal>
      <div ref={trackRef} className="flex items-start">
        {modules.map((m, i) => {
          const Icon = ICONS[m.title]
          const isActive = i === activeIndex
          return (
            <Fragment key={m.title}>
              <button
                type="button"
                onClick={() => selectIndex(i)}
                aria-pressed={isActive}
                className="flex w-9 flex-shrink-0 flex-col items-center gap-2 rounded-lg pb-1 pt-0.5 outline-none focus-visible:ring-2 focus-visible:ring-brand-gold sm:w-12"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-500 sm:h-12 sm:w-12 ${
                    isActive
                      ? 'bg-brand-gold text-brand-purpledark shadow-[0_0_0_4px_rgba(244,190,105,0.25)]'
                      : 'bg-white/[0.08] text-white/50'
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4 sm:h-5 sm:w-5" />}
                </span>
                <span className={`text-center text-[9px] font-semibold leading-tight transition-colors duration-500 sm:text-xs ${isActive ? 'text-white' : 'text-white/55'}`}>
                  {m.title}
                </span>
              </button>
              {i < modules.length - 1 && (
                <div className="mt-[18px] h-0.5 flex-1 overflow-hidden rounded-full bg-white/10 sm:mt-[23px]">
                  <div className={`h-full rounded-full bg-brand-gold transition-colors duration-700 ease-out ${i < activeIndex ? 'opacity-100' : 'opacity-0'}`} />
                </div>
              )}
            </Fragment>
          )
        })}
      </div>

      <motion.div
        key={active?.title}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 rounded-2xl bg-white/[0.06] p-6 text-center sm:p-8"
      >
        {active && (
          <>
            <p className="eyebrow justify-center">{active.title}</p>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/75">{active.description}</p>
          </>
        )}
      </motion.div>
    </Reveal>
  )
}
