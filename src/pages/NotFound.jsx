import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

const helpfulLinks = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services & App' },
  { to: '/trainers-hub', label: 'Trainers Hub' },
  { to: '/contact', label: 'Contact' },
]

export default function NotFound() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-brand-purple text-white">
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-gold/20 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-brand-purplelight/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="container-page relative py-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">Error 404</p>
            <h1 className="mt-5 font-display text-6xl font-semibold leading-[0.95] tracking-tight sm:text-8xl lg:text-9xl">
              Lost your
              <br />
              <em className="italic text-brand-gold">footing?</em>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              The page you're looking for has moved, changed, or never existed. Let's get you
              back on track.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to="/" className="btn-gold">
                <span>Back to Home</span>
              </Link>
              <Link to="/contact" className="btn-outline">
                <span>Contact Us</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9, rotate: 6 }}
            animate={{ opacity: 1, scale: 1, rotate: 6 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative mx-auto hidden aspect-square w-full max-w-sm items-center justify-center rounded-[3rem] border-2 border-dashed border-white/20 lg:flex"
          >
            <span className="font-display text-[10rem] font-semibold leading-none text-white/10">404</span>
          </motion.div>
        </div>

        <nav className="mt-16 border-t border-white/10 pt-8" aria-label="Helpful links">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/50">Or try one of these</p>
          <ul className="mt-4 flex flex-wrap gap-3">
            {helpfulLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="inline-block rounded-full border border-white/20 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white/85 transition-colors hover:border-brand-gold hover:text-brand-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
