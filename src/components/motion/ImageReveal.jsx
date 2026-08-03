import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.16, 1, 0.3, 1]

const CLIP_FROM = {
  left: 'inset(0 100% 0 0)',
  right: 'inset(0 0 0 100%)',
  top: 'inset(100% 0 0 0)',
  bottom: 'inset(0 0 100% 0)',
}
const CLIP_OPEN = 'inset(0 0 0 0)'

// Scroll-linked reveal for real photography. The photo itself is ALWAYS
// rendered at full opacity and is never clip-hidden — a decorative solid
// "curtain" wipes away above it, and a duotone tint fades out at the same
// time, so the effect reads as a reveal without ever risking a blank image
// if the intersection observer fires late, not at all (fast scroll, a
// horizontal drag-row where cards mount off-thread, reduced-motion browser
// quirks, etc.), or during dev-mode HMR. Used across Home/TrainersHub/
// SportWellbeing/ServicesApp/Longevity/Events/B2B in place of bare `<img>`
// tags or opacity-only fades.
//
// Reduced motion renders the finished image with no curtain/duotone
// animation at all (still respects `object-fit` etc. via `imgClassName`).
export default function ImageReveal({
  src,
  alt,
  direction = 'left',
  duotone = true,
  wrapperClassName = '',
  imgClassName = 'h-full w-full object-cover',
  loading = 'lazy',
  once = true,
  amount = 0.15,
  duration = 1.1,
  delay = 0,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()

  if (shouldReduceMotion) {
    return (
      <div className={`relative overflow-hidden ${wrapperClassName}`}>
        <img src={src} alt={alt} className={imgClassName} loading={loading} {...rest} />
      </div>
    )
  }

  const curtainExit = CLIP_FROM[direction] || CLIP_FROM.left

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {/* The real photo — always visible, never clipped, so it can never
          render blank regardless of animation/observer timing. */}
      <img src={src} alt={alt} className={`absolute inset-0 ${imgClassName}`} loading={loading} {...rest} />
      {duotone && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-brand-purple"
          style={{ mixBlendMode: 'color' }}
          initial={{ opacity: 0.9 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once, amount }}
          transition={{ duration: duration + 0.3, delay: delay + 0.15, ease: EASE }}
        />
      )}
      {/* Decorative solid curtain that wipes away to "reveal" the photo. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-brand-purpledark"
        initial={{ clipPath: CLIP_OPEN }}
        whileInView={{ clipPath: curtainExit }}
        viewport={{ once, amount }}
        transition={{ duration, delay, ease: EASE }}
      />
    </div>
  )
}
