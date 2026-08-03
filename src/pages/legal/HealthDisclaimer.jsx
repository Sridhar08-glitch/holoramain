import content from '../../content/legal/health-disclaimer.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function HealthDisclaimer() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Health Disclaimer"
      description="Important information about the limits of Holora's guidance and when to consult a professional."
      content={content}
    />
  )
}
