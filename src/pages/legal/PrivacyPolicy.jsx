import content from '../../content/legal/privacy-policy.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Privacy Policy"
      description="How Holora collects, uses and protects your information across the platform."
      content={content}
    />
  )
}
