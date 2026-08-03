import { motion, useReducedMotion } from 'framer-motion'
import TextReveal from './motion/TextReveal.jsx'

const sizeStyles = {
  compact: 'py-16 sm:py-20',
  default: 'py-24 sm:py-32',
  large: 'py-28 sm:py-40',
}

export default function PageHero({
  eyebrow,
  title,
  emphasize,
  subtitle,
  children,
  size = 'default',
  image,
  imageAlt = '',
  simple = false,
  noDivider = false,
}) {
  const shouldReduceMotion = useReducedMotion()
  const initial = shouldReduceMotion ? false : { opacity: 0, y: 24 }
  const animate = { opacity: 1, y: 0 }

  if (simple) {
    return (
      <section className="relative overflow-hidden bg-brand-purple text-white">
        <div className={`container-page relative ${sizeStyles.compact}`}>
          <motion.div initial={initial} animate={animate} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <TextReveal
              as="h1"
              text={title}
              emphasize={emphasize}
              className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl"
            />
            {subtitle && <p className="mt-4 max-w-xl leading-relaxed text-white/75">{subtitle}</p>}
            {children}
          </motion.div>
        </div>
      </section>
    )
  }

  if (image) {
    return (
      <section className="relative overflow-hidden bg-brand-purple text-white">
        <div
          className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-brand-gold/15 blur-3xl"
          aria-hidden="true"
        />
        <div className={`container-page relative grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center ${sizeStyles[size]}`}>
          <motion.div initial={initial} animate={animate} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <TextReveal
              as="h1"
              text={title}
              emphasize={emphasize}
              className="mt-5 max-w-xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            />
            {subtitle && <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/80">{subtitle}</p>}
            {children}
          </motion.div>
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] border-2 border-brand-gold/30" aria-hidden="true" />
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-white/10">
              <img src={image} alt={imageAlt} className="h-full w-full object-cover" loading="eager" />
            </div>
          </motion.div>
        </div>
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-white dark:bg-brand-night"
          style={{ clipPath: 'polygon(0 100%, 100% 40%, 100% 100%)' }}
          aria-hidden="true"
        />
      </section>
    )
  }

  return (
    <section className={`relative overflow-hidden bg-brand-purple text-white ${sizeStyles[size]}`}>
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-brand-purplelight/40 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <motion.div initial={initial} animate={animate} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <TextReveal
            as="h1"
            text={title}
            emphasize={emphasize}
            className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
          />
          {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{subtitle}</p>}
          {children}
        </motion.div>
      </div>
      {!noDivider && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-white dark:bg-brand-night sm:h-12"
          style={{ clipPath: 'polygon(0 100%, 100% 0, 100% 100%)' }}
          aria-hidden="true"
        />
      )}
    </section>
  )
}
