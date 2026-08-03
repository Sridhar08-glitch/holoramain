import PageHero from '../components/PageHero.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

export default function Imprint() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Imprint" subtitle="Company and legal entity information." simple />

      <section className="bg-white py-16 dark:bg-brand-night sm:py-20">
        <div className="container-page max-w-4xl">
          <StaggerGrid className="grid gap-8 sm:grid-cols-2">
            <StaggerItem className="card">
              <h2 className="font-display text-xl font-bold text-brand-purple dark:text-white">Cyprus Office</h2>
              <div className="mt-4 space-y-1 text-slate-600 dark:text-white/70">
                <p className="font-semibold text-slate-900 dark:text-white">Holora LTD</p>
                <p>Stratigou Timagia 17</p>
                <p>PALMYRA COURT, Office 202</p>
                <p>3101 Limassol, Cyprus</p>
              </div>
            </StaggerItem>

            <StaggerItem className="card">
              <h2 className="font-display text-xl font-bold text-brand-purple dark:text-white">Qatar Office</h2>
              <div className="mt-4 space-y-1 text-slate-600 dark:text-white/70">
                <p className="font-semibold text-slate-900 dark:text-white">Holora Performance LLC</p>
                <p>QFC Business Centre, Office No. 4</p>
                <p>QFC Tower 1, West Bay</p>
                <p>Doha, Qatar</p>
              </div>
            </StaggerItem>
          </StaggerGrid>

          <Reveal delay={0.1} className="card mt-8">
            <h2 className="font-display text-xl font-bold text-brand-purple dark:text-white">Contact</h2>
            <p className="mt-3 text-slate-600 dark:text-white/70">
              For all general, legal and business inquiries, please contact us at{' '}
              <a href="mailto:hello@holoraperformance.com" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
                hello@holoraperformance.com
              </a>
              .
            </p>
          </Reveal>

          <p className="mt-8 text-sm text-slate-500 dark:text-white/50">
            Copyright &copy; {new Date().getFullYear()} Holora Performance. All Rights Reserved.
          </p>
        </div>
      </section>
    </>
  )
}
