import { useReducedMotion } from 'framer-motion'

function splitWords(text) {
  return text.trim().split(/\s+/).filter(Boolean)
}

// Homepage-only hero: a gold/purple contour-line background that draws itself
// in on load and settles into a slow continuous wave, with the headline only
// spawning in word-by-word once that background animation has finished —
// followed by a subheading deliberately formatted differently from the
// headline (smaller, lighter, left-accent-bar) instead of just a smaller
// copy of the same style.
export default function AnimatedHero({ eyebrow, title, emphasize, subtitle, question, answer, children }) {
  const shouldReduceMotion = useReducedMotion()

  const words = splitWords(title)
  const idx = emphasize ? title.lastIndexOf(emphasize) : -1
  const emphasizeStartWord = idx >= 0 ? splitWords(title.slice(0, idx)).length : -1
  const emphasizeWordCount = emphasize ? splitWords(emphasize).length : 0

  // Words don't start spawning until the line-draw animation (~2.1s) is done.
  const wordStart = 2.2
  const wordStagger = 0.09
  const subDelay = wordStart + words.length * wordStagger + 0.25
  const restDelay = subDelay + 0.3

  return (
    <section className="relative isolate overflow-hidden bg-brand-night py-28 text-white sm:py-40">
      {shouldReduceMotion ? (
        <svg
          className="pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-60"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <path fill="none" stroke="#F4BE69" strokeWidth="2" d="M-40,160 C180,90 320,230 500,150 C680,70 820,210 1000,130 C1120,80 1200,110 1260,100" />
          <path fill="none" stroke="#7a1ba3" strokeWidth="2" d="M-40,270 C190,210 330,340 500,260 C670,180 810,310 1000,240 C1120,195 1200,225 1260,215" />
          <path fill="none" stroke="#600782" strokeWidth="2" d="M-40,510 C200,460 340,580 500,510 C660,440 800,560 1000,490 C1120,450 1200,475 1260,465" />
        </svg>
      ) : (
        <svg
          className="ah-contours pointer-events-none absolute inset-0 z-[1] h-full w-full opacity-95"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g className="ah-g1"><path className="ah-line ah-p1" stroke="#F4BE69" d="M-40,160 C180,90 320,230 500,150 C680,70 820,210 1000,130 C1120,80 1200,110 1260,100" /></g>
          <g className="ah-g2"><path className="ah-line ah-p2" stroke="#7a1ba3" d="M-40,270 C190,210 330,340 500,260 C670,180 810,310 1000,240 C1120,195 1200,225 1260,215" /></g>
          <g className="ah-g3"><path className="ah-line ah-p3" stroke="#F4BE69" opacity=".6" d="M-40,390 C200,330 340,460 500,390 C660,320 800,440 1000,370 C1120,330 1200,355 1260,345" /></g>
          <g className="ah-g4"><path className="ah-line ah-p4" stroke="#600782" d="M-40,510 C200,460 340,580 500,510 C660,440 800,560 1000,490 C1120,450 1200,475 1260,465" /></g>
          <g className="ah-g5"><path className="ah-line ah-p5" stroke="#7a1ba3" opacity=".55" d="M-40,630 C200,580 340,700 500,630 C660,560 800,680 1000,610 C1120,575 1200,595 1260,585" /></g>
        </svg>
      )}

      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 75% 30%, rgba(122,27,163,.35), transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(244,190,105,.12), transparent 55%)',
        }}
        aria-hidden="true"
      />

      <div className="container-page relative z-[3]">
        {eyebrow && (
          <span
            className={`inline-block rounded-full border border-brand-gold/35 bg-brand-gold/10 px-[18px] py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-brand-gold ${
              shouldReduceMotion ? '' : 'ah-badge'
            }`}
          >
            {eyebrow}
          </span>
        )}

        <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          {words.map((word, i) => {
            const isEmphasized =
              emphasizeStartWord >= 0 && i >= emphasizeStartWord && i < emphasizeStartWord + emphasizeWordCount
            const delay = wordStart + i * wordStagger
            return (
              <span key={`${word}-${i}`} className="mb-[-0.18em] inline-block overflow-hidden pb-[0.18em] align-bottom">
                <span
                  className={`inline-block will-change-transform ${isEmphasized ? 'italic text-brand-gold' : ''} ${
                    shouldReduceMotion ? '' : 'ah-word opacity-0'
                  }`}
                  style={shouldReduceMotion ? undefined : { animationDelay: `${delay}s` }}
                >
                  {word}
                  {i < words.length - 1 ? ' ' : ''}
                </span>
              </span>
            )
          })}
        </h1>

        {question ? (
          // Question & answer format: deliberately different from a plain
          // paragraph — a short gold question line followed by the answer.
          <div
            className={`mt-7 max-w-[520px] border-l-2 border-brand-gold/55 pl-5 ${shouldReduceMotion ? '' : 'ah-sub opacity-0'}`}
            style={shouldReduceMotion ? undefined : { animationDelay: `${subDelay}s` }}
          >
            <p className="text-[1.05rem] font-semibold leading-snug text-brand-gold">{question}</p>
            <p className="mt-2 text-base font-light leading-relaxed text-white/70">{answer}</p>
          </div>
        ) : (
          subtitle && (
            <div
              className={`mt-7 max-w-[520px] border-l-2 border-brand-gold/55 pl-5 ${shouldReduceMotion ? '' : 'ah-sub opacity-0'}`}
              style={shouldReduceMotion ? undefined : { animationDelay: `${subDelay}s` }}
            >
              <p className="text-base font-light leading-relaxed text-white/70">{subtitle}</p>
            </div>
          )
        )}

        <div
          className={shouldReduceMotion ? 'mt-9' : 'ah-rest mt-9 opacity-0'}
          style={shouldReduceMotion ? undefined : { animationDelay: `${restDelay}s` }}
        >
          {children}
        </div>
      </div>

      {!shouldReduceMotion && (
        <style>{`
          /* Brand badge: starts oversized and out of focus, then sharpens and
             settles into place — a camera-focus entrance, plays once on load. */
          .ah-badge { animation: ah-badge-focus .9s cubic-bezier(.2,.8,.2,1) both; }
          @keyframes ah-badge-focus {
            0% { filter: blur(10px); transform: scale(1.3); opacity: 0; }
            100% { filter: blur(0); transform: scale(1); opacity: 1; }
          }

          .ah-line { fill: none; stroke-width: 2.6px; stroke-dasharray: 1400; stroke-dashoffset: 1400; filter: drop-shadow(0 0 6px currentColor); }
          /* Stroke-draw animation must run on the <path> itself — stroke-dashoffset
             does not visually propagate down from an animated parent <g> the way a
             transform does, so a previous version of this that animated the <g>
             left every line permanently undrawn (invisible). */
          .ah-p1 { animation: ah-draw 2s cubic-bezier(.4,0,.2,1) .1s forwards; }
          .ah-p2 { animation: ah-draw 2s cubic-bezier(.4,0,.2,1) .35s forwards; }
          .ah-p3 { animation: ah-draw 2s cubic-bezier(.4,0,.2,1) .6s forwards; }
          .ah-p4 { animation: ah-draw 2s cubic-bezier(.4,0,.2,1) .85s forwards; }
          .ah-p5 { animation: ah-draw 2s cubic-bezier(.4,0,.2,1) 1.1s forwards; }
          .ah-g1 { animation: ah-wave1 6s ease-in-out 2.1s infinite; }
          .ah-g2 { animation: ah-wave2 6.6s ease-in-out 2.35s infinite; }
          .ah-g3 { animation: ah-wave1 7.2s ease-in-out 2.6s infinite reverse; }
          .ah-g4 { animation: ah-wave2 6.4s ease-in-out 2.85s infinite reverse; }
          .ah-g5 { animation: ah-wave1 7s ease-in-out 3.1s infinite; }
          @keyframes ah-draw { to { stroke-dashoffset: 0; } }
          @keyframes ah-wave1 { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(-22px) scaleY(1.03); } }
          @keyframes ah-wave2 { 0%, 100% { transform: translateY(0) scaleY(1); } 50% { transform: translateY(20px) scaleY(.97); } }
          .ah-word { transform: translateY(115%); animation: ah-word-up .7s cubic-bezier(.16,1,.3,1) forwards; }
          @keyframes ah-word-up { to { opacity: 1; transform: translateY(0); } }
          .ah-sub { transform: translateX(-8px); animation: ah-sub-in .7s ease forwards; }
          @keyframes ah-sub-in { to { opacity: 1; transform: translateX(0); } }
          .ah-rest { animation: ah-rest-in .6s ease forwards; }
          @keyframes ah-rest-in { to { opacity: 1; } }

          /* Hero-only CTA treatment: starts as a plain outline, fills solid
             color from the left on hover, text flips to a dark color as the
             fill passes underneath it — scoped to this hero so it doesn't
             change every gold/outline button site-wide. */
          .ah-cta { position: relative; overflow: hidden; isolation: isolate; transition: color .35s ease .05s; }
          .ah-cta::before { content: ''; position: absolute; inset: 0; z-index: -1; transform: translateX(-101%); transition: transform .35s cubic-bezier(.65,0,.35,1); }
          .ah-cta:hover::before { transform: translateX(0); }
          .ah-cta-primary { color: #F4BE69 !important; background: transparent !important; border-color: #F4BE69 !important; }
          .ah-cta-primary::before { background: #F4BE69; }
          .ah-cta-primary:hover { color: #0f0813 !important; }
          .ah-cta-secondary { color: #fff !important; background: transparent !important; border-color: rgba(255,255,255,.4) !important; }
          .ah-cta-secondary::before { background: #fff; }
          .ah-cta-secondary:hover { color: #0f0813 !important; border-color: #fff !important; }
        `}</style>
      )}
    </section>
  )
}
