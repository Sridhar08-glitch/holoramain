import Reveal from './motion/Reveal.jsx'
import MagneticButton from './motion/MagneticButton.jsx'

export default function CTABanner({ eyebrow, title, subtitle, ctaLabel = 'Contact Us', to = '/contact' }) {
  return (
    <section className="relative overflow-hidden bg-brand-gold py-16 sm:py-24">
      <div
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/3 bg-brand-purple/10 dark:bg-brand-purple/25 sm:block"
        style={{ clipPath: 'polygon(30% 0, 100% 0, 100% 100%, 0% 100%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/20 blur-3xl"
        aria-hidden="true"
      />
      <Reveal className="container-page relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          {eyebrow && <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-purpledark/70">{eyebrow}</p>}
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-brand-purpledark sm:text-4xl lg:text-[2.5rem]">
            {title}
          </h2>
          {subtitle && <p className="mt-4 text-lg leading-relaxed text-brand-purpledark/80">{subtitle}</p>}
        </div>
        <MagneticButton to={to} className="btn-purple whitespace-nowrap">
          <span>{ctaLabel}</span>
        </MagneticButton>
      </Reveal>
    </section>
  )
}
