import content from '../../content/legal/cookie-policy.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function CookiePolicy() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Cookie Policy"
      description="How cookies and similar technologies are used across the Holora platform."
      content={content}
    />
  )
}
