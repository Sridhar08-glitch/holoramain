import content from '../../content/legal/ai-policy.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function AIPolicy() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="AI Policy"
      description="How artificial intelligence is used, governed and overseen across the Holora ecosystem."
      content={content}
    />
  )
}
