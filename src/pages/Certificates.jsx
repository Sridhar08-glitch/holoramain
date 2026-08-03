import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero.jsx'

export default function Certificates() {
  return (
    <PageHero
      eyebrow="Certificates"
      title="Certificates"
      subtitle="Certificates coming soon. We're putting together our certification program for trainers, coaches and studios — check back shortly, or contact us to be notified when it launches."
      size="large"
    >
      <div className="mt-8">
        <Link to="/contact" className="btn-gold">
          <span>Get Notified</span>
        </Link>
      </div>
    </PageHero>
  )
}
