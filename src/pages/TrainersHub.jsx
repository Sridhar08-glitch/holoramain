import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'
import TrainerShowcase, { trainers } from '../components/TrainerShowcase.jsx'
import { useNearbyTrainers } from '../lib/trainers.js'
import { regionLabel } from '../lib/geo.js'

const featureGrid = [
  { title: 'Training Plans', description: "Build personalized training plans that factor in each client's allergies, age, weight and goals, not a generic template. Every plan lives inside the app, ready to update as your client progresses." },
  { title: 'Progress Analytics', description: 'A full analytics dashboard tracks every client\'s session history and progress over time, giving you a real data layer for coaching decisions. Spot what is working and adjust programs before plateaus happen.' },
  { title: 'Nutrition Planning', description: 'Build and deliver nutrition plans directly through the app, backed by macro tracking your clients can follow day to day. No separate spreadsheets — everything stays connected to their training plan.' },
  { title: 'Training Calendar', description: 'Manage your schedule with TrainerConsoleCalendar — a month view with dot indicators by event type, plus an hourly day view for precise planning. Bookings made through the app sync automatically.' },
  { title: 'Members', description: 'Booking and community creation tools built for trainers, so you can manage client sessions and grow your own group around them. Turn one-off bookings into an ongoing, engaged community.' },
  { title: 'Fight Club Access', description: 'MMA, Boxing, BJJ, Muay Thai and Kickboxing content, drawn from a library of 200+ combat discipline techniques. Share fighter-led methodology with your members and clients directly through the app.' },
]

const included = [
  'Work globally',
  'Host video content in the library',
  'Progress analytics dashboard',
  '200+ combat discipline techniques',
  'Professional coach bookings',
  'Premium recovery protocols',
  'International sport events',
]

const monetization = [
  '1:1 & group coaching sessions',
  'Custom coaching packages',
  'Monthly trainer subscription plans',
  'Studio video coin unlocks',
  'Live video sessions',
  'Direct Stripe payouts',
  'Business tools & earnings analytics',
]

const faqs = [
  { q: 'How do I join the Trainer Ecosystem?', a: "Joining starts with registering as a Holora trainer, which opens the door to the wider Trainer Network built for licensed fitness trainers, coaches, dance instructors, nutritionists, physiotherapists and other health professionals. Once you are in, you become part of the Holora Network rather than a standalone listing — you can share your expertise through community Q&A, get booked for training, meditation or rehab sessions with members locally or globally, and plug into a positive, global health community built around real practitioners. From there, your profile becomes a working hub: you can host video content in the library, publish training and nutrition plans, and open your calendar to bookings, all inside one connected system rather than juggling separate tools for scheduling, payments and content. You can start the process directly through the Trainer Register button on this page, or reach the team at hello@holoraperformance.com if you have questions before signing up. Either way, the goal is the same — turning the knowledge you have already built through years of coaching into a global, scalable practice, rather than one limited to whoever happens to walk into your local gym." },
  { q: 'Who is the Trainers Hub actually built for?', a: 'The Trainers Hub is built specifically for licensed fitness trainers, coaches, dance instructors, nutritionists, physiotherapists and other health professionals — practitioners with real, verifiable expertise rather than casual enthusiasts. This focus matters because everything the platform is structured around, from progress analytics to premium recovery protocols, assumes a working professional standard behind every plan and every session delivered to a client. If you already coach strength and conditioning, teach dance, guide nutrition, manage physiotherapy caseloads, or run a Fight Club discipline such as MMA, Boxing, BJJ, Muay Thai or Kickboxing, your existing skill set maps directly onto the tools available here. The platform is deliberately global in framing — the ambition is to help you turn your knowledge into global impact, not just to digitise a local client book. That means the trainers who get the most out of it are those ready to work beyond a single studio or city, whether that is hosting video content for a worldwide audience, taking bookings from members abroad, or contributing to a shared technique library alongside other verified professionals. If that describes your practice, the Trainers Hub is designed around you.' },
  { q: 'What can I actually do or host as a trainer on Holora?', a: "As a trainer, you get a genuinely wide set of tools rather than a single booking page. You can build personalized training plans that factor in a client's allergies, age, weight and goals instead of handing out a generic template, and pair those plans with a full progress analytics dashboard that tracks every client's session history over time so you can adjust before a plateau sets in. Nutrition planning lets you deliver macro-backed nutrition plans directly through the app, connected to the same client's training plan rather than living in a separate spreadsheet. Your schedule runs through the Training Calendar — TrainerConsoleCalendar — with a month view showing dot indicators by event type and an hourly day view for precise planning, with bookings made through the app syncing automatically. The Members feature combines booking with community-building tools, so you can manage individual client sessions while growing an engaged group around your work. And if your background is in combat sports, Fight Club Access gives you a library of 200+ combat discipline techniques across MMA, Boxing, BJJ, Muay Thai and Kickboxing to draw on and share." },
  { q: 'How does the Training Calendar and scheduling work for trainers?', a: "Scheduling runs through TrainerConsoleCalendar, the calendar system built into the Trainers Hub specifically to keep bookings, appointments and availability in one place instead of scattered across texts, spreadsheets and separate apps. A month view uses dot indicators by event type so you can see busy and quiet stretches at a glance, and switching to the day view breaks your schedule into hourly slots for precise, session-by-session planning. Bookings made through the app by members sync automatically into your calendar, so a client booking a session through Book Your Trainer shows up without you having to enter it manually or cross-check two systems. This matters most once you are working across time zones and cities — a trainer taking bookings from Doha, Dubai, Berlin or London needs one reliable source of truth for their week, not several. The calendar sits alongside your Progress Analytics dashboard and Training Plans, so scheduling, client history and program delivery all stay connected rather than living in disconnected corners of your workflow. It is built to remove the administrative overhead of running a growing, global client base." },
  { q: 'How do trainers actually monetize their expertise on Holora?', a: 'Monetization on Holora is built around several income streams rather than one flat rate, so a trainer earns from the platform in ways that reflect how they actually work. Pro-rata watch engagement rewards you when members watch the video content you have uploaded to the Global Gym, meaning a well-produced technique breakdown keeps generating value long after you filmed it. You can also sell custom training and nutrition plans, run live or online sessions, and take on 1:1 coaching booked directly by members. Paid community Q&A, transacted through platform coins, lets you monetize the expertise you share when members ask you questions directly, turning knowledge-sharing into a revenue line rather than unpaid support. On top of these member-facing streams, you get business tools and analytics to track how each stream is performing, so you can see whether video uploads, coaching or Q&A is driving the most value for your time. Together, this turns your professional knowledge into what Holora describes as a scalable digital asset — work you do once, such as filming a technique video, can keep earning as more members discover and watch it.' },
  { q: 'How do members find and book me through BYT?', a: 'Members find and book trainers through Book Your Trainer, or BYT, the booking flow built directly into the Holora app. A member starts by selecting the city they want to train in — hubs include Doha, Dubai, Abu Dhabi, Berlin, London and Paris, with pricing shown in local currency so there is no confusion over cost. From there, they filter available trainers by specialty, ratings and bio, meaning your profile is discovered on the strength of your actual qualifications and other clients\' feedback rather than by chance. Once a member has found the right trainer, they choose a date, time and location, then confirm everything with secure payment inside the app — no separate invoicing or off-platform payment chasing required on your end. Because this flow is standardized across every trainer on the platform, your listing competes on the same clear terms as everyone else\'s: specialty, ratings and bio quality genuinely matter. It is worth keeping your bio, specialty tags and client ratings current, since these are the exact filters members use to decide who to book.' },
  { q: 'What is the Events Platform, and what can I host through it?', a: "The Events Platform is built around a simple idea — build, share and grow your community — and gives trainers a direct route to organizing and promoting their own events rather than relying solely on word of mouth. You can create workshops, seminars, training camps, competitions, online masterclasses and local meetups, covering everything from a single evening seminar to a multi-day training camp. Events can be run free or paid, depending on what suits your goals, whether that is building an audience from scratch or generating direct revenue from a masterclass. The core benefits are global visibility, since your event is promoted to Holora's wider community rather than just your existing local contacts, along with community growth, brand building and direct audience access — you are reaching people who have already opted into fitness, wellness and sport content, not a cold audience. For a trainer looking to expand beyond one-to-one sessions, the Events Platform is often the fastest way to reach a larger group at once, test a new program format, or introduce yourself to members in a city you have not worked in before." },
  { q: 'What is HTM, and how does studio licensing and certification work?', a: 'HTM is Holora\'s studio licensing arm, and it exists to standardize fighter-created programs into certified class formats that gyms and studios can license and deliver consistently. In practice, this means a training methodology originally developed by a professional fighter is turned into a structured, repeatable class format rather than staying as informal knowledge passed along inconsistently from trainer to trainer. Studios that want to run these classes access them through licensing subscriptions, and the trainers who deliver them go through formal trainer certifications, so the standard of delivery matches what the program was actually designed to achieve. Because methods and best practices evolve, HTM also builds in recertification and audits, keeping certified trainers and licensed studios aligned with the current version of each program rather than a version that may be years out of date. A distinctive part of the model is that the professional fighters whose programs are licensed receive royalties, meaning the arrangement compensates the athletes behind the content rather than simply borrowing their name. For trainers and studio owners wanting authentic, fighter-built programming under their own roof, HTM is the route in.' },
  { q: 'What are the core benefits of becoming a Holora trainer?', a: "Becoming a Holora trainer builds you a professional knowledge portfolio and a scalable digital asset for your career — content and plans you create once, such as an uploaded video or a structured training program, keep working for you rather than disappearing after a single session. You also gain a real data layer for coaching decisions, since the progress analytics dashboard tracks every client's session history over time, letting you spot what is working and adjust before a plateau rather than relying on memory or guesswork. Because plans and programs live inside one connected system, you can deliver them at scale — the same structured plan can serve one client or many, without rebuilding it from scratch each time. Recovery planning is folded into this too, giving you the tools for smarter coaching decisions and helping reduce injury risk across your client base. Combined with global visibility through Events, monetization through video uploads, coaching and paid Q&A, and international bookings through BYT, the overall shift is from being a trainer tied to one location to being a professional whose expertise and programs can reach members anywhere in the world." },
  { q: 'What do I get access to as soon as I join?', a: 'Once you join, the "What\'s Included" package covers the practical foundations you need to start working globally from day one. You can host video content directly in the library, giving your technique breakdowns and programs a permanent home members can discover and rewatch. A progress analytics dashboard is included from the start, so you are tracking client outcomes rather than working blind, and you get access to the 200+ combat discipline technique library if your specialty touches Fight Club disciplines like MMA, Boxing, BJJ, Muay Thai or Kickboxing. Professional coach bookings and premium recovery protocols are built in as well, meaning both the client-facing session flow and the recovery guidance you can offer are already structured for you rather than something you have to design from scratch. You also get visibility into international sport events happening across the Holora network. Together, this is designed to function as a professional knowledge portfolio and a scalable digital asset for your career — the tools you use on day one are the same tools that let your work compound and reach a global audience over time.' },
  { q: 'Can I host Fight Club and combat sports content specifically?', a: "Yes — Fight Club Access is one of the core features built into the Trainers Hub, giving trainers with a combat sports background a dedicated way to teach and share their discipline. It draws on a library of 200+ combat discipline techniques spanning MMA, Boxing, BJJ (Brazilian Jiu-Jitsu), Muay Thai and Kickboxing, so you can both contribute your own technique breakdowns and reference the wider library when building programs for members. This combat sports focus also connects directly to HTM, Holora's studio licensing arm, which takes fighter-created programs and standardizes them into certified class formats that studios can license, with trainer certifications and recertification audits keeping delivery consistent, and royalties paid back to the fighters whose programs are used. If your coaching background is in a combat discipline, Fight Club Access and HTM together give you two connected paths — sharing technique content directly with members through the app, and, for those with a proven methodology, formalizing that program into a certified format studios worldwide can license and deliver under your name." },
]

export default function TrainersHub() {
  const [query, setQuery] = useState('')
  const [specialty, setSpecialty] = useState('All')
  const nearby = useNearbyTrainers()

  // Real trainers near the visitor's detected region take priority when
  // any exist (see lib/trainers.js — only trainers with a real profile
  // photo are included). Otherwise this falls back to the curated static
  // roster so the section never shows an empty/broken state before the
  // trainer network has real coverage in a given country.
  const rosterTrainers = nearby.trainers.length > 0 ? nearby.trainers : trainers
  const isLiveRoster = nearby.trainers.length > 0
  const nearbyRegionName = regionLabel(nearby.country)

  const specialties = useMemo(() => ['All', ...new Set(rosterTrainers.map((t) => t.specialty))], [rosterTrainers])

  const filteredTrainers = useMemo(() => {
    const q = query.trim().toLowerCase()
    return rosterTrainers.filter((t) => {
      const matchesSpecialty = specialty === 'All' || t.specialty === specialty
      if (!matchesSpecialty) return false
      if (!q) return true
      return `${t.name} ${t.specialty}`.toLowerCase().includes(q)
    })
  }, [rosterTrainers, query, specialty])

  return (
    <>
      <PageHero
        eyebrow="AI-Powered Training"
        title="Trainers Hub"
        subtitle="Turn your knowledge into global impact. Built for licensed fitness trainers, coaches, dance instructors, nutritionists, physiotherapists and health professionals."
        image="/assets/trainer-luciana.jpg"
        imageAlt="A Holora Performance personal trainer leading a group class"
      >
        <div className="mt-8">
          <MagneticButton as="a" href="mailto:hello@holoraperformance.com" className="btn-gold">
            <span>Join the Trainer Ecosystem</span>
          </MagneticButton>
        </div>
      </PageHero>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Meet The Trainers"
            title="The faces behind the Holora network"
            subtitle={
              isLiveRoster && nearbyRegionName
                ? `Trainers near you in ${nearbyRegionName} — search, filter by specialty, or drag to explore.`
                : 'A first look at the coaches, fighters and instructors already shaping the ecosystem — search, filter by specialty, or drag to explore.'
            }
            index={0}
          />

          <Reveal className="mt-8">
            <label htmlFor="trainer-search" className="sr-only">
              Search trainers
            </label>
            <div className="relative max-w-lg">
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
                id="trainer-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search trainers by name or specialty..."
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </Reveal>

          <Reveal delay={0.05} className="mt-5 flex flex-wrap gap-3">
            {specialties.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpecialty(s)}
                aria-pressed={specialty === s}
                className={`rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                  specialty === s
                    ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-brand-purple hover:text-brand-purple dark:border-white/20 dark:bg-white/5 dark:text-white/70 dark:hover:border-brand-gold dark:hover:text-brand-gold'
                }`}
              >
                {s}
              </button>
            ))}
          </Reveal>

          <p className="mt-5 text-sm text-slate-500 dark:text-white/50">
            Showing <span className="font-semibold text-brand-purple dark:text-brand-gold">{filteredTrainers.length}</span> of{' '}
            {rosterTrainers.length} trainers
            {isLiveRoster && nearbyRegionName && <span> near {nearbyRegionName}</span>}
          </p>

          <div className="mt-8">
            <TrainerShowcase trainers={filteredTrainers} />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Trainer Ecosystem" title="Everything you need to teach globally" index={1} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featureGrid.map((f, i) => (
              <StaggerItem key={f.title}>
                <FeatureCard title={f.title} description={f.description} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
          <Reveal delay={0.1}>
            <p className="mt-10 max-w-[62ch] leading-relaxed text-slate-600 dark:text-white/70">
              Join the Holora Network, get booked for training, meditation or rehab sessions
              locally or globally, join a positive global health community, and promote your
              events to a worldwide audience.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-brand-purple text-white">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal className="max-w-[42ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-white/25">
                03
              </span>
              <p className="eyebrow">What's Included</p>
            </div>
            <TextReveal
              as="h2"
              text="A professional knowledge portfolio"
              className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl"
            />
            <p className="mt-4 leading-relaxed text-white/75">
              This becomes a professional knowledge portfolio and a scalable digital asset for
              your career.
            </p>
          </Reveal>
          <Reveal delay={0.1} as="ul" className="space-y-3">
            {included.map((item, i) => (
              <li key={item} className="flex items-start gap-3">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-gold text-xs font-bold text-brand-purpledark">
                  {i + 1}
                </span>
                <span className="pt-0.5 text-white/90">{item}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Monetization" title="How trainers earn on Holora" index={3} />
          <StaggerGrid className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {monetization.map((m) => (
              <StaggerItem
                key={m}
                className="rounded-xl border border-slate-200 bg-white p-5 text-sm font-semibold text-brand-purple transition-all hover:-translate-y-1 hover:border-brand-gold/50 hover:shadow-md dark:border-white/10 dark:bg-brand-night dark:text-white"
              >
                {m}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="max-w-[46ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                05
              </span>
              <p className="eyebrow-onlight">Events Platform</p>
            </div>
            <TextReveal
              as="h2"
              text="Build, share, and grow your community"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl"
            />
            <p className="mt-4 leading-relaxed text-slate-600 dark:text-white/70">
              Create workshops, seminars, training camps, competitions, online masterclasses and
              local meetups. Reach global visibility, run free or paid events, and grow your
              brand with direct audience access.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="card">
            <h3 className="font-display font-bold text-brand-purple dark:text-white">Trainer Benefits</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-white/70">
              <li>A professional knowledge portfolio</li>
              <li>A real data layer for coaching decisions</li>
              <li>Programs delivered at scale</li>
              <li>Recovery planning for smarter coaching and injury reduction</li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={4} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow="Work Globally"
        title="Ready to join the Trainer Ecosystem?"
        subtitle="Share your expertise with a worldwide community of members."
        ctaLabel="Trainer Register"
        to="/trainer-register"
      />
    </>
  )
}
