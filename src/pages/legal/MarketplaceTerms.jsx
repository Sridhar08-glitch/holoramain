import content from '../../content/legal/marketplace-terms.md?raw'
import LegalPageLayout from '../../components/LegalPageLayout.jsx'

export default function MarketplaceTerms() {
  return (
    <LegalPageLayout
      eyebrow="Legal"
      title="Marketplace Terms"
      description="The terms that apply to trainers, professionals and studios operating on the Holora marketplace."
      content={content}
    />
  )
}
