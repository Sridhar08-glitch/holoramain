import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import BentoImageTile from '../components/BentoImageTile.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const events = [
  { name: 'Olympic & Paralympic Winter Games', location: 'Milano Cortina, Italy', date: 'Feb 2026' },
  { name: 'FIFA World Cup 2026', location: 'USA · Mexico · Canada', date: 'Jun–Jul 2026' },
  { name: 'UFC Fight Night', location: 'Various Locations', date: 'Ongoing 2026' },
  { name: 'UFC 329', location: 'Las Vegas, USA', date: '2026' },
  { name: 'UFC 330', location: 'Las Vegas, USA', date: '2026' },
  { name: 'Wimbledon 2026', location: 'London, UK', date: 'Jul 2026' },
  { name: 'Commonwealth Games', location: 'Glasgow, Scotland', date: '2026' },
  { name: 'FIBA Basketball World Cup 2027', location: 'Qatar', date: '2027' },
  { name: 'Berlin Marathon', location: 'Berlin, Germany', date: 'Sep 2026' },
  { name: 'Dakar Youth Olympic Games', location: 'Dakar, Senegal', date: '2026' },
  { name: 'Formula 1 Qatar Grand Prix', location: 'Lusail, Qatar', date: '2026' },
  { name: 'MotoGP Qatar', location: 'Lusail, Qatar', date: '2026' },
]

const detailFields = ['When', 'How & What', 'Where (in-person / online / hybrid)', 'Cost', 'Age Restrictions', 'Important Notes', 'Participation Type']

// Bento-with-photography tiles grouping the real calendar entries above by
// discipline, paired with real Holora photography — the note lines reuse
// the exact event names from the `events` array.
const eventGallery = [
  {
    title: 'Combat Sports',
    note: 'UFC Fight Night · UFC 329 · UFC 330',
    image: '/assets/trainer-mia-mma.jpg',
    direction: 'left',
  },
  {
    title: 'World Championships',
    note: 'FIFA World Cup 2026 · FIBA Basketball World Cup 2027 · Wimbledon 2026',
    image: '/assets/group-training.jpg',
    direction: 'right',
  },
  {
    title: 'Olympic & Multi-Sport Games',
    note: 'Olympic & Paralympic Winter Games · Commonwealth Games · Dakar Youth Olympic Games',
    image: '/assets/sport-functional-fitness.jpg',
    direction: 'left',
  },
  {
    title: 'Motorsport & Endurance',
    note: 'Formula 1 Qatar Grand Prix · MotoGP Qatar · Berlin Marathon',
    image: '/assets/sport-trx.jpg',
    direction: 'right',
  },
]

const bentoSpan = (i) => {
  if (i === 0) return 'sm:col-span-2 lg:row-span-2'
  return ''
}

export default function Events() {
  return (
    <>
      <PageHero
        eyebrow="Events"
        title="International Events"
        subtitle="A maintained calendar of major global sport, fitness and wellness events — near you, or online."
      />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Global Calendar" title="Discover events near you and online" index={0} />
          <p className="mt-4 text-sm text-slate-500 dark:text-white/50">Drag to scroll through the full calendar →</p>

          <StaggerGrid className="drag-row mt-8 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
            {events.map((event, i) => (
              <StaggerItem
                key={event.name}
                className={`group relative flex w-72 flex-shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-purple/30 hover:shadow-xl dark:border-white/10 dark:bg-brand-nightsoft dark:shadow-none dark:hover:border-brand-gold/40 ${
                  i % 3 === 1 ? 'sm:mt-6' : ''
                }`}
              >
                <span className="eyebrow-onlight">{event.date}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-brand-purple dark:text-white">{event.name}</h3>
                <p className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-white/70">
                  <svg className="h-4 w-4 flex-shrink-0 text-brand-purple dark:text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {event.location}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="By Discipline"
            title="One calendar, every discipline"
            subtitle="A closer look at the kinds of events already on the Holora calendar, grouped by discipline."
            index={1}
          />
          <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eventGallery.map((tile, i) => (
              <StaggerItem key={tile.title} className={bentoSpan(i)}>
                <BentoImageTile
                  src={tile.image}
                  alt={`${tile.title} — events on the Holora global calendar`}
                  label={tile.title}
                  note={tile.note}
                  direction={tile.direction}
                  className="aspect-[4/5] lg:aspect-auto"
                />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal className="max-w-[46ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                03
              </span>
              <p className="eyebrow-onlight">Get Involved</p>
            </div>
            <TextReveal
              as="h2"
              text="Post your own events to share with the community"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl"
            />
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-white/70">
              Discover sports, fitness, dance, health, nutrition and wellness events — local or
              virtual — or submit your own event to the public calendar.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="card">
            <h3 className="font-display font-bold text-brand-purple dark:text-white">Every event listing includes</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-white/70">
              {detailFields.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-brand-purple dark:text-brand-gold">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CTABanner
        title="Promote your event with us"
        subtitle="Reach a global community of athletes, trainers and wellness enthusiasts. Log in to your Holora account to submit an event for review."
        ctaLabel="Submit An Event"
        to="/events/apply"
      />
    </>
  )
}
