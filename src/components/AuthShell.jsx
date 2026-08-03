import { motion, useReducedMotion } from 'framer-motion'

export default function AuthShell({ eyebrow, title, subtitle, children, wide = false }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-brand-purple py-20 dark:bg-brand-night sm:py-28">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-purplelight/30 blur-3xl" aria-hidden="true" />
      <div className="container-page relative flex justify-center">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full ${wide ? 'max-w-2xl' : 'max-w-md'}`}
        >
          <div className="absolute -inset-px -z-10 rounded-[2rem] bg-gradient-to-br from-brand-gold/60 via-brand-gold/10 to-transparent" aria-hidden="true" />
          <div className="rounded-[2rem] bg-white p-8 shadow-2xl dark:bg-brand-nightsoft sm:p-10">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white">{title}</h1>
            {subtitle && <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70">{subtitle}</p>}
            <div className="mt-8">{children}</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
