import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'
import ImageReveal from '../components/motion/ImageReveal.jsx'
import BentoImageTile from '../components/BentoImageTile.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const moduleGrid = [
  { title: 'Community', description: 'Everything social in one place — Live Feed, Live Stream, Messenger, NextGen, T.A.Y.S, Thrive60 and Family Workout keep you connected to trainers and training partners alike.' },
  { title: 'Plans & Forms', description: 'Your Health Form, Training Calendar and Nutrition Plan live together in one place, so your training, recovery and eating all stay in sync.' },
  { title: 'Events', description: 'Submit your own workshop, class or event to the public calendar and reach the wider Holora community. Discover events near you or online, from local meetups to major competitions.' },
  { title: 'Social Media', description: 'Educational content built for sharing — bite-sized training, nutrition and recovery knowledge you can post straight to your own channels while keeping your community informed.' },
  { title: 'Nutrition', description: 'Track macros as you eat with a built-in barcode reader, no manual logging required. Pair it with AI recipe recommendations to keep meals on track with your goals.' },
  { title: 'Shop', description: 'Shop training equipment, trackers and apparel without leaving the app. Everything is one tap away from your plan, so gearing up never slows down your training.' },
  { title: 'Analytics', description: 'Session and achievement analysis turns every workout into data you can act on. Track what is improving, what is stalling, and where to focus next.' },
  { title: 'Recovery', description: 'Rehab-specific recovery plans sit alongside your training program, built to reduce injury risk and support long-term progress. Recovery becomes part of the plan, not an afterthought.' },
  { title: 'Methods', description: 'Individually tailored training methods adapt to your goals, injuries and experience level rather than a one-size-fits-all program. Every method in the library comes from real trainers and fighters.' },
  { title: 'Studio & Spaces', description: 'Partner gyms, studios and training spaces connect directly to your profile, so class schedules and studio-specific programming stay tied to the same app you already train in.' },
  { title: 'Membership Plans', description: 'Choose the tier that matches your training — including Ultra, the app\'s premium tier — for deeper access to trainers, content and coaching intelligence, with plans managed entirely in-app.' },
]

const coreNav = ['Fight Club', 'Ultra', 'Global Gym', 'Nutrition', 'Shop', 'Analytics', 'NextGen', 'Recovery', 'Avatar Tree']

const keyFeatures = [
  { title: 'Streaks', description: 'Consistency tracking that keeps you coming back, day after day. Build a streak across training, nutrition logging and community activity, and watch discipline turn into visible progress.' },
  { title: 'T.A.Y.S', description: 'AI trainer and coach, always available — ask questions and get guidance whenever you need it, not just during a session. T.A.Y.S connects you to verified trainers for real answers.' },
  { title: 'Pro Workout Builder', description: '250+ exercise library, KG-enabled tracker with auto 1RM calculation, save favorites, schedule up to 6 months ahead including recurring sessions, analytics integration, and PDF export.' },
  { title: 'Training Hub', description: 'My Plan, Fitness, Pro, Favorites, Methods, Calendar and Nutrition, all in one hub.' },
]

const bytSteps = ['Select a city', 'Find a trainer — filter by specialty, ratings and bio', 'Choose a date and time', 'Confirm your location', 'Secure payment']

const sessionTypes = ['Personal Training', 'Massage', 'Nutrition Consult', 'Physiotherapy', 'Yoga', 'Boxing']

const thriveFeatures = [
  'Streaks, session counts and coins',
  '"Find Your Buddy" intergenerational pairing',
  '"Today\'s Move" daily guided exercise with voice guidance',
  'Chat with T.A.Y.S Senior — AI coach',
  'Movement library',
  'Live and on-demand online classes',
]

const aiFeatures = [
  'Adaptive session generation from biometric data (sleep, HRV, stress, recovery)',
  'Predictive performance & injury-risk forecasting',
  'Smart contextual shopping list from your meal plan',
  'Wearable & smart-device integration',
  'Vision AI form & movement analysis',
  'Mental Wellness page — guided meditation, breathing, stress tracking',
  'Healthspan Scoring (Thrive60+ enhanced)',
  'Digital Achievements — NFTs & badges for milestones',
]

// What members can actually do, start to finish — a workflow, not a spec
// sheet. Written to be read in order, from first opening the app through to
// staying on track week after week.
const memberJourney = [
  {
    title: 'Set Up Your Profile',
    description:
      'Onboarding captures your fitness level, goals, equipment access and dietary preferences up front, so every recommendation the app makes — training, nutrition or recovery — starts personalized instead of generic.',
  },
  {
    title: 'Train With Structure',
    description:
      'Build sessions in the Pro Workout Builder, follow programs from the Methods library, or let T.A.Y.S suggest a session that adapts to how your body is actually recovering that day.',
  },
  {
    title: 'Ask T.A.Y.S Anytime',
    description:
      "The app's built-in AI coach is available around the clock for form cues, programming questions and quick guidance, and hands you off to a real, verified trainer whenever a question needs a human.",
  },
  {
    title: 'Book A Real Trainer',
    description:
      'Use Book Your Trainer to filter by specialty, ratings and bio, then confirm a date, location and secure payment — for personal training, massage, nutrition consults, physiotherapy, yoga or boxing.',
  },
  {
    title: 'Track Nutrition & Recovery',
    description:
      'Log macros with the built-in barcode reader, follow AI recipe recommendations, and pair training with rehab-specific recovery plans so eating, training and recovery all stay connected.',
  },
  {
    title: 'Message & Share',
    description:
      'Chat directly with trainers and training partners, and post quick updates, milestones and wins to your community through Stories.',
  },
  {
    title: 'Earn & Redeem',
    description:
      'Streaks, sessions and milestones earn coins in your Wallet and Digital Achievements as NFTs and badges — both redeemable across the ecosystem, from the Shop to premium content.',
  },
  {
    title: 'Stay On Schedule',
    description:
      'Smart Notifications bring session reminders, streak alerts and trainer messages into one place, and the Events calendar surfaces workshops and classes happening near you or online.',
  },
]

// The trainer side of the same ecosystem — how a coach goes from
// application to a running roster of booked, paying clients.
const trainerJourney = [
  {
    title: 'Apply To Join',
    description:
      'Submit a trainer application with your bio, certifications, specialties and pricing — every application is reviewed manually by the Holora team before your TrainerConsole is activated.',
  },
  {
    title: 'Build Your Public Profile',
    description:
      'List your specialties, languages, training locations and pricing across gym, virtual, home and plan-based sessions, so members know exactly what you offer before they ever message you.',
  },
  {
    title: 'Get Booked Through BYT',
    description:
      'Members find you through Book Your Trainer, filtering by specialty, ratings and bio, then book and pay securely — with session bundles of 8, 12, 14 or 16 available for ongoing clients.',
  },
  {
    title: 'Message Your Clients',
    description:
      "Coordinate sessions, answer quick questions and keep the relationship going between bookings through the app's built-in chat.",
  },
  {
    title: 'Contribute To The Library',
    description:
      'Share your training methods and educational content through the Methods library and Social Media module, reaching members far beyond your direct client list.',
  },
  {
    title: 'Run Your Own Events',
    description:
      'Submit workshops, classes or events to the public Events calendar to reach the wider Holora community, on top of your one-to-one client work.',
  },
]

// Bento-with-photography tiles pulled straight from the module/feature copy
// above (Community, Recovery, Nutrition from `moduleGrid`; T.A.Y.S from
// `keyFeatures`) and paired with real Holora photography, in the same
// asymmetric-span bento pattern as the "Inside The App" grid on Home.
const bentoGallery = [
  {
    title: 'Community',
    note: 'Live Feed, Live Stream, Messenger, NextGen, T.A.Y.S, Thrive60 and Family Workout — everything social, together in one place.',
    image: '/assets/group-training.jpg',
    direction: 'left',
  },
  {
    title: 'T.A.Y.S',
    note: 'AI trainer and coach, always available for real answers.',
    image: '/assets/trainer-liam.jpg',
    direction: 'right',
  },
  {
    title: 'Recovery',
    note: 'Rehab-specific plans that reduce injury risk and support long-term progress.',
    image: '/assets/sport-yoga-sunset.jpg',
    direction: 'left',
  },
  {
    title: 'Nutrition',
    note: 'Macro tracking with a built-in barcode reader for faster logging.',
    image: '/assets/sport-functional-fitness.jpg',
    direction: 'right',
  },
]

const bentoSpan = (i) => {
  if (i === 0) return 'sm:col-span-2 lg:row-span-2'
  return ''
}

const faqs = [
  { q: 'What is included in the app\'s module grid?', a: "The module grid organizes the entire app into nine connected areas so nothing important gets buried. Community brings everything social into one place — Live Feed, Live Stream, Messenger, NextGen, T.A.Y.S, Thrive60 and Family Workout — keeping you connected to trainers and training partners alike. Plans & Forms holds your Health Form, Training Calendar and Nutrition Plan together, so training, recovery and eating stay in sync rather than living in separate places. Events lets you submit your own workshop, class or event to the public calendar and discover events near you or online. Social Media delivers educational, bite-sized training, nutrition and recovery content built for sharing. Nutrition tracks macros with a built-in barcode reader, no manual logging required. Shop puts training equipment, trackers and apparel one tap from your plan. Analytics turns every session and achievement into data you can act on, Recovery adds rehab-specific plans built to reduce injury risk, and Methods delivers individually tailored training methods based on your goals, injuries and experience level rather than a one-size-fits-all program." },
  { q: 'What are the nine modules in Core App Navigation?', a: "Core App Navigation is the bottom bar you use every day, and it covers Fight Club, Ultra, Global Gym, Nutrition, Shop, Analytics, NextGen, Recovery and Avatar Tree. Fight Club is your home for combat sports content and community. Ultra refers to Holora Ultra Performance, the app's premium tier and ecosystem, layering Advanced Performance Intelligence, Priority Access and Coaching Advantages on top of the standard experience. Global Gym holds the broader training library, while Nutrition and Shop cover macro tracking and equipment or apparel respectively. Analytics turns your session and achievement history into data you can actually use, and NextGen connects you to the wider community features built for that space. Recovery keeps rehab-specific planning close at hand rather than tucked away in a separate app, and Avatar Tree is your visual progress tree — a way to see your development represented visually rather than as a flat list of numbers. Having all nine in one bottom bar means you are never more than a tap away from whichever part of your training, recovery or community life you need next." },
  { q: 'What is the Pro Workout Builder?', a: 'The Pro Workout Builder is the app\'s dedicated tool for constructing and tracking your own training sessions with real precision. It draws on a 250+ exercise library, giving you a genuinely deep pool of movements to build from rather than a limited set of generic templates. The tracker is KG-enabled and includes automatic 1RM calculation, so your strength benchmarks update as you log weight without needing to work anything out by hand. You can save favorite exercises and routines for quick reuse, and scheduling extends up to six months ahead, including recurring sessions, so a structured program does not need to be rebuilt week after week. Everything logged through the builder feeds directly into your analytics, meaning your training history and your progress data stay connected rather than existing as two separate records. When you need a session or program in a portable format — to hand to a trainer, print, or review offline — PDF export covers that as well. Altogether, it is built for anyone who wants the structure of a serious training log without sacrificing flexibility in how far ahead they plan.' },
  { q: 'What is the Training Hub, and how is it organized?', a: 'The Training Hub is where your everyday training experience comes together, organized into My Plan, Fitness, Pro, Favorites, Methods, Calendar and Nutrition. My Plan holds whatever structured program you are currently following, while Fitness and Pro give you access to broader training content at different levels of depth and intensity. Favorites keeps the exercises, routines or sessions you return to most often within easy reach, so you are not searching through the full library every time you want to repeat something that works for you. Methods surfaces individually tailored training approaches shaped by your goals, injuries and experience level, drawing on the same philosophy that runs through the wider Methods module. Calendar keeps your training schedule visible and connected to the rest of your planning, and Nutrition sits directly alongside it so your eating and training stay coordinated rather than managed separately. Bringing these seven areas into a single hub means you can move between planning a session, reviewing your favorites, adjusting your method, and checking your nutrition without leaving one connected part of the app.' },
  { q: 'How does Book Your Trainer (BYT) work inside the app?', a: 'Book Your Trainer, or BYT, is the app\'s built-in system for booking real trainers, online or in person, anywhere Holora operates. You start by selecting a city, then finding a trainer by filtering on specialty, ratings and bio, so you are matched based on real qualifications and other members\' experience rather than guesswork. From there you choose a date and time, confirm your location, and complete the booking with secure payment, all inside the app rather than through a separate call or message thread. BYT covers a genuinely wide range of session types — personal training, massage, nutrition consultations, physiotherapy, yoga and boxing — so you are not limited to a single kind of session regardless of what you are working on. If you know you will want to train with the same trainer repeatedly, session bundles are available in packs of 8, 12, 14 or 16, which is typically a more efficient way to commit to an ongoing program than booking one session at a time. Prices are shown in cities such as Doha, Dubai and Abu Dhabi with local-currency pricing, so cost is always clear before you confirm.' },
  { q: 'What is Thrive60+, and who is it built for?', a: 'Thrive60+ is the section of the app built specifically for the 60+ community, designed around the kind of engagement and support that actually matters at that stage of life rather than repurposing features built for younger, more competitive athletes. It includes streaks, session counts and coins to keep consistency visible and rewarding, alongside "Find Your Buddy," which pairs members intergenerationally so movement becomes social rather than solitary. "Today\'s Move" delivers a daily guided exercise with voice guidance, making it easy to follow along without needing to read instructions off a screen mid-session. "Chat with T.A.Y.S Senior" gives this age group its own tailored version of the app\'s AI coach, available for questions and guidance whenever needed. A dedicated movement library and both live and on-demand online classes round out the offering, giving members the choice between structured, scheduled sessions and content they can return to on their own time. Altogether, Thrive60+ reflects that staying active later in life benefits from its own pacing, its own community structure and its own kind of guidance, rather than a scaled-down version of a younger user\'s experience.' },
  { q: 'What are the newer AI features across the ecosystem?', a: "The app's newer AI capabilities span several distinct areas rather than a single feature. Adaptive session generation builds and adjusts your training sessions from real biometric data — sleep, HRV, stress and recovery — so what you are asked to do reflects how your body is actually doing that day, not a static plan set weeks in advance. Predictive performance and injury-risk forecasting looks ahead, flagging elevated risk before it turns into an actual setback. A smart contextual shopping list is generated straight from your meal plan, cutting out manual list-building, and the app integrates with wearables and other smart devices so this data flows in automatically rather than requiring manual entry. Vision AI adds form and movement analysis, giving you feedback on technique rather than relying purely on self-assessment. A Mental Wellness page brings guided meditation, breathing exercises and stress tracking into the same ecosystem as physical training. Healthspan Scoring extends this into the enhanced Thrive60+ experience, and Digital Achievements — NFTs and badges tied to real milestones — give your progress a lasting, ownable record rather than a number that resets or disappears." },
  { q: 'What is predictive performance and injury-risk forecasting?', a: "Predictive performance and injury-risk forecasting is one of the app's newer AI features, and it works by analyzing your ongoing training and biometric data — the same signals that drive adaptive session generation, including sleep, HRV, stress and recovery — to flag risk before it becomes an actual injury or performance dip. Rather than only reacting after a setback has already happened, this feature is built to surface warning signs while there is still time to adjust training load, intensity or recovery focus. This connects directly to the app's wider Recovery module, where rehab-specific plans are designed to reduce injury risk and support long-term progress, meaning a risk flag from forecasting can translate into a concrete recovery plan rather than just a notification you have to interpret yourself. It also works alongside wearable and smart-device integration, since the more consistently your biometric data flows into the app, the more accurate any forecast can be. For anyone training seriously enough that a single missed injury could derail weeks of progress, this kind of forward-looking signal is meant to catch problems while they are still manageable, not after they have already cost you training time." },
  { q: 'What does Vision AI form and movement analysis do?', a: 'Vision AI form and movement analysis is one of the app\'s newer AI features, built to give you feedback on how you are actually moving during training rather than leaving technique entirely to self-assessment or memory of coaching cues. This matters because form quality affects both how much you get out of an exercise and how much injury risk you are carrying into it — two things that are hard to judge accurately on your own, especially without a trainer physically present in the room. Vision AI sits within the same broader AI toolkit as adaptive session generation and predictive injury-risk forecasting, meaning movement analysis is not an isolated feature but part of a connected picture of how you train, recover and progress. It complements rather than replaces the human trainers available through Book Your Trainer and T.A.Y.S — for members who want a second layer of feedback between in-person or online coaching sessions, or who are training largely on their own through the Global Gym library, Vision AI provides an additional, technology-driven check on form that helps close the gap between solo training and having a coach watching every rep.' },
  { q: 'What is the Mental Wellness page?', a: 'The Mental Wellness page brings guided meditation, breathing exercises and stress tracking into the app alongside physical training, treating mental and emotional wellbeing as part of overall performance rather than something managed in a completely separate space. Guided meditation and breathing tools give you structured ways to manage stress and recovery outside of physical training sessions, while stress tracking lets you see patterns over time rather than only noticing stress once it has already affected your training or sleep. This page connects naturally to the app\'s wider Recovery module and to the biometric data — including stress and recovery signals — that also feeds adaptive session generation and injury-risk forecasting, meaning your mental wellness inputs can genuinely inform how your physical training adapts, not sit in an unconnected corner of the app. For members using Thrive60+, this pairs with features like "Chat with T.A.Y.S Senior" and "Today\'s Move" to support a more rounded, age-appropriate approach to wellbeing. Altogether, the Mental Wellness page reflects Holora\'s broader positioning as an operating system for holistic performance, where recovery, longevity and mental wellbeing sit alongside physical training rather than beneath it.' },
  { q: 'What is Healthspan Scoring?', a: 'Healthspan Scoring is one of the app\'s newer AI features, built as an enhanced part of the Thrive60+ experience for members focused on longevity and long-term wellbeing rather than short-term performance metrics alone. Where much of the app\'s analytics focuses on session performance and training progress, Healthspan Scoring is oriented specifically toward how well you are aging and functioning over time, giving Thrive60+ members a way to track that dimension directly rather than inferring it from workout data alone. This sits naturally alongside the rest of the Thrive60+ toolkit — streaks, session counts, "Find Your Buddy," "Today\'s Move" and "Chat with T.A.Y.S Senior" — as part of a broader effort to make longevity and healthy aging something you can actively monitor and work toward, not just something you hope is happening in the background. It also reflects Holora\'s wider emphasis on Longevity Optimization as one of the platform\'s core pillars, alongside Elite Athletic Training, Precision Nutrition and Recovery Science, applying that same AI-plus-human-expertise approach specifically to the needs of the 60+ community.' },
  { q: 'What are Digital Achievements?', a: 'Digital Achievements are NFTs and badges awarded for real milestones reached inside the app, giving your progress a lasting, ownable record rather than a streak counter or number that quietly resets over time. As one of the app\'s newer AI-era features, Digital Achievements sit alongside tools like adaptive session generation and Healthspan Scoring as part of a broader push to make progress feel tangible and permanent, not just a passing notification. Because they are tied to genuine milestones — consistency, training achievements, program completions and similar markers — they function as a verifiable history of what you have actually accomplished on the platform, which can matter to members who want a record that outlasts any single season of training. This fits naturally with the rest of the app\'s achievement-oriented design, including Streaks for day-to-day consistency and the Avatar Tree for visualizing progress over time, giving members multiple ways to see and hold onto the work they have put in. For anyone motivated by visible, lasting proof of progress rather than numbers that reset, Digital Achievements are built to be a genuine, durable record of your journey through the app.' },
]

export default function ServicesApp() {
  return (
    <>
      <PageHero
        eyebrow="Your Ultimate Fitness & Wellness Companion"
        title="More than fitness. More than wellness. More than raw data."
        subtitle="This is your handbook to the app's key features — the next you, powered by the Holistic Performance System, built for every sport and discipline."
        image="/assets/sport-trx.jpg"
        imageAlt="Group functional training session using TRX suspension equipment"
      >
        <div className="mt-8">
          <MagneticButton as="a" href="#get-started" className="btn-gold">
            <span>Get Started</span>
          </MagneticButton>
        </div>
      </PageHero>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Module Grid" title="Everything organized into one system" index={0} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {moduleGrid.map((m, i) => (
              <StaggerItem key={m.title}>
                <FeatureCard title={m.title} description={m.description} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-purple py-20 text-white sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Core App Navigation" title="Nine modules, one bottom bar" dark index={1} />
          <Reveal className="mt-10 flex flex-wrap gap-3">
            {coreNav.map((n) => (
              <span
                key={n}
                className="rounded-full border border-white/20 bg-white/5 px-5 py-2 text-sm font-semibold text-white/90 transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                {n}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Key Features" title="Built for consistency and results" index={2} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2">
            {keyFeatures.map((f, i) => (
              <StaggerItem key={f.title}>
                <FeatureCard title={f.title} description={f.description} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Inside The Ecosystem"
            title="One system, seen through real training"
            subtitle="The same modules from the grid above, this time in the studios, gyms and sessions they power."
            index={3}
          />
          <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {bentoGallery.map((tile, i) => (
              <StaggerItem key={tile.title} className={bentoSpan(i)}>
                <BentoImageTile
                  src={tile.image}
                  alt={`${tile.title} — Holora Performance app module in action`}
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

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="How It Works"
            title="What members do. What trainers do."
            subtitle="Two journeys, one connected system — with T.A.Y.S, the app's AI coach, threaded through both to keep training, guidance and human coaching in sync."
            index={4}
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow-onlight">For Members</p>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-slate-600 dark:text-white/70">
                Every member starts with a personalized profile and can lean on T.A.Y.S for instant guidance, then bring
                in a real trainer whenever a session calls for one.
              </p>
              <ol className="mt-8 space-y-4">
                {memberJourney.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-purple/30 dark:border-white/10 dark:bg-brand-night dark:hover:border-brand-gold/40"
                  >
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-purple text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-brand-purple dark:text-white">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-white/70">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="eyebrow-onlight">For Trainers</p>
              <p className="mt-3 max-w-[46ch] leading-relaxed text-slate-600 dark:text-white/70">
                Every trainer is manually reviewed before going live, then runs their entire client relationship — booking,
                messaging, pricing and content — inside the same app members already use.
              </p>
              <ol className="mt-8 space-y-4">
                {trainerJourney.map((step, i) => (
                  <li
                    key={step.title}
                    className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-purple/30 dark:border-white/10 dark:bg-brand-night dark:hover:border-brand-gold/40"
                  >
                    <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-gold text-sm font-bold text-brand-purpledark">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-brand-purple dark:text-white">{step.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-white/70">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal className="relative">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-brand-gold/15" aria-hidden="true" />
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
                <ImageReveal
                  src="/assets/sport-bodybuilding.jpg"
                  alt="Strength training and bodybuilding session in the Holora program library"
                  wrapperClassName="h-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 hidden max-w-[13rem] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-brand-night sm:block">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple dark:text-brand-gold">Session Bundles</p>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/70">Packs of 8, 12, 14 or 16 sessions.</p>
              </div>
            </div>
          </Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                06
              </span>
              <p className="eyebrow-onlight">Book Your Trainer (BYT)</p>
            </div>
            <TextReveal
              as="h2"
              text="Online and in-person booking, worldwide"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl"
            />
            <p className="mt-4 max-w-[46ch] leading-relaxed text-slate-600 dark:text-white/70">
              Book trainers in cities like Doha, Dubai and Abu Dhabi with local-currency pricing.
              Session bundles are available in packs of 8, 12, 14 or 16.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {sessionTypes.map((s) => (
                <span key={s} className="rounded-full bg-brand-gold/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand-purpledark">
                  {s}
                </span>
              ))}
            </div>
            <ol className="mt-8 space-y-3">
              {bytSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-4 rounded-xl border border-slate-200 p-4 transition-colors hover:border-brand-purple/30 dark:border-white/10 dark:hover:border-brand-gold/40">
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-purple text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-slate-700 dark:text-white/80">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                07
              </span>
              <p className="eyebrow-onlight">Thrive60+</p>
            </div>
            <TextReveal
              as="h2"
              text="Built for the 60+ community"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl"
            />
          </Reveal>
          <Reveal delay={0.1} as="ul" className="space-y-3">
            {thriveFeatures.map((f) => (
              <li key={f} className="flex items-start gap-3 text-slate-700 dark:text-white/80">
                <span className="mt-1 text-brand-purple dark:text-brand-gold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section bg-brand-purple text-white">
        <div className="container-page">
          <SectionHeading eyebrow="What's New" title="AI features across the ecosystem" dark index={7} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aiFeatures.map((f, i) => (
              <StaggerItem key={f}>
                <FeatureCard title={f} dark index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={8} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <div id="get-started">
        <CTABanner
          title="Ready to get started?"
          subtitle="Create your Holora profile and step into the ecosystem."
          ctaLabel="App Register"
          to="/register"
        />
      </div>
    </>
  )
}
