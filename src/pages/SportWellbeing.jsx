import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import ImageReveal from '../components/motion/ImageReveal.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'
import { disciplines, disciplineCategories } from '../data/disciplines.js'

const categories = ['All', ...disciplineCategories]

const scheduling = [
  { title: 'Month & Day Views', body: 'Switch between a month view with dot indicators by event type and a day view with hourly slots for precise planning. See your whole month at a glance, then drill into any single day when it is time to lock in the details.' },
  { title: 'Auto-Synced Bookings', body: 'Bookings made through the app are tagged "AUTO" and appear read-only on your calendar automatically, so nothing gets double-booked. You always know at a glance which sessions came from the app versus ones you scheduled yourself.' },
  { title: 'Manual Appointments', body: 'Add appointments with type, client, date/time, location, notes and reminders in a simple modal — built for sessions booked outside the app. Every detail you need before a session is right there when you open it.' },
  { title: 'Google Calendar Sync', body: 'Two-way Google Calendar sync keeps everything in one place, so your Holora schedule and personal calendar never fall out of step. A calendar tile right on your TrainerConsole home page gives you a live view without opening a separate app.' },
]

const faqs = [
  { q: "What services do you offer?", a: "Holora Performance offers a genuinely wide slate of services built around one idea: performance should be trainable everywhere, not just at your closest gym. On the professional side, we provide consulting for gyms and trainers, formal certifications for coaches and studios, and fighter-led workshops that bring real MMA, boxing and combat-sports experience directly to trainers and members. For everyday athletes, there is our sports and health app, personal trainer workshops, masterclasses led by elite practitioners, and flexible sports memberships. All of this spans the full breadth of athletic disciplines we support — combat sports, team sports, athletics, swimming, strength & conditioning, endurance and nutrition — so whether you are training for a fight, a marathon, a match or simply a healthier lifestyle, there is a structured path for you. Crucially, every service is bookable in the way that suits you: online through the app, in person at a partner gym, or at home with a visiting trainer. That flexibility is deliberate — Holora is built as an operating system for holistic performance, not a single physical location, so your training, nutrition and recovery can travel with you." },
  { q: "What recovery services do you offer?", a: "Recovery is treated as a core pillar of performance at Holora, not an afterthought bolted onto training. Our recovery services centre on rehab-specific plans that are built alongside — not separately from — your training and nutrition program, so the exercises, load management and mobility work you do to recover actively support the goals you are training toward, rather than working against them. This integrated approach is designed to reduce injury risk before it happens and to support steady, long-term progress rather than short bursts followed by setbacks. Inside the app, this is reinforced through the Recovery & Wellbeing feature set, which focuses on holistic health optimisation and gives you clear health insights and reports so you can see how your body is actually responding to training load over time, not just guess. Because Recovery Science sits alongside Elite Athletic Training, Precision Nutrition and Longevity Optimisation as one of Holora's core pillars, recovery guidance is never generic — it is shaped by the same AI-plus-human-expertise model that drives the rest of the platform, connecting your readiness data to the trainers and programs that can act on it." },
  { q: "What does the app offer?", a: "The Holora app is built as a single, connected ecosystem rather than a collection of separate tools, unifying training, nutrition, recovery, analytics, community, events and commerce under one roof. On the training side you get the Global Gym's library of streamable workout classes across every sport and level, an AI-Powered Training system that builds personalised four-week plans and adapts them to your sleep, HRV, stress and recovery data, plus predictive performance and injury-risk forecasting. Nutrition Planning brings macro tracking, AI guidance, a barcode reader and shopping lists, while Recovery & Wellbeing delivers holistic health insights and reports. Progress Analytics tracks heart rate, workout intensity and calories and integrates with common wearables. T.A.Y.S. — Trainer At Your Service — acts as an AI co-pilot that connects you to verified human trainers whenever you need real expertise. Beyond training, you can discover and register for sport, fitness, dance and wellness Events, join Community chats, find training buddies and take on Challenges, browse the Shop for apparel and equipment, book Elite Coaches, ask questions through Q&A, and sync everything to a Training Calendar with meal-plan sync and PDF export. It genuinely is AI and human expertise working together, across every sport." },
  { q: "How much do services cost?", a: "Pricing at Holora works on two layers, because the platform combines a subscription membership with individually bookable services. For the membership itself, there is a genuinely free tier that gives you a profile, access to the global community, event discovery, a preview of Global Gym content and basic fitness and nutrition logging — a real way to start before paying anything. Elite unlocks the full platform: unlimited Global Gym training videos across every sport, level and discipline, the full Training System, Nutrition System, AI Performance & Longevity tools, Community & Growth features, and 30 Monthly Coins to spend on trainer questions, premium answers, challenges and tips — and it starts with a 7-day free trial so you can try it risk-free. Ultra sits above that with Advanced Performance Intelligence, Priority Access, Premium Ecosystem Access, Coaching Advantages, 80 Monthly Coins and an annual Holora Performance Pack. Separately, one-to-one services booked through Book Your Trainer — personal training, massage, nutrition consultations, physiotherapy, yoga, boxing sessions and multi-session bundles — are priced individually depending on the trainer, the city and the bundle size, with pricing shown in local currency before you confirm." },
  { q: "What platforms do you work with?", a: "Holora is designed to fit into the tools you already use rather than asking you to abandon them. The platform itself is available as both a web app and a mobile app, so you can log a workout from your phone at the gym and review your analytics from a laptop later the same day, with everything staying in sync. On the hardware side, Holora integrates with common wearables, letting heart rate, sleep and recovery data flow automatically into your Progress Analytics and AI Performance & Longevity tools instead of requiring manual entry. For trainers specifically, the TrainerConsoleCalendar offers two-way Google Calendar sync, so bookings made through the app and appointments added manually stay reflected accurately in the calendar tool a trainer already relies on day to day. Auto-synced bookings are clearly tagged so there is never confusion about which sessions originated in the app versus elsewhere. Together, this cross-platform approach means the data and scheduling that power your training plan, nutrition guidance and recovery insights are gathered with minimal friction, whichever device or calendar you happen to be using at the time." },
  { q: "What disciplines and categories can I train in?", a: "Holora is genuinely built for every sport, not just combat sports, even though our MMA and fighter-led heritage runs deep. On this page you can filter and search training content by category, including MMA, Muay Thai, Boxing, BJJ (Brazilian Jiu-Jitsu) and Kickboxing for combat athletes, Personal Training and Family Training for general fitness and household goals, and Nutrition for anyone whose priority is food and fuelling rather than a specific sport. Beyond these featured categories, our wider service and app offering spans team sports, athletics, swimming, strength & conditioning and endurance training, all guided by the same AI-plus-human-trainer model. Use the search box and category chips above to narrow disciplines by keyword — searching 'boxing', 'swimming' or 'strength' will surface the relevant training content instantly. Each discipline card links you toward trainers and programs suited to that specific pursuit, so a boxer, a swimmer and a parent looking for family sessions all get a path built around what they actually need, rather than a one-size-fits-all workout plan. If you don't see a discipline you're looking for, get in touch and our team will help match you directly with a trainer who covers it." },
  { q: "What is the TrainerConsoleCalendar and how does scheduling work?", a: "TrainerConsoleCalendar is the premium scheduling system built specifically for Holora trainers, designed to replace the usual patchwork of spreadsheets, texts and separate calendar apps with one clear view of a trainer's working week. A month view shows dot indicators by event type so a trainer can see busy and quiet periods at a glance, while switching to the day view breaks the schedule down into hourly slots for precise, session-by-session planning. Any booking made by a client through the app is automatically tagged 'AUTO' and appears as read-only, which prevents accidental edits or double-bookings on sessions that clients have already confirmed and paid for. For everything booked outside the app — a walk-in client, a gym referral, a one-off favour — trainers can add a manual appointment through a simple modal covering session type, client name, date and time, location, notes and reminders. Two-way Google Calendar sync then keeps the trainer's personal calendar and their Holora schedule permanently aligned, and a calendar tile sits right on the TrainerConsole home page so the day's schedule is visible the moment a trainer logs in, without digging through menus." },
  { q: "How do I book a session with a trainer?", a: "Booking a trainer through Holora happens through Book Your Trainer, or 'BYT', which is built directly into the app so the whole process — discovery to payment — happens in one place. You start by selecting the city you want to train in, from hubs including Doha, Dubai, Abu Dhabi, Berlin, London and Paris, with pricing shown in local currency. From there you can filter available trainers by specialty, ratings and bio, so you are matched on real qualifications and other clients' experience rather than guesswork. Once you've found the right trainer, you choose a date, time and location that suits you, then confirm the booking with secure payment inside the app. BYT covers a genuinely wide range of session types, including personal training, massage, nutrition consultations, physiotherapy, yoga and boxing, so you are not limited to a single style of session. If you know you'll want to train regularly with the same trainer, session bundles of 8, 12, 14 or 16 sessions are available, which is typically the most efficient way to commit to a program rather than booking one session at a time." },
  { q: "What's the difference between Elite and Ultra membership?", a: "Elite and Ultra are both full paid memberships, but Ultra is built for people who want the platform's most advanced tools and the most direct access to elite-level coaching. Elite already unlocks the full Global Gym — unlimited training videos across every sport, level and discipline with professional trainers worldwide — plus the complete Training System, Nutrition System, AI Performance & Longevity tools, Community & Growth features, and 30 Monthly Coins each month to ask trainers questions, unlock premium answers, enter premium challenges, access exclusive content and tip trainers. It also comes with a 7-day free trial. Ultra includes everything in Elite and layers on Advanced Performance Intelligence for deeper AI optimisation, more advanced recovery and readiness tracking, and higher-level performance insights, alongside Priority Access, Premium Ecosystem Access and Coaching Advantages. Ultra members also receive 80 Monthly Coins instead of 30, an annual Holora Performance Pack including a shirt, water bottle and training towel, and access to masterclasses training alongside professional UFC fighters, boxers and elite athletes — a genuinely distinctive benefit for anyone serious about training at that level. You can move between Elite and Ultra at any time from Account > Upgrade Membership." },
  { q: "Do you offer family training options?", a: "Yes — Family and Family Training are dedicated categories within our discipline library, reflecting the fact that Holora is built for households and communities, not just individual athletes. You can filter directly by 'Family' or 'Family Training' on this page to surface sessions and programs designed around training together rather than solo, which suits parents looking to build activity habits with their children or groups who want to move as a unit rather than split into separate classes. Family-oriented training sits alongside our broader service model, meaning it can be booked the same flexible ways as everything else Holora offers — online through the app, in person at a partner gym, or at home with a visiting trainer — so you can choose whatever setting actually works for your household's schedule. Because family sessions are delivered by the same network of professional trainers who cover our combat sports, team sports and general fitness offerings, the quality and structure is consistent with the rest of the platform; it is simply framed around a group and age range rather than an individual competitive goal. If you have a specific family training need, get in touch and our team can help match you with the right trainer directly." },
  { q: "What is the MMA-specific offering, and what is Fight Club access?", a: "MMA and combat sports sit at the heart of Holora's DNA, and the platform reflects that with a dedicated MMA offering built around real fighter expertise rather than generic combat-inspired fitness content. Within the app, this includes fighter-led workshops for both trainers and members, giving you direct access to training methods developed by people who have actually competed at a high level, plus a technique library covering more than 200 combat discipline techniques spanning striking and grappling disciplines like Muay Thai, Boxing, BJJ and Kickboxing. Fight Club access sits alongside this as part of the same combat-focused offering, giving members a more community-driven, competitive way to engage with the material rather than training in isolation. This combat-sports depth is also what underpins HTM, our studio licensing arm, which standardises fighter-created programs into certified class formats that gyms and studios can license and run themselves, complete with trainer certifications and recertification audits — so the same fighter-built knowledge that powers the app also reaches physical studios worldwide. If MMA and combat sports are your focus, filtering by MMA, Muay Thai, Boxing, BJJ or Kickboxing on this page is the fastest way to find the right training content and trainers." },
  { q: "What is HTM and how does studio licensing work?", a: "HTM is Holora's studio licensing arm, built for gym and studio owners who want to bring authentic, fighter-created training programs into their own physical space rather than building a combat-sports curriculum from scratch. In practice, HTM takes programs originally developed by professional fighters and standardises them into certified class formats that a studio can license and deliver consistently, session after session, trainer after trainer. Studios access this through licensing subscriptions, and the trainers who deliver the classes go through formal trainer certifications so quality stays consistent with the standard the program was built to. Because training methods evolve and certifications shouldn't be a one-time formality, HTM also includes recertification and audits, keeping licensed trainers and studios aligned with the current version of each program over time. A distinctive part of the model is that the professional fighters whose programs are licensed receive royalties, meaning studios are not simply borrowing a name but genuinely compensating the athletes behind the content they are delivering. For gym owners and trainers interested in offering certified, fighter-led classes under their own roof, HTM is the route into that — get in touch through Contact and our team can walk you through licensing options." },
  { q: "Can I train in-gym, at home, or online?", a: "Yes, and that flexibility is intentional — Holora is built so training fits your life rather than requiring you to fit your life around a single gym location. Our personal trainer workshops, masterclasses and sports memberships, along with individual sessions booked through Book Your Trainer, are all bookable online through the app, in person at a partner gym, or at home with a trainer who comes to you. If you prefer to train entirely on your own schedule without booking a live session at all, the Global Gym gives you a library of streamable workout classes covering every sport, level and discipline, available whenever you want it through the web or mobile app. For a more guided, adaptive approach, AI-Powered Training builds personalised four-week workout plans that adjust to your sleep, HRV, stress and recovery data, so the plan itself flexes around your life rather than staying static regardless of how you're actually recovering. In short, whether you want the accountability of an in-person session, the convenience of at-home coaching, or the total freedom of an on-demand video library, Holora's model is designed to support all three without forcing a single format on you." },
]

export default function SportWellbeing() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return disciplines.filter((d) => {
      const matchesCategory = activeCategory === 'All' || d.category === activeCategory
      if (!matchesCategory) return false
      if (!q) return true
      const haystack = `${d.label} ${d.note} ${d.category} ${d.keywords}`.toLowerCase()
      return haystack.includes(q)
    })
  }, [activeCategory, query])

  const hasQuery = query.trim().length > 0

  return (
    <>
      <PageHero
        eyebrow="Sport & Well-Being"
        title="Every sport. Every discipline. One place to train."
        subtitle="A premium scheduling system for trainers, combined with fighter-led programs across the full spectrum of athletic training — combat sports, team sports, athletics, swimming, strength, endurance and nutrition."
      />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Browse by Discipline" title="Find training in your discipline" index={0} />

          <Reveal className="mt-8">
            <label htmlFor="discipline-search" className="sr-only">
              Search disciplines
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
                id="discipline-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search disciplines — e.g. boxing, swimming, nutrition..."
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

          <Reveal delay={0.05} className="mt-6 flex flex-wrap gap-3">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActiveCategory(c)}
                aria-pressed={activeCategory === c}
                className={`rounded-full border px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
                  activeCategory === c
                    ? 'border-brand-purple bg-brand-purple text-white dark:border-brand-gold dark:bg-brand-gold dark:text-brand-purpledark'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-brand-purple hover:text-brand-purple dark:border-white/20 dark:bg-white/5 dark:text-white/70 dark:hover:border-brand-gold dark:hover:text-brand-gold'
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <p className="mt-6 text-sm text-slate-500 dark:text-white/50">
            {filtered.length === 0 ? (
              <>No disciplines match your search just yet — try a different term or category.</>
            ) : (
              <>
                Showing <span className="font-semibold text-brand-purple dark:text-brand-gold">{filtered.length}</span>{' '}
                of {disciplines.length} disciplines
                {activeCategory !== 'All' && (
                  <>
                    {' '}
                    in <span className="font-semibold text-brand-purple dark:text-brand-gold">{activeCategory}</span>
                  </>
                )}
                {hasQuery && (
                  <>
                    {' '}
                    matching "<span className="font-semibold text-brand-purple dark:text-brand-gold">{query}</span>"
                  </>
                )}
                {' '}— connect with a trainer through the app or get in touch and we'll match you directly.
              </>
            )}
          </p>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center dark:border-white/15">
              <p className="font-display text-lg font-semibold text-brand-purple dark:text-white">No matches found</p>
              <p className="mt-2 text-sm text-slate-500 dark:text-white/60">
                We couldn't find a discipline for "{query}". Try "boxing", "swimming", "strength" or clear the search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActiveCategory('All')
                }}
                className="btn-purple mt-6"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          ) : (
            <StaggerGrid className="drag-row mt-10 -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
              {filtered.map((d, i) => (
                <StaggerItem
                  as="figure"
                  key={d.slug}
                  className={`group relative w-72 flex-shrink-0 snap-start overflow-hidden rounded-[1.75rem] shadow-lg sm:w-80 ${
                    i % 2 === 1 ? 'sm:mt-6' : ''
                  }`}
                >
                  <div className="aspect-[4/5] overflow-hidden rounded-[1.75rem]">
                    <ImageReveal
                      src={d.image}
                      alt={`${d.label} training session with Holora Performance`}
                      direction={i % 2 === 1 ? 'right' : 'left'}
                      wrapperClassName="h-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-purpledark/90 via-brand-purpledark/5 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5">
                    <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em] text-brand-gold">{d.category}</span>
                    <p className="mt-1 font-display text-xl font-semibold text-white">{d.label}</p>
                    <p className="mt-1 text-xs text-white/75">{d.note}</p>
                  </figcaption>
                </StaggerItem>
              ))}
            </StaggerGrid>
          )}
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="TrainerConsoleCalendar" title="A premium scheduling system for trainers" index={1} />
          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {scheduling.map((s) => (
              <StaggerItem key={s.title} className="card">
                <h3 className="font-display font-bold text-brand-purple dark:text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-white/70">{s.body}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={2} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CTABanner
        title="Let's turn your goals into reality"
        subtitle="Get in contact with us and we'll help you build your plan."
        ctaLabel="Get In Contact"
        to="/contact"
      />
    </>
  )
}
