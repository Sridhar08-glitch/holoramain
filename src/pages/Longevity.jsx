import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import TextReveal from '../components/motion/TextReveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'
import ImageReveal from '../components/motion/ImageReveal.jsx'
import BentoImageTile from '../components/BentoImageTile.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const categories = ['Recovery', 'Nutrition', 'Sport', 'Preventive Health', 'Brain Stimulation', 'Environmental & Social Factors']

const tips = [
  {
    category: 'Recovery',
    title: 'Apple Cider Vinegar Foot Baths',
    body: 'Antibacterial and antifungal benefits, softens skin, reduces odor, and offers relaxation and pain relief.',
    usage: 'Mix at a 1:2–1:3 ratio of vinegar to water at 38–40°C, soak for 15–20 minutes, 1–3 times per week, and moisturize after. Optional add-ins: Epsom salt, tea tree oil, lavender oil, peppermint oil, baking soda, chamomile or rosemary, and honey.',
  },
  {
    category: 'Preventive Health',
    title: 'Gym Towel Hygiene',
    body: 'A clean towel prevents the spread of bacteria and fungus, reduces slipping, and protects equipment from sweat and oils. Wiping down machines before and after use is simple gym etiquette that keeps shared spaces safe and pleasant for everyone.',
  },
  {
    category: 'Sport',
    title: 'Proper Breathing During Sports',
    body: 'Diaphragmatic breathing, steady nasal inhale and mouth exhale, and good posture. Breathing exercises help build endurance and reduce fatigue and dizziness.',
  },
]

// Bento-with-photography tiles mapped 1:1 to the discipline categories above,
// so every real category already on the page gets a real photo — no new
// marketing copy, just the existing category labels paired with imagery.
const longevityGallery = [
  { title: 'Recovery', note: 'Restorative practice for lasting performance.', image: '/assets/sport-yoga-sunset.jpg', direction: 'left' },
  { title: 'Sport', note: 'Movement as medicine, at every level.', image: '/assets/sport-boxing-ring.jpg', direction: 'right' },
  { title: 'Preventive Health', note: 'Functional strength that protects long-term mobility.', image: '/assets/trainer-theresa.jpg', direction: 'left' },
  { title: 'Brain Stimulation', note: 'Coordination and rhythm work for a sharper mind.', image: '/assets/trainer-yulia-dance.jpg', direction: 'right' },
  { title: 'Environmental & Social Factors', note: 'Training alongside others, built into the routine.', image: '/assets/group-training.jpg', direction: 'left' },
]

const bentoSpan = (i) => {
  if (i === 0) return 'sm:col-span-2 lg:row-span-2'
  return ''
}

const faqs = [
  { q: 'What is longevity?', a: 'At Holora, longevity is not simply about adding years to a life — it is about making sure those years are lived well, with strength, mobility, clarity and energy intact for as long as possible. That distinction matters, because a long life without health is not really the goal most people are chasing; a longer healthspan, where the body and mind keep functioning at a high level, is. Holora treats longevity as the practice of protecting that healthspan deliberately, through the everyday choices made around movement, food, rest, stress and connection, rather than something that only becomes relevant later in life. This is why Holora\'s Life Hacks content spans categories as varied as Recovery, Nutrition, Sport, Preventive Health, Brain Stimulation and Environmental & Social Factors — because healthy longevity is built from many small, compounding habits across every part of daily life, not a single supplement, workout or diet. Whether you are twenty-five and training for performance or sixty and training to stay independent, the underlying goal is the same: more good years, not just more years.' },
  { q: 'How can Holora help with longevity goals?', a: 'Holora approaches longevity the same way it approaches athletic performance — by combining intelligent AI with real human expertise rather than relying on either alone. The platform tracks training, nutrition, macros, hydration, recovery and sleep to build a complete, connected picture of your lifestyle, then goes a step further by explaining what that data actually means for you, rather than leaving you to interpret raw numbers on your own. For Elite and Ultra members, this is deepened through AI Performance & Longevity and Advanced Performance Intelligence, which add more sophisticated recovery and readiness tracking and higher-level insight into how daily habits are shaping long-term health. Because the same ecosystem also connects members to Holora\'s Global Trainer Network, you are never limited to algorithm-only guidance — you can bring in a qualified trainer, nutritionist or physiotherapist who can see your performance data and build a personalized plan around it. Add in the Hints & Tips content, covering everything from recovery rituals to preventive habits, and Holora becomes a genuine day-to-day partner in extending healthspan, not just a tracker that logs it after the fact.' },
  { q: 'What factors influence longevity?', a: 'Longevity is shaped by a wide mix of factors, and Holora\'s holistic approach reflects that by organizing content around several distinct pillars rather than treating health as one-dimensional. A balanced diet and regular physical activity form the foundation, but they sit alongside factors that are just as important and often overlooked: avoiding smoking and excess alcohol, managing stress effectively, and prioritizing consistent, quality sleep. Preventive screenings play a critical role too, catching potential issues early rather than reacting once something has already progressed. Beyond the physical, social connection and mental stimulation are treated as genuine pillars of longevity in their own right, not afterthoughts — isolation and an under-stimulated mind can undermine even a strong physical routine. This is reflected directly in the content categories: Recovery, Nutrition, Sport, Preventive Health, Brain Stimulation, and Environmental & Social Factors. Rather than focusing on a single lever, Holora\'s Life Hacks content is built to address all of these areas together, because sustainable healthy longevity comes from the combination, not from optimizing any one factor in isolation.' },
  { q: 'How do lifestyle choices affect longevity?', a: 'Longevity is rarely determined by one dramatic decision — it is built from small, repeated choices that compound quietly over months and years. A consistent training routine, a genuinely balanced diet, sufficient sleep and effective recovery each seem minor on any single day, but stacked together over time they meaningfully extend healthspan and protect against the kind of decline that catches up with people later in life. This is exactly why Holora frames its longevity content as practical, repeatable life hacks rather than one-off interventions. Something as simple as proper breathing technique during exercise, using diaphragmatic breathing and steady nasal inhales with mouth exhales, can reduce fatigue and dizziness and build real endurance over time when practiced consistently. Equally, small hygiene habits like using a clean gym towel protect against bacteria and fungus exposure session after session. None of these choices feel significant in isolation, but Holora\'s approach is built on the understanding that healthy longevity is the sum of consistent daily decisions, not a single transformation — which is why the platform\'s tools are designed to support the habit, not just the moment.' },
  { q: 'Is genetics a major determinant?', a: 'Genetics undeniably play a role in longevity, but they are only one part of a much bigger picture, and Holora\'s approach is built around the parts that can actually be influenced. Lifestyle factors — a balanced diet, regular activity, avoiding smoking and excess alcohol, effective stress management, quality sleep, preventive screenings, strong social connection and ongoing mental stimulation — are all within personal control, day to day, in a way genetic predisposition simply is not. That is precisely why Holora\'s Life Hacks content and longevity tools focus almost entirely on these modifiable factors rather than on things that cannot be changed. Practical, grounded habits like proper breathing technique to build endurance, gym hygiene practices to reduce exposure to bacteria and fungus, or restorative rituals like an Apple Cider Vinegar foot bath after a hard training block are all small examples of the same principle: consistent lifestyle choices are levers anyone can pull today, regardless of starting genetics. Holora is built to help members pull those levers consistently, with AI-guided insight and real trainer support behind them.' },
  { q: 'What habits promote a longer life?', a: 'A handful of consistent habits do most of the heavy lifting when it comes to healthy longevity, and they form the backbone of Holora\'s longevity content. Regular physical activity and a balanced diet sit at the core, supported by avoiding smoking and excess alcohol, both of which place a well-documented, ongoing burden on long-term health. Quality sleep is just as essential, since it underpins recovery, hormone regulation and the ability to sustain every other healthy habit. Strong social connections matter more than people often assume — Environmental & Social Factors is treated as one of Holora\'s core longevity categories precisely because isolation can undercut even a strong physical routine. Beyond the big-picture habits, small daily practices reinforce the same goals: proper breathing technique during exercise, using diaphragmatic, nasal-in and mouth-out breathing to build endurance and reduce fatigue; simple gym hygiene, such as using and washing a personal towel, to protect against bacteria and fungus; and restorative rituals such as an Apple Cider Vinegar foot bath a few times a week to support skin health and relaxation after training. None of these habits work in isolation — together, they are what sustainable longevity looks like in practice.' },
  { q: 'Why does mental health matter for longevity?', a: 'Mental wellbeing is not a side note to physical longevity — it is one of the drivers behind it. Stress that goes unmanaged keeps stress hormones elevated, which in turn disrupts sleep quality, slows recovery, and makes it harder to stay consistent with training and nutrition, even when intentions are good. This is why stress management and quality sleep sit alongside diet and exercise as core longevity factors in Holora\'s holistic approach, rather than being treated as separate wellness add-ons. Mental stimulation and social connection carry similar weight: staying mentally engaged and maintaining real relationships are both included as standalone pillars in the longevity framework, reflected directly in categories like Brain Stimulation and Environmental & Social Factors. The relationship runs in both directions — physical habits like regular activity and good sleep support mental health, and a stable mental state makes it far easier to sustain the physical habits that protect the body over the long term. Holora\'s approach treats these as one connected system rather than isolated boxes to check, because in practice, that is how they actually function.' },
  { q: 'What is the Apple Cider Vinegar foot bath tip about?', a: 'This is one of the practical recovery rituals featured in Holora\'s Hints & Tips content, and it is a good example of how the longevity approach favors small, repeatable habits over complicated interventions. An Apple Cider Vinegar foot bath offers antibacterial and antifungal benefits, softens skin, helps reduce odor, and provides genuine relaxation and pain relief after a hard day of training or standing on your feet. To try it, mix vinegar and water at roughly a 1:2 to 1:3 ratio, warmed to around 38–40°C, and soak for 15 to 20 minutes, ideally one to three times a week, moisturizing afterward to lock in the benefit. It can be adapted with optional add-ins like Epsom salt for muscle relief, tea tree or lavender oil for their calming and antimicrobial properties, peppermint oil for a cooling effect, baking soda, chamomile or rosemary, or a touch of honey. It is a simple, low-cost example of the kind of Recovery-category content found throughout Holora\'s longevity section — small rituals grounded in real benefit, designed to fit into an already busy training routine.' },
  { q: 'Why does gym hygiene matter for longevity?', a: 'It is easy to overlook, but gym hygiene is a genuine part of a sustainable longevity routine, which is why it is covered directly in Holora\'s Hints & Tips content under Preventive Health. A clean gym towel does more than keep you comfortable — it actively prevents the spread of bacteria and fungus between you, equipment and other members, reduces the risk of slipping during a session, and protects shared equipment from sweat and oils that can degrade padding and grips over time. Wiping down machines and mats before and after use is basic gym etiquette, but it also directly reduces personal exposure to whatever the last person left behind, which matters over months and years of consistent training. None of this is glamorous, but consistent hygiene habits are a clear example of Holora\'s broader philosophy: longevity is built from unglamorous, repeated choices rather than dramatic interventions. Treating a clean towel and a wiped-down bench as part of your training routine, not an afterthought, is a small but real contribution to staying healthy for the long run.' },
  { q: 'How should I breathe during exercise for better endurance?', a: 'Breathing technique is one of the most underrated tools in a longevity-focused training routine, which is why it features directly in Holora\'s Hints & Tips content. The core principle is diaphragmatic breathing — breathing from the belly rather than shallowly from the chest — combined with a steady rhythm of nasal inhales and mouth exhales, paired with good posture throughout the movement. This pattern helps you take in more oxygen per breath and manage exertion more efficiently, rather than gasping erratically as fatigue sets in. Practiced consistently, dedicated breathing exercises help build genuine endurance over time and reduce the fatigue and dizziness that often show up midway through a hard session, particularly for people newer to sustained training. It is a good example of how small technical adjustments, layered onto existing training rather than replacing it, can meaningfully improve both performance and how the body handles stress during exercise. Combined with the training and recovery data Holora already tracks, refining something as fundamental as breathing is one of the simplest ways to train smarter, not just harder.' },
  { q: 'What categories does Holora\'s longevity content cover?', a: 'Holora organizes its longevity content — the Life Hacks section — around six core categories, reflecting a genuinely holistic approach to healthy aging: Recovery, Nutrition, Sport, Preventive Health, Brain Stimulation, and Environmental & Social Factors. Recovery covers restorative practices and rituals such as Apple Cider Vinegar foot baths that support the body between sessions. Nutrition and Sport speak for themselves, covering fuelling and movement. Preventive Health includes practical, everyday habits like gym hygiene and screenings that catch issues early. Brain Stimulation covers the mental and cognitive side of longevity, recognizing that a sharp mind is as much a part of healthy aging as a strong body. Environmental & Social Factors acknowledges that where and with whom you train matters — social connection and a supportive environment materially affect how sustainable habits are over time. Structuring content this way means longevity on Holora is never reduced to just diet or just exercise; each category gets its own space, with real Holora sessions and imagery mapped to each one so you can explore whichever pillar is most relevant to you right now.' },
  { q: 'Does Holora support family and prenatal wellness?', a: 'Yes — Holora\'s longevity approach is explicitly built for every stage of life, and that includes family and prenatal wellness rather than treating it as a niche add-on. The platform reflects an inclusive view of who training and longevity content is for, recognizing that the habits which support a longer, healthier life look different depending on where you are in life — whether that is training through pregnancy, staying active as a family, or supporting a senior relative through Holora\'s Thrive 60+ program. This connects to the Environmental & Social Factors category, since training alongside family or a supportive community is itself a meaningful contributor to sustainable healthy habits, not just a nice-to-have. As with every other part of Holora, the same underlying principles apply regardless of life stage: a balanced approach across activity, nutrition, recovery, sleep and social connection, adapted to what is appropriate and safe for that moment. Anyone navigating a specific life stage and unsure what is appropriate can connect with a professional through Holora\'s Global Trainer Network to build a plan suited to their exact circumstances.' },
  { q: 'How does Holora track my sleep and recovery data for longevity?', a: 'Sleep and recovery sit at the center of how Holora approaches longevity, because both are directly tied to how well the body can sustain training, repair itself, and manage stress over time. The platform\'s intelligent AI analyzes training, nutrition, macros, hydration, recovery and sleep together, rather than looking at any one metric in isolation, to build a complete picture of your lifestyle and explain what it actually means for your next decision — not just display a number on a screen. Progress Analytics adds heart rate, workout intensity and calorie data into that same picture, syncing with common wearables so information updates automatically as you go about your day, without manual entry. For Elite and Ultra members, this is extended further through AI Performance & Longevity and Advanced Performance Intelligence, which bring more advanced recovery and readiness tracking and higher-level insight into how well-rested and prepared the body actually is. Because this data is also visible to trainers within Holora\'s Global Trainer Network, you can hand a coach or nutritionist a genuinely complete picture of your recovery, rather than starting every conversation from scratch.' },
]

export default function Longevity() {
  return (
    <>
      <PageHero
        eyebrow="Life Hacks by Holora Performance"
        title="Longevity"
        subtitle="Elite performance · Lifestyle mastery · World-class access."
      >
        <div className="mt-8">
          <MagneticButton to="/services" className="btn-gold">
            <span>Download App</span>
          </MagneticButton>
        </div>
      </PageHero>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading eyebrow="Hints & Tips" title="Practical longevity, in small doses" index={0} />
          <StaggerGrid className="mt-10 grid gap-6 lg:grid-cols-3">
            {tips.map((tip) => (
              <StaggerItem key={tip.title} className="card flex flex-col">
                <span className="eyebrow-onlight">{tip.category}</span>
                <h3 className="mt-3 font-display text-lg font-bold text-brand-purple dark:text-white">{tip.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-white/70">{tip.body}</p>
                {tip.usage && (
                  <p className="mt-4 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-500 dark:bg-white/5 dark:text-white/60">
                    <span className="font-semibold text-brand-purple dark:text-brand-gold">How to use: </span>
                    {tip.usage}
                  </p>
                )}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="relative overflow-hidden bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:mx-0">
              <div
                className="absolute -inset-3 -z-10 rounded-[2.5rem] border-2 border-brand-purple/15"
                aria-hidden="true"
              />
              <div className="aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl">
                <ImageReveal
                  src="/assets/sport-prenatal.jpg"
                  alt="A supportive prenatal fitness class, part of Holora's inclusive wellness programming"
                  wrapperClassName="h-full"
                />
              </div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="font-display text-xs font-bold tracking-[0.3em] text-brand-purple/25 dark:text-white/25">
                02
              </span>
              <p className="eyebrow-onlight">Lifestyle</p>
            </div>
            <TextReveal
              as="h2"
              text="A holistic approach to a longer, healthier life"
              emphasize="longer, healthier life"
              emphasisClassName="italic text-brand-purpledark dark:text-brand-gold"
              className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight text-brand-purple dark:text-white sm:text-4xl lg:text-[2.75rem]"
            />
            <p className="mt-5 max-w-[46ch] leading-relaxed text-slate-600 dark:text-white/70">
              Balanced diet, regular activity, avoiding smoking and excess alcohol, stress
              management, sleep, preventive screenings, social connection, and mental
              stimulation — longevity at Holora is built for every stage of life, including
              family and prenatal wellness.
            </p>
            <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-3">
              {categories.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-brand-purple/20 bg-white px-5 py-2 text-sm font-semibold text-brand-purple transition-colors hover:border-brand-gold hover:text-brand-purpledark dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-brand-gold dark:hover:text-brand-gold"
                >
                  {c}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="The Longevity Toolkit"
            title="Every pillar, in practice"
            subtitle="The categories above, shown through real Holora sessions across recovery, movement and community."
            index={2}
          />
          <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {longevityGallery.map((tile, i) => (
              <StaggerItem key={tile.title} className={bentoSpan(i)}>
                <BentoImageTile
                  src={tile.image}
                  alt={`${tile.title} — a pillar of the Holora longevity approach`}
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

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Common Questions" title="Frequently Asked Questions" index={3} />
          <div className="mt-10 max-w-3xl">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CTABanner
        title="Have a project in mind?"
        subtitle="Reach out and let's talk about your longevity goals."
        ctaLabel="Get In Contact"
        to="/contact"
      />
    </>
  )
}
