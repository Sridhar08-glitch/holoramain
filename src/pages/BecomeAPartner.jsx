import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FeatureCard from '../components/FeatureCard.jsx'
import CTABanner from '../components/CTABanner.jsx'
import { StaggerGrid, StaggerItem } from '../components/motion/StaggerGrid.jsx'

const benefits = [
  { title: 'Global Visibility', description: 'Get in front of a worldwide community of athletes, trainers and wellness enthusiasts.' },
  { title: 'Credibility & Alignment', description: 'Partner with a platform built on real trainer expertise and AI-guided performance.' },
  { title: 'Co-Marketing', description: 'Content collaborations, sponsored campaigns and influencer marketing opportunities.' },
  { title: 'Event Promotion', description: 'Promote your workshops, classes and events directly to engaged consumers.' },
  { title: 'Investment Access', description: 'Explore opportunities to invest in health, sport and lifestyle innovation.' },
  { title: 'Sponsorship Matching', description: 'Connect with brands and audiences aligned with your goals.' },
]

export default function BecomeAPartner() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Become a Partner"
        subtitle="Join a global network of gyms, studios, brands and professionals building the future of holistic performance."
      />

      <section className="bg-white py-20 dark:bg-brand-night sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Why Partner With Holora"
            title="Grow alongside a global performance ecosystem"
            subtitle="Whether you're a gym, a wellness brand, a sponsor, or an investor, Holora offers multiple ways to align with a fast-growing, trainer-first platform."
            index={0}
          />
          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <StaggerItem key={b.title} className={i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}>
                <FeatureCard title={b.title} description={b.description} index={i} />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CTABanner
        eyebrow="Let's Build Together"
        title="Contact us to partner"
        subtitle="Tell us about your organization and how you'd like to work with Holora Performance."
        ctaLabel="Contact Us"
        to="/contact"
      />
    </>
  )
}
