import { Link } from 'react-router-dom'
import Reveal from './motion/Reveal.jsx'
import AnimatedLogo from './motion/AnimatedLogo.jsx'

const siteLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/sport-wellbeing', label: 'Sport & Well-Being' },
  { to: '/trainers-hub', label: 'Trainers Hub' },
  { to: '/services', label: 'Services & App' },
  { to: '/events', label: 'Events' },
  { to: '/b2b', label: 'B2B' },
  { to: '/become-a-partner', label: 'Become a Partner' },
  { to: '/longevity', label: 'Longevity' },
  { to: '/contact', label: 'Contact' },
]

const legalLinks = [
  { to: '/legal/terms', label: 'Terms & Conditions' },
  { to: '/legal/marketplace-terms', label: 'Marketplace Terms' },
  { to: '/legal/cookie-policy', label: 'Cookie Policy' },
  { to: '/legal/health-disclaimer', label: 'Health Disclaimer' },
  { to: '/legal/ai-policy', label: 'AI Policy' },
  { to: '/legal/privacy-policy', label: 'Privacy Policy' },
  { to: '/imprint', label: 'Imprint' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-brand-purpledark text-white dark:bg-brand-night">
      <div
        className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-brand-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <Reveal className="container-page relative grid gap-x-8 gap-y-14 py-20 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <AnimatedLogo className="h-12" />
          <p className="mt-5 max-w-xs font-display text-lg leading-snug text-white/80">
            The operating system for <em className="italic text-brand-gold">holistic</em> performance.
          </p>
          <a
            href="mailto:hello@holoraperformance.com"
            className="mt-5 inline-block border-b border-brand-gold/40 pb-0.5 text-sm font-semibold text-brand-gold transition-colors hover:border-brand-gold"
          >
            hello@holoraperformance.com
          </a>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Site</h3>
          <ul className="mt-5 space-y-2.5">
            {siteLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/75 transition-colors hover:text-brand-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Legal</h3>
          <ul className="mt-5 space-y-2.5">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-sm text-white/75 transition-colors hover:text-brand-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">Offices</h3>
          <div className="mt-5 space-y-5 text-sm text-white/75">
            <div className="border-l-2 border-white/10 pl-4">
              <p className="font-semibold text-white">Cyprus Office</p>
              <p>Holora LTD</p>
              <p>Stratigou Timagia 17, PALMYRA COURT Office 202</p>
              <p>3101 Limassol, Cyprus</p>
            </div>
            <div className="border-l-2 border-white/10 pl-4">
              <p className="font-semibold text-white">Qatar Office</p>
              <p>Holora Performance LLC</p>
              <p>QFC Business Centre Office No. 4, QFC Tower 1</p>
              <p>West Bay, Doha, Qatar</p>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 sm:flex-row">
          <p>Designed and Developed by Holora Performance</p>
          <p>&copy; {year} Holora Performance. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  )
}
