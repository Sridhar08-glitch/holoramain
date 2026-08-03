import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import CTABanner from '../../components/CTABanner.jsx'
import SectionHeading from '../../components/SectionHeading.jsx'
import FAQAccordion from '../../components/FAQAccordion.jsx'
import Reveal from '../../components/motion/Reveal.jsx'
import { StaggerGrid, StaggerItem } from '../../components/motion/StaggerGrid.jsx'

const helpTopics = [
  { q: "How do I book a trainer?", a: "Booking a trainer runs entirely through Book Your Trainer (BYT), which lives inside the app so you never have to leave it to find, compare and pay for a session. Start by opening BYT and selecting the city you want to train in — Holora currently covers hubs including Doha, Dubai, Abu Dhabi, Berlin, London and Paris, each shown with local-currency pricing. Next, use the filters to narrow trainers by specialty, ratings and bio, so you can compare real qualifications and other members' experience before committing to anyone. Once you've picked a trainer, choose the date, time and location that works for you — sessions can be personal training, massage, nutrition consultations, physiotherapy, yoga or boxing, depending on what that trainer offers. Finally, confirm and secure the booking with payment inside the app; you'll see the trainer, time and location summarised before you pay so there are no surprises. If you expect to train with the same trainer regularly, look for session bundles of 8, 12, 14 or 16 sessions at checkout, which is usually the simplest way to lock in a recurring schedule instead of booking one session at a time." },
  { q: "How do I upgrade to Elite or Ultra?", a: "Upgrading takes just a couple of taps. Open the app and go to Account, then select 'Upgrade Membership.' From there you'll be shown the two paid tiers: Elite, which unlocks the full Global Gym, the complete Training and Nutrition Systems, AI Performance & Longevity tools, Community & Growth features and 30 Monthly Coins a month (with a 7-day free trial if you haven't used one before); and Ultra, which includes everything in Elite plus Advanced Performance Intelligence, Priority Access, Premium Ecosystem Access, Coaching Advantages, 80 Monthly Coins a month, an annual Holora Performance Pack, and access to masterclasses training alongside professional UFC fighters, boxers and elite athletes. Choose whichever plan matches what you're looking for, confirm payment, and your new benefits and Monthly Coins apply immediately — there's no waiting period and no need to log out or reinstall the app. If you're not sure which plan suits you, Elite is the natural starting point for most members, and you can move up to Ultra at any time later from the same Account > Upgrade Membership screen without losing any progress, history or content you've already built up." },
  { q: "How do I cancel or change my membership?", a: "To cancel or change your plan, go to Account, then Membership. From that screen you can either switch between Elite and Ultra or cancel your paid membership entirely, depending on what you select. Whichever change you make, it takes effect at the start of your next billing cycle rather than immediately, which means you keep full access to your current plan's benefits for the remainder of the period you've already paid for — you won't lose access partway through a billing cycle. If you're downgrading from Ultra to Elite, your Monthly Coins allowance will adjust from 80 to 30 once the new cycle begins; if you're cancelling entirely, your account reverts to the Free tier at that point, keeping your profile, community access, event discovery and basic fitness and nutrition logging, along with a preview of Global Gym content. There's no need to contact support for a routine plan change or cancellation since it's fully self-serve inside Account > Membership, but if something looks wrong after a change — for example your billing cycle date or coin balance doesn't match what you'd expect — reach out to hello@holoraperformance.com and we'll take a look." },
  { q: "How does the Coins system work?", a: "Monthly Coins are Holora's in-app currency for accessing extra value from trainers and the community, and your allowance is tied directly to your membership plan. Elite members receive 30 Monthly Coins, while Ultra members receive 80, and both allowances refresh automatically at the start of each new billing cycle — unused coins don't need to be manually claimed, they simply appear with your renewal. You can spend coins in a few practical ways: asking trainers direct questions, unlocking premium answers or content that would otherwise sit behind a paywall, entering premium challenges that require an entry cost, and tipping trainers whose sessions, advice or content you found genuinely valuable. Think of coins less like a subscription add-on and more like a flexible budget for the parts of the platform that involve real trainer time or exclusive access — rather than charging separately for every individual interaction, Holora bundles that value into one monthly allowance you can direct wherever it matters most to you that month. If you upgrade from Elite to Ultra partway through a cycle, your new higher coin allowance applies immediately, matching the rest of your upgraded benefits." },
  { q: "How do I connect a wearable device?", a: "To connect a wearable, open the Analytics section of the app and select 'Connect Device.' Follow the on-screen prompts to authorise the connection with your specific device or its companion app — Holora integrates with common wearables, so most mainstream fitness trackers and smartwatches are supported. Once connected, your heart rate, sleep and recovery data will start syncing automatically into Progress Analytics, where it feeds workout intensity and calorie tracking, and into the AI Performance & Longevity tools, which use that same data to shape advanced recovery and readiness insights and, for Ultra members, deeper Advanced Performance Intelligence. There's no need to manually log this data once the connection is active — it flows through in the background so the numbers you see reflect what your body is actually doing rather than estimates. If your device stops syncing or the data looks off, the fix is usually to revisit Analytics > Connect Device and re-authorise the connection, since most sync issues come down to a device or companion app losing its permission over time. If reconnecting doesn't resolve it, contact hello@holoraperformance.com with your device model and we'll help troubleshoot." },
  { q: "How do I become a Holora trainer?", a: "Becoming a Holora trainer starts with Trainer Register, which you'll find from the login area of the app or site. Fill in your specialty — whether that's a combat discipline like MMA, Muay Thai, Boxing, BJJ or Kickboxing, personal training, nutrition coaching, or another area — along with your credentials and relevant experience. Once submitted, our team reviews the application and follows up directly to activate your TrainerConsole, the dedicated dashboard trainers use to manage bookings, availability and client communication. From there, TrainerConsoleCalendar becomes your scheduling hub: it shows a month view with dot indicators by event type and a day view broken into hourly slots, automatically tags app-originated bookings as 'AUTO' and read-only so nothing gets double-booked, lets you add manual appointments with type, client, date, time, location, notes and reminders, and syncs two-way with Google Calendar so your Holora schedule and personal calendar stay aligned. Once active, clients can find and book you through Book Your Trainer based on your specialty, ratings and bio. If you run into any issues during onboarding or afterward with bookings or payouts specifically, Trainer Support via Trainer Login is the fastest route to a resolution." },
  { q: "What's the difference between the Free, Elite and Ultra plans?", a: "Holora has three tiers, and each is designed for a different level of commitment. Free gives you a real starting point at no cost: a profile, access to the global community, discovery of events worldwide, a preview of Global Gym content, basic fitness and nutrition logging, and our blog and educational content, plus the ability to share progress via WhatsApp and Instagram. Elite is the full membership: unlimited Global Gym training videos across every sport, level and discipline with professional trainers worldwide, the complete Training System, Nutrition System, AI Performance & Longevity tools, Community & Growth features, and 30 Monthly Coins a month, with a 7-day free trial for new subscribers. Ultra includes everything in Elite plus Advanced Performance Intelligence for deeper AI optimisation, more advanced recovery and readiness tracking, higher-level performance insights, Priority Access, Premium Ecosystem Access, Coaching Advantages, 80 Monthly Coins a month, an annual Holora Performance Pack, and masterclasses training alongside professional UFC fighters, boxers and elite athletes. Most members start on Free or Elite and move up to Ultra once they want the platform's most advanced tools and the closest access to elite-level coaching. You can change tiers anytime from Account > Upgrade Membership." },
  { q: "What extra benefits do I get with Ultra specifically?", a: "Ultra is built for members who want more than the standard Elite experience, and it adds several distinct layers on top. Advanced Performance Intelligence gives you deeper AI optimisation, more advanced recovery and readiness tracking, and higher-level performance insights than the standard Elite tools provide. Priority Access and Premium Ecosystem Access give you faster or preferred access across the platform's features and community, while Coaching Advantages give you an edge when it comes to working with Holora's network of trainers. Your Monthly Coins allowance also jumps from Elite's 30 to 80, giving you significantly more room to ask trainers questions, unlock premium answers, enter premium challenges and tip trainers without thinking twice about your balance. Ultra members additionally receive an annual Holora Performance Pack — a shirt, water bottle and training towel — as a physical benefit tied to the subscription. Perhaps the most distinctive perk is access to masterclasses training alongside professional UFC fighters, boxers and other elite athletes, a level of access that isn't available on Elite. If any of these specifically matter to you, upgrading from Account > Upgrade Membership applies all of them immediately, with no waiting period." },
  { q: "What types of sessions can I book through BYT, and how do session bundles work?", a: "Book Your Trainer (BYT) covers six session types: personal training, massage, nutrition consultations, physiotherapy, yoga and boxing, so you're not limited to a single kind of appointment — you can mix and match depending on what you need that week. Each session is booked individually through the same flow: choose a city, filter trainers by specialty, ratings and bio, pick a date, time and location, and pay securely inside the app. If you know you'll want to train with a particular trainer on an ongoing basis, session bundles are the more efficient option — BYT offers bundles of 8, 12, 14 or 16 sessions, purchased upfront rather than booking and paying one session at a time. Bundles are especially useful for anything progressive, like a physiotherapy plan or a structured personal training block, where consistency with the same trainer over several weeks makes a real difference to results. Pricing for both individual sessions and bundles depends on the trainer, the city and the session type itself, and is always shown in local currency before you confirm payment, so there's never any ambiguity about what you're being charged." },
  { q: "Which cities can I book a trainer in?", a: "Book Your Trainer currently covers a set of major hubs, including Doha, Dubai, Abu Dhabi, Berlin, London and Paris, with more cities added over time as our network of trainers grows. When you open BYT, the first step is selecting your city, which filters the available trainers, specialties and pricing down to that specific location — pricing is always shown in local currency so you know exactly what you'll pay before confirming. If you split your time between cities or travel regularly, you can simply change the selected city each time you book rather than being locked into one location, which makes it straightforward to keep a consistent training routine even while moving around. If your city isn't listed yet, that doesn't mean Holora has nothing for you: the Global Gym still gives you unlimited streamable training videos across every sport and level regardless of location, and you can reach out through the Contact form to let us know where you'd like to see trainers next — city coverage has expanded based on member demand before and continues to grow." },
  { q: "How do I track my training progress and analytics in the app?", a: "Your training and health data live in the Progress Analytics section of the app, which tracks heart rate, workout intensity and calories as core metrics, giving you a consistent picture of how hard you're actually working session over session rather than relying on how a workout felt. To get the most accurate picture, connect a wearable from Analytics > Connect Device — Holora integrates with common wearables, so heart rate, sleep and recovery data can sync automatically instead of requiring manual entry. That same data also feeds the AI Performance & Longevity tools, which use it to build and adapt your four-week AI-Powered Training plan around your sleep, HRV, stress and recovery levels, and to generate predictive performance and injury-risk forecasting. Ultra members get an additional layer on top of this through Advanced Performance Intelligence, which provides deeper AI optimisation and more advanced recovery and readiness tracking than the standard analytics available to Elite members. In short, the more consistently you log activity or keep a wearable connected, the sharper and more personalised the insights, recommendations and forecasts the app generates for you become over time." },
  { q: "What is T.A.Y.S. and how do I use it?", a: "T.A.Y.S. stands for Trainer At Your Service, and it functions as an AI co-pilot built into the app that connects you to real, verified human trainers rather than replacing them. In practice, this means T.A.Y.S. sits between you and the trainer network: it can help direct your questions, guide you toward relevant content or trainers based on what you're asking, and streamline the process of getting expert input without you needing to manually search through profiles every time. It works alongside Book Your Trainer and the app's direct trainer messaging, so a question that needs a real expert can move from T.A.Y.S. straight into a conversation with one. Because T.A.Y.S. is explicitly built to connect AI with human expertise rather than substitute for it, the end result you get is still grounded in real trainer knowledge, just delivered more efficiently. You'll find T.A.Y.S. woven through the app wherever a trainer connection is useful — for quick guidance, for surfacing the right expert for a specific question, and as a starting point before booking a full session through Book Your Trainer if your question needs more than a quick answer." },
  { q: "How do I contact support if I need help with something not covered here?", a: "If you can't find what you need in the Help Center search above, Holora offers a few direct ways to reach a real person depending on what you need. For general questions, account issues, or anything not specific to being a trainer, email hello@holoraperformance.com — we reply within one business day. You can also use the Contact form to describe your issue or project in more detail and have our team follow up. If you are a trainer with a question specifically about your TrainerConsole, a booking, or a payout, Trainer Support via your Account page is the fastest route, since it connects you to the team equipped to handle trainer-side account and payment issues rather than general member support. When reaching out, it helps to include your account email, the device or platform you're using (web or mobile), and as much detail as possible about what you were trying to do and what happened instead — that lets our team resolve things faster without a lengthy back-and-forth. Holora Performance is run by Holora LTD, based in Limassol, Cyprus, and Holora Performance LLC, based in Doha, Qatar, and our support team covers both regions." },
]

const channels = [
  { title: 'Email Support', description: 'hello@holoraperformance.com — we typically reply within one business day.', href: 'mailto:hello@holoraperformance.com', cta: 'Send an Email' },
  { title: 'Contact Form', description: 'Tell us about your issue or project and our team will follow up.', to: '/contact', cta: 'Open Contact Form' },
  { title: 'Trainer Support', description: 'Trainer-specific help with TrainerConsole, bookings and payouts.', to: '/account', cta: 'Go to My Account' },
]

export default function Support() {
  const [query, setQuery] = useState('')

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return helpTopics
    return helpTopics.filter((t) => `${t.q} ${t.a}`.toLowerCase().includes(q))
  }, [query])

  return (
    <>
      <PageHero eyebrow="Support" title="Help Center" subtitle="Find answers below, or get in touch with our team directly." />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Help Topics" title="Search our help articles" index={0} />

          <Reveal className="mt-8">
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
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search help topics — e.g. booking, coins, membership..."
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
              />
            </div>
          </Reveal>

          <div className="mt-8 max-w-3xl">
            {filteredTopics.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-white/60">
                No help articles match "{query}" — try a different term or{' '}
                <Link to="/contact" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
                  contact our team
                </Link>
                .
              </p>
            ) : (
              <FAQAccordion items={filteredTopics} />
            )}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Get In Touch" title="Talk to a real person" index={1} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-3">
            {channels.map((c, i) => (
              <StaggerItem key={c.title} className="card flex flex-col">
                <h3 className="font-display font-bold text-brand-purple dark:text-white">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-white/70">{c.description}</p>
                {c.href ? (
                  <a href={c.href} className="btn-purple mt-5">
                    <span>{c.cta}</span>
                  </a>
                ) : (
                  <Link to={c.to} className="btn-purple mt-5">
                    <span>{c.cta}</span>
                  </Link>
                )}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CTABanner
        eyebrow="Still Need Help"
        title="Contact our support team"
        subtitle="We typically respond within one business day."
        ctaLabel="Contact Support"
        to="/contact"
      />
    </>
  )
}
