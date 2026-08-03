import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion, useInView } from 'framer-motion'

// Every title here must match an entry in Home.jsx's `features` array
// exactly, so real copy flows onto the wheel instead of placeholder text.
// Six "core" features sit on the inner ring, six more sit on the outer ring
// — together that's all twelve, nothing left over in a separate grid.
const INNER_TITLES = ['T.A.Y.S.', 'Global Gym', 'Events', 'Community', 'Progress Analytics', 'Recovery & Wellbeing']
const OUTER_TITLES = ['Nutrition Planning', 'Shop', 'Challenges', 'Thrive 60+', 'Elite Coaches', 'AI-Powered Training']

const INNER_ANGLES = [-90, -30, 30, 90, 150, 210]
const OUTER_ANGLES = [-60, 0, 60, 120, 180, 240]
const INNER_RADIUS_PCT = (110 / 260) * 50
const OUTER_RADIUS_PCT = (210 / 260) * 50
const LOOP_INTERVAL_MS = 2200
const ENTRANCE_STEP_MS = 45
const ENTRANCE_START_MS = 80
// Spoke lines stop this many percentage-points short of each node's ring
// radius so they terminate at the card's edge instead of running underneath
// it — outer-ring cards use a near-transparent fill, so a line drawn all the
// way to the node's center would visibly show through inside the box.
const LINE_END_TRIM = 7.5

function polarPct(radiusPct, angleDeg) {
  const rad = (angleDeg * Math.PI) / 180
  return { xPct: radiusPct * Math.cos(rad), yPct: radiusPct * Math.sin(rad) }
}

function IconChat({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5.5h16a1 1 0 0 1 1 1V15a1 1 0 0 1-1 1H10l-4.5 4V16H4a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1Z" />
      <circle cx="9" cy="10.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="10.5" r="0.6" fill="currentColor" stroke="none" />
      <circle cx="15" cy="10.5" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconPlay({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M10.4 8.6v6.8l5.4-3.4Z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconCalendar({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17" />
      <path d="M8 3v4" />
      <path d="M16 3v4" />
      <circle cx="12" cy="14.5" r="1.3" fill="currentColor" stroke="none" />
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

function IconHeart({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 20s-7-4.4-9.3-9C1.2 7.8 2.6 5 5.6 5c1.8 0 3.2 1 4.4 2.6C11.2 6 12.6 5 14.4 5c3 0 4.4 2.8 2.9 6-2.3 4.6-9.3 9-9.3 9Z" />
      <path d="M3.2 12.5h2.4l1.3-2.4 1.6 4.2 1.3-2.5h1.8l1.1 1.7 1.4-3.2h4.6" />
    </svg>
  )
}

function IconApple({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 8.7c-1.5-1.7-3.8-1.9-5.3-.4-1.9 1.9-1.8 5.6.5 8.7 1 1.4 2.2 2.5 3.3 2.5.8 0 1.2-.3 1.9-.3s1.2.3 1.9.3c1.1 0 2.4-1.3 3.4-2.6 0.8-1.1 1.2-2 1.4-2.8-2-.6-3-2.3-3-3.9 0-1.4.9-2.6 2-3.2-1-1.3-2.5-1.6-3.3-1.6-1 0-1.8.4-2.3.4Z" />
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

function IconTrophy({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 4h8v4a4 4 0 0 1-8 0Z" />
      <path d="M6 5H4v2a3 3 0 0 0 3 3" />
      <path d="M18 5h2v2a3 3 0 0 1-3 3" />
      <path d="M10 13v3h4v-3" />
      <path d="M8 20h8" />
      <path d="M12 16v4" />
    </svg>
  )
}

function IconSun({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </svg>
  )
}

function IconMedal({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="15" r="5" />
      <path d="M9.5 11 7 4h3l2 6" />
      <path d="M14.5 11 17 4h-3l-2 6" />
    </svg>
  )
}

function IconBrain({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 4a3 3 0 0 0-3 3v1a2.5 2.5 0 0 0-1 4.5A2.5 2.5 0 0 0 6 17a3 3 0 0 0 3 3" />
      <path d="M15 4a3 3 0 0 1 3 3v1a2.5 2.5 0 0 1 1 4.5A2.5 2.5 0 0 1 18 17a3 3 0 0 1-3 3" />
      <path d="M9 4v16" />
      <path d="M15 4v16" />
    </svg>
  )
}

const ICONS = {
  'T.A.Y.S.': IconChat,
  'Global Gym': IconPlay,
  Events: IconCalendar,
  Community: IconUsers,
  'Progress Analytics': IconChart,
  'Recovery & Wellbeing': IconHeart,
  'Nutrition Planning': IconApple,
  Shop: IconBag,
  Challenges: IconTrophy,
  'Thrive 60+': IconSun,
  'Elite Coaches': IconMedal,
  'AI-Powered Training': IconBrain,
}

// Seamless conic-gradient — first and last stops match so the ring has no
// visible seam where it wraps from 360deg back to 0deg while spinning.
const RING_GRADIENT =
  'conic-gradient(from 0deg, rgba(244,190,105,0.7) 0%, rgba(244,190,105,0.08) 25%, rgba(244,190,105,0.9) 50%, rgba(244,190,105,0.08) 75%, rgba(244,190,105,0.7) 100%)'

export default function EcosystemWheel({ features }) {
  const shouldReduceMotion = useReducedMotion()

  const nodes = useMemo(() => {
    const inner = INNER_TITLES.map((title, i) => {
      const f = features.find((x) => x.title === title)
      const { xPct, yPct } = polarPct(INNER_RADIUS_PCT, INNER_ANGLES[i])
      return f && { ...f, xPct, yPct, ring: 'inner' }
    }).filter(Boolean)
    const outer = OUTER_TITLES.map((title, i) => {
      const f = features.find((x) => x.title === title)
      const { xPct, yPct } = polarPct(OUTER_RADIUS_PCT, OUTER_ANGLES[i])
      return f && { ...f, xPct, yPct, ring: 'outer' }
    }).filter(Boolean)
    return [...inner, ...outer]
  }, [features])

  // Drives the branch-out entrance: false until the wheel actually scrolls
  // into view, then flips true so every node/spoke transitions from the hub
  // out to its ring position in one fast, staggered burst. Gated on
  // useInView (not on mount) so the "initializer" transition is still
  // waiting to play when someone scrolls down the page to reach this
  // section, instead of having already finished off-screen.
  const wheelRef = useRef(null)
  const isInView = useInView(wheelRef, { once: true, amount: 0.35 })
  const [entered, setEntered] = useState(shouldReduceMotion)
  const [activeIndex, setActiveIndex] = useState(0)
  const active = nodes[activeIndex]

  useEffect(() => {
    if (shouldReduceMotion || !isInView) return undefined
    const id = requestAnimationFrame(() => setEntered(true))
    return () => cancelAnimationFrame(id)
  }, [shouldReduceMotion, isInView])

  // Auto-cycles through every feature on a continuous loop — no click
  // required. Starts once the branch-out entrance has actually played (i.e.
  // once `entered` flips true after scrolling into view), and is paused
  // entirely for prefers-reduced-motion.
  useEffect(() => {
    if (!entered || shouldReduceMotion || nodes.length === 0) return undefined
    const entranceMs = ENTRANCE_START_MS + nodes.length * ENTRANCE_STEP_MS + 400
    const startTimer = setTimeout(() => {
      setActiveIndex(0)
    }, entranceMs)
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % nodes.length)
    }, LOOP_INTERVAL_MS)
    return () => {
      clearTimeout(startTimer)
      clearInterval(id)
    }
  }, [entered, shouldReduceMotion, nodes.length])

  return (
    <div className="flex flex-col items-center gap-10">
      {/* No boxed panel — the wheel sits directly over two soft, slowly
          drifting glow blobs so the section background itself feels alive
          instead of blending flat into the surrounding purple. */}
      <div ref={wheelRef} className="relative flex items-center justify-center" style={{ width: 'min(94vw, 560px)', aspectRatio: '1 / 1' }}>
        <div
          className="pointer-events-none absolute left-1/2 top-[40%] h-[80%] w-[80%] animate-wheel-bg-drift-a rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(244,190,105,0.28), transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute left-1/2 top-[60%] h-[72%] w-[72%] animate-wheel-bg-drift-b rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(122,27,163,0.5), transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative h-full w-full">
          <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="50" cy="50" r={INNER_RADIUS_PCT} fill="none" stroke="#F4BE69" strokeOpacity="0.18" strokeWidth="0.3" />
            <circle cx="50" cy="50" r={OUTER_RADIUS_PCT} fill="none" stroke="#F4BE69" strokeOpacity="0.12" strokeWidth="0.3" />
            {nodes.map((n, i) => {
              // Shorten the line to stop LINE_END_TRIM short of the node's
              // full radius — scaling xPct/yPct by the same ratio keeps it
              // on the exact same angle, just ending at the card's edge
              // instead of its center (see LINE_END_TRIM comment above).
              const fullRadius = n.ring === 'inner' ? INNER_RADIUS_PCT : OUTER_RADIUS_PCT
              const lineRadius = Math.max(fullRadius - LINE_END_TRIM, fullRadius * 0.5)
              const ratio = lineRadius / fullRadius
              const isActive = i === activeIndex
              return (
                <line
                  key={n.title}
                  x1="50"
                  y1="50"
                  x2={50 + n.xPct * ratio}
                  y2={50 + n.yPct * ratio}
                  stroke="#F4BE69"
                  strokeOpacity={isActive ? 0.95 : n.ring === 'inner' ? 0.3 : 0.16}
                  strokeWidth={isActive ? 0.6 : 0.25}
                  strokeDasharray={lineRadius}
                  strokeDashoffset={entered ? 0 : lineRadius}
                  style={{
                    transition: `stroke-dashoffset 0.7s cubic-bezier(0.16,1,0.3,1) ${ENTRANCE_START_MS + i * ENTRANCE_STEP_MS}ms, stroke-opacity 0.4s ease, stroke-width 0.4s ease`,
                  }}
                />
              )
            })}
          </svg>

          {/* Rotating dashed guide ring — centering translate on the outer
              plain div, spin animation on the inner div, so the CSS
              @keyframes animation (which replaces the whole `transform`
              property while running) never wipes out the centering offset. */}
          <div className="absolute left-1/2 top-1/2 h-[23.5%] w-[23.5%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="h-full w-full animate-wheel-spin rounded-full border-2 border-dashed border-brand-gold/50" />
          </div>

          <div className="absolute left-1/2 top-1/2 h-[20%] w-[20%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <motion.div
              key={`ripple-${activeIndex}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0.55, scale: 1 }}
              animate={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.7 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="pointer-events-none h-full w-full rounded-full border-2 border-brand-gold"
            />
          </div>

          {/* The logo's own spinning gradient ring — built into its border
              rather than a separate halo layer, using a seamless
              conic-gradient (first/last stops match) so it loops with no
              visible seam. */}
          <div className="absolute left-1/2 top-1/2 h-[21.5%] w-[21.5%] -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <div className="h-full w-full animate-wheel-spin rounded-full" style={{ background: RING_GRADIENT }} />
          </div>
          <div className="absolute left-1/2 top-1/2 h-[18.5%] w-[18.5%] -translate-x-1/2 -translate-y-1/2">
            <div className="h-full w-full animate-wheel-pulse overflow-hidden rounded-full bg-brand-gold shadow-[0_0_28px_6px_rgba(244,190,105,0.35)]">
              <img src="/assets/logo.png" alt="Holora Performance" className="h-full w-full object-cover" />
            </div>
          </div>

          {nodes.map((n, i) => {
            const Icon = ICONS[n.title]
            const isActive = i === activeIndex
            const size = n.ring === 'inner' ? 'h-[15%] w-[15.5%]' : 'h-[13%] w-[15.5%]'
            const delay = ENTRANCE_START_MS + i * ENTRANCE_STEP_MS
            return (
              <div
                key={n.title}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-1.5 text-center ${size} ${
                  n.ring === 'inner' ? 'bg-brand-purple' : 'bg-white/[0.06]'
                }`}
                style={{
                  left: entered ? `${50 + n.xPct}%` : '50%',
                  top: entered ? `${50 + n.yPct}%` : '50%',
                  opacity: entered ? 1 : 0,
                  transform: `translate(-50%, -50%) scale(${entered ? 1 : 0.3})`,
                  borderColor: isActive ? '#F4BE69' : n.ring === 'inner' ? 'rgba(255,255,255,0.1)' : 'rgba(244,190,105,0.25)',
                  boxShadow: isActive ? '0 0 16px 2px rgba(244,190,105,0.3)' : 'none',
                  transition: `left 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms, top 0.6s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.5s cubic-bezier(0.16,1,0.3,1) ${delay}ms, opacity 0.4s ease ${delay}ms, border-color 0.4s ease, box-shadow 0.4s ease`,
                }}
              >
                {Icon && <Icon className={n.ring === 'inner' ? 'h-[18px] w-[18px] text-brand-gold' : 'h-4 w-4 text-brand-gold'} />}
                <span className={`font-semibold leading-tight text-white ${n.ring === 'inner' ? 'text-[10px]' : 'text-[9px]'}`}>{n.title}</span>
              </div>
            )
          })}
        </div>
      </div>

      <motion.div
        key={active?.title}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/[0.04] p-6 text-center sm:p-8"
      >
        {active && (
          <>
            <p className="eyebrow justify-center">{active.title}</p>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70">{active.description}</p>
          </>
        )}
      </motion.div>
    </div>
  )
}
