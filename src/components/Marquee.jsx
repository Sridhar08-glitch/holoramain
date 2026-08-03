// A duplicated-content ticker for continuously scrolling rows (e.g. the
// pillar list on Home). Pure CSS animation so it costs nothing at runtime;
// prefers-reduced-motion is handled globally in index.css, which freezes all
// animation-duration to ~0 for users who've asked for it.
export default function Marquee({ items, speed = 'normal', className = '' }) {
  const animationClass = speed === 'slow' ? 'animate-marquee-slow' : 'animate-marquee'

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <div className={`flex w-max gap-4 ${animationClass} group-hover:[animation-play-state:paused]`}>
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-4 whitespace-nowrap text-sm font-semibold uppercase tracking-[0.2em] text-white/80"
          >
            {item}
            <span className="text-brand-gold" aria-hidden="true">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  )
}
