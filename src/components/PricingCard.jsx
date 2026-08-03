import MagneticButton from './motion/MagneticButton.jsx'

export default function PricingCard({ name, tagline, price, priceNote, features, cta, highlighted = false, badge }) {
  return (
    // NOTE: the "Most Popular" badge is deliberately positioned to hang
    // slightly above the card's top edge (a ribbon effect), so overflow
    // clipping can NOT live on this outer element — that was cropping the
    // top of the badge text. overflow-hidden now lives only on the inner
    // wrapper below, which clips just the decorative corner circle.
    <div
      className={`group relative flex h-full flex-col rounded-3xl transition-transform duration-300 hover:-translate-y-2 ${
        highlighted
          ? 'bg-brand-gold text-brand-purpledark shadow-2xl ring-4 ring-brand-gold/30 dark:ring-brand-gold/40'
          : 'border border-white/15 bg-white/5 text-white hover:border-brand-gold/40 dark:border-white/20'
      }`}
    >
      {badge && (
        <span className="absolute -top-3 right-8 z-10 rounded-full bg-brand-purple px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-lg">
          {badge}
        </span>
      )}
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl p-8">
        <div
          className={`absolute -right-10 -top-10 h-32 w-32 rounded-full transition-transform duration-500 group-hover:scale-125 ${
            highlighted ? 'bg-white/20' : 'bg-brand-gold/10'
          }`}
          aria-hidden="true"
        />
        <h3 className="relative font-display text-2xl font-semibold tracking-tight">{name}</h3>
        {price && (
          <p className="relative mt-3 flex flex-wrap items-baseline gap-1.5">
            <span className="font-display text-3xl font-bold break-words">{price}</span>
            {priceNote && (
              <span className={`text-sm font-medium ${highlighted ? 'text-brand-purpledark/70' : 'text-white/60'}`}>
                {priceNote}
              </span>
            )}
          </p>
        )}
        <p className={`relative mt-2 text-sm leading-relaxed ${highlighted ? 'text-brand-purpledark/80' : 'text-white/70'}`}>
          {tagline}
        </p>
        <ul className="relative mt-6 flex-1 space-y-3">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <span className={`mt-0.5 ${highlighted ? 'text-brand-purpledark' : 'text-brand-gold'}`}>✓</span>
              <span className={highlighted ? 'text-brand-purpledark/90' : 'text-white/85'}>{f}</span>
            </li>
          ))}
        </ul>
        <MagneticButton to="/register" className={`mt-8 w-full ${highlighted ? 'btn-purple' : 'btn-white'}`}>
          <span>{cta}</span>
        </MagneticButton>
      </div>
    </div>
  )
}
