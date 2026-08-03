import ImageReveal from './motion/ImageReveal.jsx'

// A photography tile for the Apple-style bento grids (see the "Inside The
// App" section / `bentoSpan()` helper in Home.jsx for the pattern this
// extends). Fills whatever grid area it's placed in — pass `sm:col-span-2`,
// `lg:row-span-2`, etc. on the wrapping grid item, and this stretches to
// fill it (matching how FeatureCard's `h-full` behaves in the same grids).
export default function BentoImageTile({ src, alt, label, note, className = '', direction = 'left' }) {
  return (
    <div className={`group relative h-full min-h-[220px] overflow-hidden rounded-2xl shadow-sm ${className}`}>
      <ImageReveal
        src={src}
        alt={alt}
        direction={direction}
        wrapperClassName="h-full"
        imgClassName="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />
      {(label || note) && (
        <>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-purpledark/90 via-brand-purpledark/10 to-transparent"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
            {label && <p className="font-display text-lg font-semibold text-white">{label}</p>}
            {note && <p className="mt-1 text-xs text-white/75">{note}</p>}
          </div>
        </>
      )}
    </div>
  )
}
