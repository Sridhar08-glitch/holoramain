import AnimatedHero from '../components/AnimatedHero.jsx'
import PricingCard from '../components/PricingCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'
import Marquee from '../components/Marquee.jsx'
import TrainerShowcase from '../components/TrainerShowcase.jsx'
import DisciplineReel from '../components/motion/DisciplineReel.jsx'
import EcosystemWheel from '../components/EcosystemWheel.jsx'
import { useRegionPricing, regionLabel } from '../lib/geo.js'

const pillars = [
  'Elite Athletic Training',
  'Precision Nutrition',
  'Recovery Science',
  'Longevity Optimization',
  'Global Trainer Access',
  'Performance Commerce',
]

const features = [
  { title: 'Nutrition Planning', description: 'Smart meal planning with macro tracking and AI-guided recommendations. Log meals with the built-in barcode reader and let Holora turn your plan into a ready-to-use shopping list.' },
  { title: 'Recovery & Wellbeing', description: 'Holistic health optimization built around rehab-specific recovery plans, guided meditation and stress tracking. Clear health insights and reports show what is actually changing, not just raw numbers.' },
  { title: 'Progress Analytics', description: 'Track heart rate, workout intensity, calories and session-by-session performance metrics in one dashboard. Wearable integration keeps every data point current automatically.' },
  { title: 'T.A.Y.S.', description: 'Trainer At Your Service — an AI co-pilot that connects you to verified trainers for real answers, guidance and direction whenever you need it, day or night.' },
  { title: 'Events', description: 'Discover sports, fitness, dance and wellness events near you or online, from local meetups to major competitions. Register your own event and share it with the community.' },
  { title: 'Global Gym', description: 'Unlimited streamable workout videos across every sport, level and discipline, taught by professional trainers from around the world. Train on your own schedule, wherever you are.' },
  { title: 'Community', description: 'Chats, training buddies and a live feed keep you connected to a motivating, positive community. Join seasonal challenges and share progress with people training toward the same goals.' },
  { title: 'Shop', description: 'Shop Holora sportswear, Holora Gear, Fighter Merch, training equipment and supplements without leaving the app. Everything you need to train is one tap from your plan.' },
  { title: 'Challenges', description: 'Enter live and seasonal sport and health challenges, solo or with your training buddies. Monthly coins unlock premium challenges and exclusive content for members who want to push further.' },
  { title: 'Thrive 60+', description: 'A dedicated program for the 60+ community, built around daily guided movement and an intergenerational "Find Your Buddy" pairing feature. Live and on-demand classes make it easy to stay active at any pace.' },
  { title: 'Elite Coaches', description: 'Book world-class professional trainers online or in person, in cities worldwide, with local-currency pricing. Session bundles make it easy to commit to a program that fits how you train.' },
  { title: 'AI-Powered Training', description: 'Personalized 4-week AI workout plans that adapt to your sleep, HRV, stress and recovery data. Predictive performance and injury-risk forecasting help you train hard without training through a setback.' },
]

export default function Home() {
  const regionPricing = useRegionPricing()
  const elitePrice = regionPricing.plans?.elite
  const ultraPrice = regionPricing.plans?.ultra
  const regionName = regionLabel(regionPricing.country)

  return (
    <>
      {/* Animated homepage hero: gold/purple contour lines draw in and settle
          into a continuous wave, the headline spawns in word-by-word only
          once that background animation finishes, and the subheading uses a
          deliberately different format (left accent bar, lighter weight)
          instead of just a smaller copy of the headline style. */}
      <AnimatedHero
        eyebrow="Holora Performance"
        title="The Intelligent Ecosystem for Human Performance"
        emphasize="Intelligent"
        question="Tired of guessing what to do next?"
        answer="Holora tells you — combining AI-powered coaching, recovery tracking, nutrition, and performance analytics into one platform that adapts to your sleep, your recovery, and your training data every single day."
      >
        <p className="max-w-2xl text-base leading-relaxed text-white/60">
          Every sport. Every discipline. From combat sports to team sports, athletics to
          swimming, strength &amp; conditioning to nutrition — Holora covers the full spectrum
          of athletic training, not just one corner of it.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <MagneticButton to="/trainers-hub" className="btn-gold ah-cta ah-cta-primary">
            <span>Discover Our New Trainers</span>
          </MagneticButton>
          <MagneticButton to="/services" className="btn-outline ah-cta ah-cta-secondary">
            <span>Explore Services &amp; App</span>
          </MagneticButton>
        </div>
      </AnimatedHero>

      <div className="relative border-t border-white/10 bg-brand-purple py-5">
        <Marquee items={pillars} />
      </div>

      <DisciplineReel />

      <section className="relative bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page grid gap-x-12 gap-y-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                01
              </span>
              <p className="eyebrow-onlight">Why Now</p>
            </div>
            <TextReveal
              as="h2"
              text="The world has never needed Holora more than it does now."
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-brand-purple dark:text-white sm:text-4xl lg:text-[3.1rem]"
            />
          </Reveal>
          <div>
            <Reveal delay={0.1} className="max-w-[62ch] space-y-5 text-slate-600 dark:text-white/70">
              <p>
                For generations, the greatest knowledge about movement, performance, health,
                longevity, discipline, recovery, and mastery has existed everywhere, but access to
                it has been limited. Incredible trainers, powerful systems, life-changing
                philosophies, and proven methods have lived inside dojos, gyms, academies, studios,
                camps, clinics, retreats, hotels, and private circles across the planet. The
                knowledge was real. The problem was access.
              </p>
              <p>
                If the right trainer was not in your city, your country, your gym, or your network,
                the door often stayed closed.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="relative my-12 max-w-[38ch] pl-8 sm:pl-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-8xl leading-none text-brand-gold/15 sm:-top-10 sm:text-9xl"
              >
                &ldquo;
              </span>
              <span className="absolute inset-y-1 left-0 w-1 rounded-full bg-brand-gold" aria-hidden="true" />
              <p className="font-display text-3xl font-semibold leading-tight tracking-tight text-brand-purple dark:text-white sm:text-4xl lg:text-5xl">
                Holora opens <em className="italic text-brand-purpledark dark:text-brand-gold">that door.</em>
              </p>
            </Reveal>
            <Reveal delay={0.2} className="max-w-[62ch] space-y-5 text-slate-600 dark:text-white/70">
              <p>
                At the centre of that ecosystem is the Holora Performance App. It is not just an
                app, not just a fitness platform, not just a tracker, a nutrition tool, a trainer
                marketplace, or a social community — it is the first truly global operating system
                for movement, knowledge, health, recovery, coaching, and performance.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50 dark:bg-brand-nightsoft">
        <div className="container-page">
          <SectionHeading
            eyebrow="Membership"
            title="Choose your level of access"
            subtitle="From a free profile to full Ultra Performance intelligence — pick the plan that matches your ambition."
            center
            index={1}
          />
          {regionName && (elitePrice || ultraPrice) && (
            <p className="mt-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-white/40">
              Pricing shown for {regionName}
            </p>
          )}
          <StaggerGrid className="mt-10 grid items-stretch gap-8 md:grid-cols-3">
            <StaggerItem className="h-full rounded-3xl border border-slate-200 bg-brand-purpledark p-1 dark:border-white/10">
              <PricingCard
                name="FREE"
                price="Free"
                tagline="Start your journey and experience what is possible."
                features={[
                  'Create your Holora profile',
                  'Join the global community',
                  'Discover events worldwide',
                  'Preview Global Gym content',
                  'Basic fitness & nutrition tracking',
                  'Blogs & educational content',
                ]}
                cta="Start Free"
              />
            </StaggerItem>
            <StaggerItem className="relative h-full rounded-3xl bg-brand-purpledark p-1 md:shadow-2xl">
              <PricingCard
                name="ELITE"
                price={elitePrice?.display}
                priceNote={elitePrice ? '/mo' : undefined}
                tagline="Unlimited training videos across every sport, level and discipline in the Global Gym."
                features={[
                  'Training & Nutrition Systems',
                  'AI Performance & Longevity insights',
                  'Community & Growth tools',
                  '30 Monthly Coins',
                  'Message trainers directly',
                  'Premium challenges & exclusive content',
                ]}
                cta="Start 7-Day Free Trial"
                highlighted
                badge="Most Popular"
              />
            </StaggerItem>
            <StaggerItem className="h-full rounded-3xl border border-slate-200 bg-brand-purpledark p-1 dark:border-white/10">
              <PricingCard
                name="ULTRA"
                price={ultraPrice?.display}
                priceNote={ultraPrice ? '/mo' : undefined}
                tagline="Holora Ultra Performance — everything in Elite, plus advanced performance intelligence."
                features={[
                  'Deep AI optimisation systems',
                  'Advanced recovery & readiness tracking',
                  'Priority & premium ecosystem access',
                  'Coaching advantages',
                  '80 Monthly Coins',
                  'Annual Pack: shirt, bottle, towel',
                ]}
                cta="Go Ultra Performance"
              />
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <section className="section bg-black text-white">
        <div className="container-page">
          <SectionHeading eyebrow="Inside The App" title="Everything you need, in one ecosystem" dark index={2} />
          <div className="mt-14">
            <EcosystemWheel features={features} />
          </div>
        </div>
      </section>

      <section className="section bg-white dark:bg-brand-night">
        <div className="container-page">
          <SectionHeading
            eyebrow="Meet The Trainers"
            title="Real coaches, ready to train you"
            subtitle="A first look at the global roster joining the Holora trainer network — drag to explore."
            index={3}
          />
          <div className="mt-12">
            <TrainerShowcase />
          </div>
          <div className="mt-8">
            <MagneticButton to="/trainers-hub" className="btn-purple">
              <span>Meet The Full Trainers Hub</span>
            </MagneticButton>
          </div>
        </div>
      </section>

      <section className="section bg-slate-50 dark:bg-brand-nightsoft">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal className="max-w-[46ch]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                05
              </span>
              <p className="eyebrow-onlight">For Everyone</p>
            </div>
            <TextReveal
              as="h2"
              text="Great coaches change lives."
              emphasize="lives."
              emphasisClassName="italic text-brand-purpledark dark:text-brand-gold"
              className="mt-4 font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl"
            />
            <p className="mt-5 leading-relaxed text-slate-600 dark:text-white/70">
              Holora is for everyone — beginners to elite, youth to seniors, families and
              communities — supporting both trainers who share knowledge and members who receive
              it. Because progress should be accessible to everyone.
            </p>
          </Reveal>
          <StaggerGrid className="grid gap-6 sm:grid-cols-2">
            <StaggerItem className="card">
              <h3 className="font-display text-lg font-bold text-brand-purple dark:text-white">Personal Training</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-white/70">
                <li><span className="font-semibold text-brand-purple dark:text-brand-gold">In-Person:</span> local trainers & gyms.</li>
                <li><span className="font-semibold text-brand-purple dark:text-brand-gold">Online:</span> virtual sessions anywhere.</li>
                <li><span className="font-semibold text-brand-purple dark:text-brand-gold">Worldwide:</span> book trainers in Doha, Dubai, Abu Dhabi, Berlin, London, Paris with local-currency pricing.</li>
              </ul>
            </StaggerItem>
            <StaggerItem className="card sm:mt-8">
              <h3 className="font-display text-lg font-bold text-brand-purple dark:text-white">Masterclasses</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-white/70">
                Ultra lets aspiring athletes train alongside professional UFC fighters, boxers, and
                elite athletes. Book Your Trainer (BYT) connects users with professional trainers
                worldwide.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <CTABanner
        eyebrow="Ready When You Are"
        title="Have a project in mind?"
        subtitle="Tell us what you're building toward, and we'll show you how Holora fits in."
        ctaLabel="Get In Contact"
        to="/contact"
      />
    </>
  )
}
