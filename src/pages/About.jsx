import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import EmbraceTrack from '../components/EmbraceTrack.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const appModules = [
  { title: 'Global Gym', description: 'Streamable workout classes across every sport, level and discipline, taught by professional trainers from around the world. Train wherever you are, on a schedule that fits your life.' },
  { title: 'Nutrition', description: 'Macro tracking, AI recipe recommendations and meal planning that adapt to your goals. Log meals with a barcode reader and get a smart shopping list built from your plan.' },
  { title: 'Shop', description: 'Sportswear, gear, merch, equipment and supplements, all available without leaving the app. Everything you need to train is one tap from your plan.' },
  { title: 'Analytics', description: 'Performance analytics covering heart rate, workout intensity, calories and session-by-session progress. See what is actually changing, not just a stream of raw numbers.' },
  { title: 'NextGen', description: 'Kids and family-focused training experiences built for every generation to move together, from prenatal-friendly sessions to youth-focused programs.' },
  { title: 'Recovery', description: 'Customizable recovery programs adapted to your goals and injuries, built alongside your training plan rather than as an afterthought. Rehab-specific protocols support long-term progress.' },
  { title: 'Fight Club', description: 'Combat sports training built around real fighter methodology, spanning MMA, Boxing, BJJ, Muay Thai and Kickboxing, taught by the professionals who use these techniques themselves.' },
]

// The four pillars below are the real, currently-built systems in the
// backend (fitness/contextual_ai, fitness/wearable_connections, trainer,
// studio), not placeholder marketing copy.
const corePillars = [
  {
    title: 'Intelligent AI',
    description:
      "Analyzes training, nutrition, macros, hydration, recovery and sleep to build a complete picture — then predicts fatigue, injury risk, burnout and readiness before they happen, and explains what to do next.",
  },
  {
    title: 'Global Trainer Network',
    description:
      'Connects members with qualified professionals worldwide. Trainers see real client history — training, nutrition, recovery and progress — to build genuinely personalized plans.',
  },
  {
    title: 'HTM Studio Licensing',
    description:
      'Standardizes fighter-created programs into certified class formats for studios: licensing subscriptions, trainer certification, recertification and audits, and fighter royalties.',
  },
  {
    title: 'App Capabilities',
    description:
      'Performance analytics, native wearable sync, heart-rate and intensity tracking, AI recipe recommendations, and recovery programs adapted to your goals and injuries.',
  },
]

// Grounded in what actually exists in the codebase: the multi-domain
// ecosystem, the real-time physiology signal engine behind the AI
// suggestions, and the native wearable adapters — not invented claims.
const differentiators = [
  {
    title: 'One ecosystem, not one app',
    description:
      'Training, nutrition, recovery, community, commerce, trainer booking and events live in a single connected system instead of five separate apps.',
  },
  {
    title: 'AI that explains, not just displays',
    description:
      'A real-time signal engine — heart rate, HRV, respiratory rate, load, power, cadence, symmetry, temperature and more — feeds five predictive models: recovery, fatigue, injury risk, burnout and readiness.',
  },
  {
    title: 'Works with the wearable you already own',
    description:
      'Native sync with Apple, Fitbit, Garmin, Huawei, Oura, Polar, Samsung, Suunto and Whoop, so your existing data flows in from day one.',
  },
  {
    title: 'Real trainers, real client history',
    description:
      'The Global Trainer Network gives professionals worldwide visibility into training history, nutrition and recovery — not just a name and a star rating.',
  },
]

// Every number here is a real, countable fact from the backend (locale
// files, wearable adapters, prediction models, connected Django apps) —
// no invented user-count or engagement metrics.
const stats = [
  { value: '67', label: 'Languages supported' },
  { value: '9', label: 'Wearables synced natively' },
  { value: '5', label: 'Predictive health models' },
  { value: '15+', label: 'Connected systems, one app' },
]

const values = [
  {
    title: 'Global access',
    description: 'Knowledge that used to live in gyms, studios and private circles is now open to everyone, everywhere.',
  },
  {
    title: 'Every sport, one system',
    description: 'Combat sports, team sports, athletics, swimming, strength and conditioning, endurance and nutrition — not just one corner of it.',
  },
  {
    title: 'Data with a reason',
    description: "Holora explains what your data means and what to do next. Most apps just show you numbers.",
  },
  {
    title: 'Community first',
    description: 'Progress is something you share and celebrate with real people, not track alone.',
  },
  {
    title: 'Ahead of the problem, not after it',
    description: 'Five predictive models — recovery, fatigue, injury risk, burnout and readiness — surface what is coming before you feel it, not just what already happened.',
  },
  {
    title: 'Built for one global community',
    description: 'Localized into 67 languages with region-aware pricing — one connected system for one global community, not a product built for a single market.',
  },
]

const faqs = [
  { q: 'What is Holora Performance?', a: 'A connected ecosystem — a comprehensive positive lifestyle platform for learning, idea exchange and active participation across longevity, physical exercise, sports, dancing, nutrition, competitive events and rehabilitation. It brings the knowledge that used to live only inside dojos, gyms, academies and private circles into one global, always-accessible system.' },
  { q: 'What is Ultra?', a: 'Ultra is the premium tier of the app, unlocking advanced AI performance intelligence, deeper recovery and readiness tracking, priority access and coaching advantages on top of everything in Elite. Members also get 80 Monthly Coins to spend on studio video unlocks, premium challenges and exclusive content, plus an annual Holora Performance Pack (shirt, water bottle, training towel).' },
  { q: 'What is T.A.Y.S?', a: 'Trainer At Your Service — an AI-powered co-pilot and predictive assistant that helps members get guidance directly from verified trainers and health experts. It works alongside Holora\'s intelligent AI layer, which analyzes your training, nutrition, recovery and sleep to explain what your data actually means, not just display raw numbers.' },
  { q: 'What is the Community Model?', a: 'A global network of members and trainers who share knowledge, host events, and support one another through chats, challenges and Q&A. It is built to feel like a motivating social platform first, so progress is something you share and celebrate rather than track alone.' },
  { q: 'Who is the app for?', a: 'Beginners, intermediate and advanced athletes, families, seniors, trainers, coaches, communities, gyms, wellness businesses, and global sport and health brands. The underlying belief is simple: the world\'s knowledge of movement should not belong to a few — it should belong to everyone ready to grow.' },
  { q: 'How do I stay updated on sporting events?', a: 'The Events module surfaces sport, fitness, dance, health and wellness events near you or online, from local meetups to major international competitions. You can also register and promote your own event so it appears on the shared community calendar.' },
  { q: 'Does Holora sell sports equipment?', a: 'Yes — the in-app Shop offers Ultra sportswear, Holora Gear, Fighter Merch, training equipment and supplements. Everything is purchasable without leaving the app, so gear and training stay in the same place as your plan.' },
  { q: 'What does the app offer overall?', a: 'A full performance ecosystem: training, nutrition, recovery, analytics, community, events, commerce, and a global trainer network — all guided by AI. Trainers can see a client\'s performance data (training history, nutrition, recovery, progress) to build genuinely personalized plans rather than generic programs.' },
  { q: 'How does the Global Trainer Network work?', a: 'It connects members with qualified professionals worldwide, so if the right trainer is not in your city or gym, you can still train with them. Trainers see real client data to build personalized plans, and members can book online, in person, or worldwide across cities with local-currency pricing.' },
  { q: 'What is HTM and studio licensing?', a: 'HTM standardizes fighter-created training programs into certified class formats that gyms and studios can license, complete with trainer certifications and periodic recertification. It is how proven, fighter-tested methodology scales from one expert into studios worldwide without losing quality.' },
]

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="Elite performance · Lifestyle mastery · World-class access"
        title="Welcome to Holora Performance"
        subtitle="The world of wellbeing and movement, united through knowledge and community."
        image="/assets/sport-yoga-sunset.jpg"
        imageAlt="A calm sunset yoga and mindfulness session, part of Holora's holistic wellbeing philosophy"
      />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal className="max-w-[46ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                01
              </span>
              <p className="eyebrow-onlight">What Holora Is</p>
            </div>
            <TextReveal
              as="h2"
              text="This is not another platform. This is your access point."
              emphasize="access point."
              emphasisClassName="italic text-brand-purpledark dark:text-brand-gold"
              className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-tight text-brand-purple dark:text-white sm:text-4xl lg:text-[2.75rem]"
            />
          </Reveal>
          <Reveal delay={0.1} className="max-w-[60ch] space-y-5 text-slate-600 dark:text-white/70">
            <p>
              A connected ecosystem: a comprehensive positive lifestyle platform for learning,
              idea exchange, and active participation across longevity, physical exercise,
              sports, dancing, nutrition, competitive events, and rehabilitation. That means every
              sport and discipline — combat sports, team sports, athletics, swimming, strength &amp;
              conditioning, endurance, and nutrition — not just one corner of it.
            </p>
            <p>
              For years, knowledge lived in gyms, studios, and small circles with limited access
              — that world is now open via Holora. Better training, real knowledge, global
              professionals, one connected system.
            </p>
            <p className="font-semibold text-brand-purple dark:text-brand-gold">
              Most health apps just show numbers. Holora explains what the data means.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-nightsoft py-20 text-white sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="The Core Systems" title="Four systems, one ecosystem" dark index={1} />
          <StaggerGrid className="mt-14 grid gap-4 lg:grid-cols-[1.3fr_1fr]" amount={0.05}>
            <StaggerItem className="lg:row-span-2">
              <div className="h-full rounded-r-2xl border-l-4 border-brand-gold bg-brand-purple p-7">
                <p className="eyebrow text-xs">Core</p>
                <h3 className="mt-3 font-display text-xl font-bold text-white">{corePillars[0].title}</h3>
                <p className="mt-3 leading-relaxed text-white/75">{corePillars[0].description}</p>
              </div>
            </StaggerItem>
            {corePillars.slice(1).map((p) => (
              <StaggerItem key={p.title}>
                <div className="h-full rounded-r-2xl border-l-4 border-brand-gold/40 bg-white/[0.04] p-6">
                  <h3 className="font-display text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{p.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Why Holora" title="Different by design, not just by claim" index={2} />
          <div className="mt-10 divide-y divide-slate-200 sm:mt-12 dark:divide-white/10">
            {differentiators.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.06} amount={0.15} className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:gap-8 sm:py-7">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-brand-purple/10 text-brand-purple dark:bg-brand-gold/10 dark:text-brand-gold">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-purple dark:text-white">{d.title}</h3>
                  <p className="mt-1.5 max-w-2xl leading-relaxed text-slate-600 dark:text-white/70">{d.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 dark:bg-brand-nightsoft sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="By The Numbers" title="What's actually built" index={3} />
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-display text-4xl font-bold text-brand-purple dark:text-brand-gold sm:text-5xl">{s.value}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-white/65">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="What We Believe" title="Mission and values" index={4} />
          <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} amount={0.15} className="border-t-2 border-brand-gold/60 pt-5">
                <span className="font-display text-2xl font-semibold text-brand-purple/20 dark:text-white/15">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-purple dark:text-white">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-white/70">{v.description}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-brand-purple text-white">
        <div className="container-page">
          <SectionHeading
            eyebrow="Embrace The Future Of Fitness"
            title="Unleash Your Legend"
            subtitle="Specialized modules including Book Your Trainer (BYT) and Thrive60+, a T.A.Y.S predictive AI co-pilot, advanced tracking, preventative health, and digital achievements."
            dark
            index={5}
          />
          <div className="mt-14">
            <EmbraceTrack modules={appModules} />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={6} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-50 py-24 dark:bg-brand-nightsoft sm:py-32">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-6 select-none font-display text-[10rem] leading-none text-brand-purple/5 dark:text-white/5 sm:text-[14rem]"
        >
          &ldquo;
        </span>
        <div className="container-page relative text-center">
          <Reveal>
            <span className="mx-auto mb-6 block h-px w-16 bg-brand-gold" aria-hidden="true" />
            <p className="mx-auto max-w-3xl font-display text-2xl font-semibold italic leading-relaxed text-brand-purple dark:text-white sm:text-4xl lg:text-5xl">
              "The world's knowledge of movement should not belong to a few. It should belong to
              everyone ready to grow."
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner
        title="Let's talk about your goals"
        subtitle="Reach out and we'll help you find your place in the Holora ecosystem."
        ctaLabel="hello@holoraperformance.com"
        to="/contact"
      />
    </>
  )
}
