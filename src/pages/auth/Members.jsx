import { useMemo, useState } from 'react'
import PageHero from '../../components/PageHero.jsx'
import CTABanner from '../../components/CTABanner.jsx'
import { StaggerGrid, StaggerItem } from '../../components/motion/StaggerGrid.jsx'

const members = [
  { name: 'Amara Osei', role: 'Elite Member', discipline: 'Boxing', initials: 'AO' },
  { name: 'Lucas Ferreira', role: 'Ultra Member', discipline: 'MMA', initials: 'LF' },
  { name: 'Sofia Marchetti', role: 'Elite Member', discipline: 'Nutrition', initials: 'SM' },
  { name: 'Karim El-Sayed', role: 'Trainer', discipline: 'Muay Thai', initials: 'KE' },
  { name: 'Priya Nair', role: 'Elite Member', discipline: 'Yoga', initials: 'PN' },
  { name: 'Daniel Kim', role: 'Ultra Member', discipline: 'BJJ', initials: 'DK' },
  { name: 'Freja Nilsson', role: 'Elite Member', discipline: 'Swimming', initials: 'FN' },
  { name: 'Tomasz Kowalski', role: 'Trainer', discipline: 'Strength & Conditioning', initials: 'TK' },
  { name: 'Aiko Tanaka', role: 'Ultra Member', discipline: 'Longevity & Wellness', initials: 'AT' },
]

const roleStyles = {
  Trainer: 'bg-brand-purple text-white dark:bg-brand-purplelight',
  'Ultra Member': 'bg-brand-gold text-brand-purpledark',
  'Elite Member': 'bg-brand-gold/20 text-brand-purpledark dark:text-brand-gold',
}

export default function Members() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return members
    return members.filter((m) => `${m.name} ${m.role} ${m.discipline}`.toLowerCase().includes(q))
  }, [query])

  return (
    <>
      <PageHero eyebrow="Community" title="Members" subtitle="A preview of the global Holora member community — beginners to elite, across every discipline." />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-gold/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-purpledark dark:text-brand-gold">
            <span aria-hidden="true">✦</span> Example members shown for preview purposes
          </p>

          <div className="relative max-w-md">
            <svg
              className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 dark:text-white/40"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search members by name or discipline..."
              className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="mt-10 text-sm text-slate-500 dark:text-white/60">No members match "{query}".</p>
          ) : (
            <StaggerGrid className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((m) => (
                <StaggerItem
                  key={m.name}
                  className="card flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-brand-purple font-display text-lg font-bold text-white">
                    {m.initials}
                  </div>
                  <div>
                    <p className="font-bold text-brand-purple dark:text-white">{m.name}</p>
                    <p className="text-sm text-slate-500 dark:text-white/60">{m.discipline}</p>
                    <span className={`mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wide ${roleStyles[m.role]}`}>
                      {m.role}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      <CTABanner
        title="Ready to join the community?"
        subtitle="Create your free profile and start connecting with athletes and trainers worldwide."
        ctaLabel="Create Account"
        to="/register"
      />
    </>
  )
}
