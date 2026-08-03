import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'

const faqs = [
  { q: 'What services do you offer?', a: 'Holora Performance operates as a single, connected ecosystem rather than a bundle of separate tools, so every service you use feeds into the same picture of you. On the app, that means a sports and health tracker paired with an AI coach that reads your training, nutrition, macros, hydration, recovery and sleep and translates the numbers into next actions. Around that core, we offer online and in-person training with real coaches across cities including Doha, Dubai, Abu Dhabi, Berlin, London and Paris, plus sport and wellness events, trainer-led workshops and masterclasses, and flexible sports memberships. You will also find a community chat, a Q&A channel where you can put questions directly to verified trainers and experts, consulting for gyms and studios, dedicated MMA and combat-fitness programs, and certification pathways for trainers and facilities. It all sits under six pillars — Elite Athletic Training, Precision Nutrition, Recovery Science, Longevity Optimization, Global Trainer Access and Performance Commerce — unified by AI working alongside real human expertise, so whether you train once a week or compete professionally, the platform grows with you.' },
  { q: 'What recovery services do you offer?', a: 'Recovery at Holora is never treated as an afterthought bolted onto a workout plan — it is designed alongside your training and nutrition from day one, so the three move in step rather than working against each other. That starts with rehab-specific recovery plans built for your actual movement patterns and goals, and extends into our broader Recovery & Wellbeing tools, which take a holistic view of health optimization and translate it into clear insights and reports rather than raw numbers you have to interpret yourself. Progress Analytics tracks the physical signals that matter most for recovery — heart rate, workout intensity, calories burned — and syncs with common wearables so the data updates automatically as you train. For Elite and Ultra members, this is extended further through AI Performance & Longevity, which layers on deeper readiness tracking and higher-level performance insight so you know not just how hard you trained, but how ready your body is to do it again. The result is a recovery approach grounded in your own data, guided by AI, and, where needed, backed by real trainers who can adjust your plan.' },
  { q: 'What does the app offer for MMA?', a: 'MMA and combat sport are woven deeply into the Holora ecosystem, not treated as a side category. Inside the app you get access to fighter-led workshops taught by real competitors, a library of more than 200 combat discipline techniques spanning striking, grappling and conditioning, and entry to Fight Club, our dedicated space for combat training content. Category filters let you narrow straight into MMA, Muay Thai, Boxing, BJJ or Kickboxing alongside more general Personal Training and Family Training options, so whether you are a complete beginner or already competing, you can find sessions pitched at your level. For Ultra members, this goes a step further through our masterclasses, which let aspiring athletes train alongside professional UFC fighters, boxers and elite athletes rather than simply watching pre-recorded drills. Behind the scenes, our HTM studio-licensing program standardizes fighter-created programs into certified class formats, meaning the techniques you learn on Holora are the same ones being taught and certified in partner gyms and studios around the world.' },
  { q: 'How much do services cost?', a: 'Pricing at Holora flexes with what you actually use, so there is no single number that covers everyone. On the membership side, Free gives you a genuine starting point — a profile, access to the global community, event discovery and a preview of Global Gym content — at no cost. Elite unlocks the full platform, including unlimited training videos across every sport, level and discipline, our Training and Nutrition Systems, AI Performance & Longevity, and 30 Monthly Coins to spend asking trainers questions or unlocking premium content, backed by a 7-day free trial. Ultra sits above that with Advanced Performance Intelligence, Priority Access, 80 Monthly Coins and an annual Holora Performance Pack. Beyond membership, one-to-one services such as personal training, massage, nutrition consultations, physiotherapy, yoga and boxing sessions are priced individually depending on the trainer, the city and the session type, with bundles of 8, 12, 14 or 16 sessions available for better value if you are training regularly. Reach out through the form below or email us directly and our team will confirm the exact pricing for your city and goals.' },
  { q: 'What platforms do you work with?', a: 'Holora Performance is built to sit inside the tools and devices you already use, not to force you into a closed system. The platform runs on both web and mobile, so your training history, nutrition logs and messages stay in sync whether you are planning a session at your desk or checking in from the gym floor. It integrates with common wearables to pull in real-time data on heart rate, workout intensity and calories for Progress Analytics, and connects with everyday calendar tools through two-way Google Calendar sync, so a session booked through Holora appears automatically in your personal schedule and the other way around. On the trainer side, the TrainerConsoleCalendar mirrors this with month and day views, automatic "AUTO" bookings pulled straight from client activity, and a manual appointment option for anything booked outside the app. Together, this means your data, your schedule, and the schedule of the trainer you are working with all stay aligned across every device you use, without needing to manually re-enter anything twice.' },
  { q: 'What is included in the Free plan?', a: 'You do not need to commit to anything to start exploring Holora. The Free plan gives you a full profile so you can join the global Holora community and connect with other athletes and trainers from day one. From there, you can discover sport, fitness, dance and wellness events happening worldwide, and get a genuine preview of what Global Gym has to offer before deciding whether to upgrade. Free members also get basic fitness and nutrition logging tools, so you can start tracking workouts and meals immediately, along with access to our blog and educational content covering training, nutrition and longevity topics. If you like sharing your progress, you can post updates directly to WhatsApp or Instagram straight from the platform. It is designed as a real, useful entry point rather than a stripped-down trial — enough to build a habit and see how the ecosystem fits into your routine before you consider stepping up to Elite or Ultra for the full training and AI toolset.' },
  { q: 'What do I get with Elite membership?', a: 'Elite is where Holora becomes a full training partner rather than just a tracking app. Membership unlocks the complete Global Gym, meaning unlimited training videos across every sport, level and discipline, taught by professional trainers based around the world — not a limited preview. Alongside that you get our full Training System and Nutrition System, working together with AI Performance & Longevity to turn your day-to-day data on sleep, recovery and effort into a coherent plan rather than isolated numbers. Elite also opens up Community & Growth features, connecting you with training buddies, challenges and the wider Holora community. Each month you receive 30 Monthly Coins, which you can spend asking trainers direct questions, unlocking premium answers and content, entering premium challenges, or tipping trainers whose guidance you have found valuable. Every new Elite membership starts with a 7-day free trial, so you can experience the full training and nutrition system risk-free before deciding whether it is the right fit for your goals.' },
  { q: 'What makes Ultra different from Elite?', a: 'Ultra, short for Holora Ultra Performance, is built for people who want to push past general training guidance into genuinely advanced performance work. It includes everything in Elite — the full Global Gym, Training and Nutrition Systems, and Community & Growth — then layers on Advanced Performance Intelligence, giving you deeper AI optimisation, more sophisticated recovery and readiness tracking, and higher-level performance insight than the standard AI Performance & Longevity tools provide. Ultra members also get Priority Access and Premium Ecosystem Access across the platform, along with what we call Coaching Advantages, giving you a stronger connection into our Global Trainer Network. Monthly Coins jump from 30 to 80, giving you significantly more room to ask trainers questions, unlock premium content and enter premium challenges. Ultra is also the tier that unlocks our masterclasses, where you can train alongside professional UFC fighters, boxers and elite athletes rather than simply following recorded sessions. Once a year, Ultra members also receive a physical Holora Performance Pack, including a shirt, water bottle and training towel.' },
  { q: 'How do I book a trainer through Holora?', a: 'Booking a trainer through Holora is handled through our Book Your Trainer, or BYT, flow, designed to be simple whether you are training locally or in a city you are only visiting. You start by selecting your city — currently including hubs such as Doha, Dubai, Abu Dhabi, Berlin, London and Paris — then filter available trainers by specialty, ratings and bio to find someone whose background genuinely matches what you need. Once you have chosen a trainer, you pick a date, time and location that works for you, and confirm everything with secure payment in local currency, so there is no confusion over conversion or hidden fees. Session types available through BYT go well beyond standard personal training, covering massage, nutrition consultations, physiotherapy, yoga and boxing. If you plan to train regularly with the same coach, session bundles of 8, 12, 14 or 16 sessions are available, which can work out better value than booking one at a time. Every trainer you can book through BYT sits within our verified Global Trainer Network.' },
  { q: 'Can I train with Holora if I am not a professional athlete?', a: 'Absolutely — Holora is built as an operating system for holistic performance for everyone, not only for competitive or professional athletes. The Global Gym spans every sport, level and discipline, so beginners and lifelong amateurs sit alongside advanced competitors, each finding content pitched at the right intensity. Category filters such as Personal Training and Family Training make it easy to find sessions suited to a household or a first-timer rather than only high-performance training. For older adults, our Thrive 60+ program is designed specifically around the needs of senior members, covering safe, effective movement and long-term health rather than peak athletic output. Community features like training buddies, group challenges and chat make it easy to stay motivated without needing to compete at an elite level, and our Q&A tools let anyone put questions directly to verified trainers and experts, regardless of experience. Whether your goal is simply moving more, recovering from an injury, or building a lifelong habit, the same AI-guided, human-backed ecosystem applies to you as much as it does to a professional fighter.' },
  { q: 'What is T.A.Y.S.?', a: 'T.A.Y.S. stands for Trainer At Your Service, and it is the AI co-pilot at the center of the Holora experience. Rather than working as a generic chatbot, T.A.Y.S. is built to connect you directly to verified trainers within our Global Trainer Network, bridging the gap between automated guidance and real human expertise. It draws on the same intelligent AI that underpins the wider platform — analyzing your training, nutrition, macros, hydration, recovery, sleep and broader lifestyle to build a complete picture of where you stand, then explaining what that data actually means rather than just displaying numbers on a dashboard. From there, T.A.Y.S. helps you decide what to do next, whether that is adjusting a workout, tightening up your nutrition, or flagging when it might be time to bring in a real trainer for hands-on guidance. It is this combination — AI that understands context, paired with access to genuine coaching expertise — that we mean when we describe Holora as blending artificial intelligence with human expertise, rather than replacing one with the other.' },
  { q: 'Do you offer masterclasses with professional fighters and athletes?', a: 'Yes — this is one of the most distinctive parts of the Ultra tier. Masterclasses give aspiring athletes the chance to train alongside professional UFC fighters, boxers and elite athletes directly, rather than only watching recorded content from a distance. These sessions sit alongside our broader fighter-led workshops, which run through the app and cover the same 200-plus combat discipline techniques available through Fight Club, taught by people who compete at the highest level of their sport. Behind these programs is HTM, our studio-licensing system, which standardizes fighter-created training programs into certified class formats so gyms and studios can license and teach them consistently, with trainer certifications, recertification and audits, and royalties flowing back to the fighters who created the material. In practice, that means the techniques and drills you learn in a Holora masterclass are not one-off content — they are part of a certified curriculum being taught in partner studios worldwide, giving you a genuine link between grassroots training and professional-level instruction.' },
  { q: 'Where can I reach Holora directly, and where are you based?', a: 'The fastest way to reach us is by email at hello@holoraperformance.com — our team monitors it directly and will follow up on questions about memberships, trainer bookings, partnerships or anything else covered on this page. You are also welcome to use the contact form above, which routes straight to the same team. Holora operates from two offices that reflect our global focus: Holora LTD, our Cyprus entity, based at Stratigou Timagia 17, Palmyra Court Office 202, 3101 Limassol, Cyprus, and Holora Performance LLC, our Qatar entity, based at the QFC Business Centre, QFC Tower 1, West Bay, Doha, Qatar. Having a footprint in both Europe and the Gulf reflects how the platform itself works — trainers, athletes and studios connect through Holora from cities across the world, from Limassol and Doha to Dubai, Abu Dhabi, Berlin, London and Paris, and our team is set up to support that same international reach, whichever office is closest to you.' },
]

const initialForm = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Have a project in mind?"
        subtitle="Reach out and our team will get back to you shortly."
      />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Get In Touch" title="Contact Us" index={0} />
            <p className="mt-6 max-w-[42ch] leading-relaxed text-slate-600 dark:text-white/70">
              Whether you're an athlete, a trainer, a studio, or a brand — we'd love to hear from
              you.
            </p>
            <a
              href="mailto:hello@holoraperformance.com"
              className="mt-4 inline-block border-b-2 border-brand-gold/40 pb-0.5 text-lg font-bold text-brand-purple transition-colors hover:border-brand-gold dark:text-brand-gold"
            >
              hello@holoraperformance.com
            </a>

            <div className="mt-10 space-y-6">
              <div className="border-l-2 border-brand-gold/40 pl-4">
                <h3 className="text-sm font-bold uppercase tracking-wide text-brand-purple dark:text-white">Cyprus Office</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/70">Holora LTD</p>
                <p className="text-sm text-slate-600 dark:text-white/70">Stratigou Timagia 17, PALMYRA COURT Office 202</p>
                <p className="text-sm text-slate-600 dark:text-white/70">3101 Limassol, Cyprus</p>
              </div>
              <div className="border-l-2 border-brand-gold/40 pl-4">
                <h3 className="text-sm font-bold uppercase tracking-wide text-brand-purple dark:text-white">Qatar Office</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-white/70">Holora Performance LLC</p>
                <p className="text-sm text-slate-600 dark:text-white/70">QFC Business Centre Office No. 4, QFC Tower 1</p>
                <p className="text-sm text-slate-600 dark:text-white/70">West Bay, Doha, Qatar</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-brand-nightsoft">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-2xl font-black text-brand-purpledark">
                  ✓
                </div>
                <h3 className="font-display text-2xl font-bold text-brand-purple dark:text-white">Thanks, we'll be in touch!</h3>
                <p className="mt-2 max-w-sm text-slate-600 dark:text-white/70">
                  We've received your message and someone from our team will reply to you soon.
                </p>
                <MagneticButton
                  as="button"
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setSubmitted(false)
                  }}
                  className="btn-purple mt-6"
                >
                  <span>Send Another Message</span>
                </MagneticButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-brand-purple dark:text-white">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-brand-purple dark:text-white">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-brand-purple dark:text-white">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-brand-purple dark:text-white">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <MagneticButton as="button" type="submit" className="btn-purple w-full">
                  <span>Send Message</span>
                </MagneticButton>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={1} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  )
}
