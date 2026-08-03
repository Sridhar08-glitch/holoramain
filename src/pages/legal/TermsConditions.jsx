import content from '../../content/legal/terms-conditions.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function TermsConditions() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Terms & Conditions"
      description="The agreement governing your use of the Holora Performance platform."
      content={content}
    />
  )
}
