import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import FAQAccordion from '../components/FAQAccordion.jsx'
import CTABanner from '../components/CTABanner.jsx'
import Reveal from '../components/motion/Reveal.jsx'
import MagneticButton from '../components/motion/MagneticButton.jsx'
import BentoImageTile from '../components/BentoImageTile.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const targets = ['Hotels', 'Gyms', 'Wellness Centers', 'Physiotherapy Studios', 'Retirement Homes', 'Kindergartens', 'Sports Clubs', 'Dance Studios']

const platformOfferings = [
  { title: 'Advertise Your Services', description: 'Get targeted audience exposure across the Holora platform, in front of members already looking for training, recovery and wellness services rather than a general audience.' },
  { title: 'Become a Partner', description: 'Form mutually beneficial partnerships that build visibility and credibility for your business, aligning your brand with a platform built around elite performance and holistic wellbeing.' },
  { title: 'Additional B2B Services', description: 'Content collaborations, sponsored campaigns, influencer marketing and strategic branding, all delivered through Holora\'s social and lifestyle platform. Build a presence with your target audience beyond a single ad placement.' },
  { title: 'Market Your Events', description: 'Promote your workshops, classes and events to consumers already engaged with sport, fitness and wellness content. Reach a ready-made audience instead of building one from scratch.' },
  { title: 'Become an Investor', description: 'Invest in health, sport and lifestyle startups and projects within the Holora network, with access to opportunities in a fast-growing global performance and wellness market.' },
  { title: 'Find Sponsorship Opportunities', description: 'Connect with brands seeking sponsorships aligned with health, sport and lifestyle. Build partnerships that reach an engaged, performance-minded audience.' },
]

// Bento-with-photography tiles pairing the real target-business list above
// with real Holora photography that fits each vertical.
const b2bGallery = [
  { title: 'Dance Studios', note: 'Movement and choreography programming, ready to license.', image: '/assets/trainer-yulia-dance.jpg', direction: 'left' },
  { title: 'Gyms & Sports Clubs', note: 'Strength and conditioning content built for member retention.', image: '/assets/sport-bodybuilding.jpg', direction: 'right' },
  { title: 'Wellness Centers & Physiotherapy Studios', note: 'Recovery-first programming for holistic care providers.', image: '/assets/sport-yoga-sunset.jpg', direction: 'left' },
  { title: 'Hotels & Retirement Homes', note: 'Low-impact, functional sessions for every guest and resident.', image: '/assets/trainer-theresa.jpg', direction: 'right' },
  { title: 'Kindergartens', note: 'Inclusive, family-first wellness programming.', image: '/assets/sport-prenatal.jpg', direction: 'left' },
]

const bentoSpan = (i) => {
  if (i === 0) return 'sm:col-span-2 lg:row-span-2'
  return ''
}

const networkBenefits = [
  { title: 'Advertise Effectively', description: 'Build international brand visibility across a platform used by athletes, trainers and wellness businesses worldwide, without building a presence from the ground up in each market.' },
  { title: 'Conduct Market Research', description: 'Access global trends and consumer behavior insights drawn from a community spanning sport, fitness, nutrition and wellness — real signals from the market you are trying to reach.' },
  { title: 'Generate Leads', description: 'Build your client and partnership pipeline worldwide, connecting with athletes, trainers and businesses already active on the platform. Turn visibility into a steady flow of qualified leads.' },
  { title: 'Leverage Social Media Marketing', description: "Reach audiences through Holora's social and lifestyle platform, where members already engage with sport, fitness and wellness content every day. Extend your marketing beyond your own channels." },
  { title: 'Access PR & Consulting', description: 'Get reputation and strategic communication support to help shape how your brand shows up in the health and performance space, backing your marketing so it lands with the right audience.' },
]

const faqs = [
  { q: 'Who is the Holora B2B platform for?', a: 'The Holora B2B platform is built for movement and health businesses of almost every kind — hotels, gyms, wellness centers, physiotherapy studios, retirement homes, kindergartens, sports clubs, dance studios, and other movement and health companies. What connects these very different businesses is that each one already deals in activity, recovery or wellbeing in some form, whether that is a hotel offering guest fitness programming, a retirement home organizing low-impact movement for residents, or a dance studio running classes for children. Rather than treating B2B as an afterthought, Holora built a dedicated set of offerings — advertising, partnerships, additional B2B services like content collaborations and influencer marketing, event marketing, investment opportunities and sponsorship matching — specifically around this cross-section of businesses. If your organization touches movement, recovery, wellness or health in any capacity, from a physiotherapy studio to a kindergarten running family wellness sessions, you fit the profile Holora built this platform to serve. The starting point for any of these businesses is the same: schedule a consultation with the team to explore how your organization can plug into the ecosystem.' },
  { q: 'How do I advertise my services on Holora?', a: "Advertising through Holora means placing your services in front of a targeted audience already using the platform, rather than paying for broad exposure to people with no connection to training, recovery or wellness. Because Holora's community is made up of athletes, trainers and wellness-minded members actively engaged with sport, fitness and nutrition content, an advertised service reaches people already primed to act on it, instead of competing for attention in a general feed. This is one of the core Global B2B Platform offerings — Advertise Your Services — designed specifically to give partner businesses that kind of targeted audience exposure across the site. It sits alongside the network's broader benefit of advertising effectively, which extends this targeting internationally, building brand visibility across a platform used by athletes, trainers and wellness businesses worldwide without requiring you to build a presence from the ground up in every market individually. For a hotel, gym, studio or wellness center, this means your advertising budget is working against an audience that has already opted into the exact category you operate in. To get started, schedule a consultation with the team and they will walk you through the available advertising options." },
  { q: 'How do I become a partner with Holora?', a: 'Becoming a partner is one of the core offerings on the Global B2B Platform, built around forming mutually beneficial relationships that build visibility and credibility for your business. Rather than a simple transactional listing, a partnership aligns your brand with a platform built around elite performance and holistic wellbeing, which can lend credibility to a gym, wellness center or physiotherapy studio looking to strengthen its positioning in a competitive local market. The benefit runs in both directions — Holora gains a trusted business in a given category or city, and your business gains association with a platform recognized across sport, fitness and wellness. This kind of partnership can work alongside other B2B offerings too, such as advertising your services or marketing your events, so a partnership is often not a single static arrangement but the starting point for a broader relationship with the network. If you run a business in one of the categories Holora serves — hotels, gyms, wellness centers, physiotherapy studios, retirement homes, kindergartens, sports clubs or dance studios — reaching out to schedule a consultation is the direct route into exploring what a partnership could look like for your organization specifically.' },
  { q: 'What additional B2B services does Holora offer beyond advertising?', a: "Beyond straightforward advertising, Holora's Additional B2B Services cover content collaborations, sponsored campaigns and influencer marketing, all delivered through Holora's social and lifestyle platform rather than a single ad placement. A content collaboration might mean co-creating training, nutrition or recovery content that carries your brand alongside Holora's, giving your business a more substantial presence than a static banner ad. Sponsored campaigns let you back a specific initiative, event or piece of content with your brand attached, while influencer marketing connects you with the trainers, coaches and athletes already active across the platform, whose audiences trust their recommendations. Together, these services support strategic branding — building a presence with your target audience over time rather than a single, isolated moment of visibility. This matters most for businesses whose value is hard to communicate through a single image or line of ad copy, such as a physiotherapy studio explaining its treatment philosophy or a dance studio showcasing its teaching style. If any of these formats sound like a better fit than standard advertising, schedule a consultation and the team can help determine which combination suits your goals." },
  { q: 'How can I market my events through Holora?', a: 'Market Your Events is one of the core Global B2B Platform offerings, built to promote your workshops, classes and events to consumers who are already engaged with sport, fitness and wellness content. Instead of building an audience from scratch for every event you run, this offering puts your event in front of people who have already opted into the categories your event falls under, whether that is a fitness class, a wellness workshop, or a dance studio showcase. This is particularly valuable for businesses such as gyms, sports clubs and dance studios that run recurring events or classes and need a reliable, repeatable way to reach new attendees without relying solely on existing foot traffic or local word of mouth. It also complements the individual trainer-level Events Platform available elsewhere on Holora, meaning a business can market its own events at the organizational level while trainers working with or for that business can promote their own workshops and sessions in parallel. If your business regularly runs classes, workshops or events and you want them reaching a wider, relevant audience, schedule a consultation to discuss how event marketing works within the B2B platform.' },
  { q: 'How do I become an investor in Holora\'s network?', a: 'Become an Investor is one of the six core offerings on the Global B2B Platform, giving investors the opportunity to invest in health, sport and lifestyle startups and projects within the Holora network. This gives investors access to opportunities in a fast-growing global performance and wellness market, connecting capital with businesses and projects already operating inside a network built around elite performance and holistic wellbeing. Rather than approaching the health and wellness sector cold, an investor working through Holora is looking at projects that are already part of an established ecosystem spanning training, nutrition, recovery and longevity. This can appeal to investors specifically interested in the health, sport and lifestyle categories, since the projects surfaced through this route are aligned with the same audience and market Holora itself serves. As with the other B2B offerings, the starting point is the same regardless of which opportunity interests you — schedule a consultation with the Holora team, who can walk through the current landscape of investment opportunities within the network and how they align with your investment focus and criteria.' },
  { q: 'How do I find sponsorship opportunities through Holora?', a: 'Find Sponsorship Opportunities is one of the core Global B2B Platform offerings, built to connect brands with sponsorships aligned to health, sport and lifestyle. For a brand looking to associate itself with performance, wellness or athletic achievement, this offering matches you with opportunities already inside a network built specifically around those themes, rather than requiring you to identify and approach individual events, trainers or organizations independently. The aim is to build partnerships that reach an engaged, performance-minded audience — people already following training, nutrition and recovery content are a different, more receptive audience than a general consumer base for a brand whose products or services relate to health and performance. This can range from sponsoring an event promoted through the platform to backing content or campaigns run by trainers and partner businesses within the network. Because Holora already spans hotels, gyms, wellness centers, physiotherapy studios, sports clubs and dance studios, sponsorship opportunities can be matched to the specific vertical or audience segment most relevant to your brand. Schedule a consultation to discuss the sponsorship opportunities currently available and how they align with your brand\'s goals.' },
  { q: 'What are the overall benefits of joining the Holora B2B network?', a: 'Joining the network brings together five distinct benefits: advertising effectively, conducting market research, generating leads, leveraging social media marketing, and accessing PR and consulting services. Advertising effectively means building international brand visibility across a platform used by athletes, trainers and wellness businesses worldwide, without having to establish a presence in each market individually. Market research gives you access to global trends and consumer behavior insights drawn from a community spanning sport, fitness, nutrition and wellness — real signals from the exact market you are trying to reach, rather than generic industry data. Lead generation helps build your client and partnership pipeline worldwide by connecting you with athletes, trainers and businesses already active on the platform. Social media marketing lets you reach audiences through Holora\'s own social and lifestyle platform, extending your marketing beyond your existing channels. And PR and consulting support helps shape how your brand shows up in the health and performance space, backing your marketing efforts with strategic communication guidance. Together, these five benefits are designed to help your organization accelerate, increase its impact, and establish its presence in the global performance marketplace.' },
  { q: 'How does Holora support market research for partner businesses?', a: 'Conducting market research is one of the five core benefits of joining the Holora network, and it works by giving partner businesses access to global trends and consumer behavior insights drawn directly from a community spanning sport, fitness, nutrition and wellness. Rather than relying on generic third-party industry reports, this data reflects the actual behavior of the audience your business is trying to reach — how members engage with training content, what wellness topics generate interest, and how consumer preferences shift across different regions and demographics within the network. For businesses such as gyms, wellness centers or physiotherapy studios trying to understand where demand is heading, this kind of real, platform-native insight can be more directly useful than broad market surveys disconnected from the audience you actually serve. It also pairs naturally with the platform\'s other benefits — insights gathered through market research can directly inform how you advertise, which events you choose to market, or which partnerships and sponsorships make the most sense for your business. Schedule a consultation to learn more about how market research access works as part of the wider B2B network.' },
  { q: 'How does lead generation work through the B2B network?', a: "Generate Leads is one of the five core benefits available to businesses that join the Holora network, and it works by helping you build a client and partnership pipeline worldwide. Because you are connecting with athletes, trainers and businesses already active on the platform, the leads generated are people and organizations that have already engaged with sport, fitness, nutrition or wellness content, rather than a cold audience with no existing interest in your category. This matters particularly for businesses such as physiotherapy studios, sports clubs or dance studios that depend on a steady flow of new clients or partnership opportunities to grow, since it turns visibility on the platform into a concrete, ongoing pipeline rather than sporadic, one-off inquiries. Lead generation also works alongside the network's other benefits — a business advertising its services or marketing an event through the platform is simultaneously building the same lead pipeline this benefit describes, since exposure and interest naturally translate into inquiries. For any business looking to expand its client base or find new partnership opportunities internationally, this is one of the most direct, practical reasons to join the network. Schedule a consultation to explore it further." },
  { q: 'How do I get started — is there a cost to schedule a consultation?', a: 'Getting started with the Holora B2B platform begins with scheduling a consultation, the single entry point for every offering described across the platform — advertising your services, becoming a partner, accessing additional B2B services, marketing your events, becoming an investor, or finding sponsorship opportunities. During this consultation, the Holora team can walk through which combination of offerings and network benefits — effective advertising, market research, lead generation, social media marketing, or PR and consulting — best fits your specific business and goals, whether you run a hotel, gym, wellness center, physiotherapy studio, retirement home, kindergarten, sports club, dance studio or another movement and health business. Because the platform spans such a wide range of business types and offerings, no two consultations look identical; a dance studio interested in event marketing has very different needs from a hotel chain exploring a long-term partnership. The theme across the whole B2B platform is captured directly in its messaging — accelerate, increase and establish — meaning the goal is to grow your reach, increase your impact, and establish your presence in the global performance marketplace. Reach out through the Contact page to schedule your consultation and begin that conversation.' },
]

export default function B2B() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="B2B"
        subtitle="Discover opportunities with our B2B platform, built for hotels, gyms, wellness centers, physiotherapy studios, retirement homes, kindergartens, sports clubs, dance studios, and movement and health companies."
      >
        <div className="mt-8">
          <MagneticButton to="/contact" className="btn-gold">
            <span>Schedule a Consultation</span>
          </MagneticButton>
        </div>
      </PageHero>

      <section className="bg-white py-16 dark:bg-brand-night sm:py-20">
        <div className="container-page">
          <SectionHeading eyebrow="Who It's For" title="Built for movement & health businesses" index={0} />
          <Reveal className="mt-8 flex flex-wrap gap-3">
            {targets.map((t) => (
              <span
                key={t}
                className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-brand-purple transition-colors hover:border-brand-purple hover:bg-brand-purple/5 dark:border-white/20 dark:text-white dark:hover:border-brand-gold dark:hover:bg-white/5"
              >
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-slate-50 py-20 dark:bg-brand-nightsoft sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Global B2B Platform" title="Discover opportunities with our platform" index={1} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {platformOfferings.map((o, i) => (
              <StaggerItem key={o.title}>
                <FeatureCard title={o.title} description={o.description} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Built For You"
            title="Real businesses, already in our network"
            subtitle="The verticals above, shown through the real training and wellness sessions Holora powers for partners."
            index={2}
          />
          <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {b2bGallery.map((tile, i) => (
              <StaggerItem key={tile.title} className={bentoSpan(i)}>
                <BentoImageTile
                  src={tile.image}
                  alt={`${tile.title} — a Holora B2B partner vertical`}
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

      <section className="section bg-brand-purple text-white">
        <div className="container-page">
          <SectionHeading eyebrow="Our Network" title="Discover the numerous benefits of joining our network" dark index={3} />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {networkBenefits.map((b, i) => (
              <StaggerItem key={b.title}>
                <FeatureCard title={b.title} description={b.description} dark index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="bg-white py-24 dark:bg-brand-night sm:py-32">
        <div className="container-page text-center">
          <Reveal>
            <span className="mx-auto mb-6 block h-px w-16 bg-brand-gold" aria-hidden="true" />
            <p className="mx-auto max-w-2xl font-display text-3xl font-semibold tracking-tight text-brand-purple dark:text-white sm:text-4xl lg:text-5xl">
              Accelerate, Increase and <em className="italic text-brand-purpledark dark:text-brand-gold">Establish.</em>
            </p>
            <p className="mx-auto mt-5 max-w-md text-slate-600 dark:text-white/70">
              Grow your reach, increase your impact, and establish your presence in the global
              performance marketplace.
            </p>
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
        title="Schedule a consultation"
        subtitle="Let's explore how your organization can plug into the Holora ecosystem."
        ctaLabel="Contact Us"
        to="/contact"
      />
    </>
  )
}
