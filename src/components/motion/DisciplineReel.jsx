import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import KenBurnsImage from './KenBurnsImage.jsx'
import { disciplines } from '../../data/disciplines.js'

// The site's single biggest "wow" visual moment: a full-bleed,
// horizontally snap-scrolling reel of every sport/discipline Holora trains,
// styled after Nike.com / Instagram / TikTok — oversized type, high-contrast
// full-bleed imagery, generous negative space. Built entirely from the 16
// real Holora photos (via KenBurnsImage's slow pan/zoom, simulating
// "video energy" without any actual video footage) and kept inside the
// existing purple/gold/white palette.
export default function DisciplineReel() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-brand-purpledark py-16 text-white sm:py-24 dark:bg-brand-night">
      <div className="container-page">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="eyebrow">All Sports. All Nutrition. One Ecosystem.</p>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.92] tracking-tight sm:text-7xl lg:text-[5.5rem]">
              Every discipline.
              <br />
              <span className="italic text-brand-gold">Every athlete.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm text-sm leading-relaxed text-white/60"
          >
            From combat sports to swimming, athletics to strength &amp; conditioning, nutrition to
            longevity — drag through the full range of training Holora covers.
          </motion.p>
        </div>
      </div>

      <div
        className="drag-row mt-12 snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pl-5 pr-5 sm:gap-6 sm:pl-8 sm:pr-8 lg:pl-10 lg:pr-10 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {disciplines.map((d, i) => (
          <Link
            key={d.slug}
            to="/sport-wellbeing"
            className="group relative h-[62vh] w-[80vw] flex-shrink-0 snap-center overflow-hidden rounded-[1.5rem] shadow-2xl sm:h-[68vh] sm:w-[48vw] sm:rounded-[2rem] lg:h-[72vh] lg:w-[32vw]"
          >
            <KenBurnsImage
              src={d.image}
              alt={`${d.label} — training discipline at Holora Performance`}
              className="absolute inset-0 h-full w-full"
              duration={14 + (i % 4) * 2}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40 transition-colors duration-500 group-hover:from-black/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-0 mix-blend-color transition-opacity duration-500 group-hover:opacity-40"
              style={{ backgroundColor: '#600782' }}
              aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-gold">
                {String(i + 1).padStart(2, '0')} — {d.category}
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold leading-[0.95] tracking-tight sm:text-4xl">
                {d.label}
              </h3>
              <p className="mt-2 max-w-[26ch] text-sm text-white/75">{d.tagline}</p>
            </div>
            <span
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-brand-gold group-hover:text-brand-gold group-hover:opacity-100 sm:opacity-70"
              aria-hidden="true"
            >
              ↗
            </span>
          </Link>
        ))}
      </div>

      <div className="container-page mt-8">
        <p className="text-xs uppercase tracking-[0.25em] text-white/40">Drag or scroll to explore →</p>
      </div>
    </section>
  )
}
