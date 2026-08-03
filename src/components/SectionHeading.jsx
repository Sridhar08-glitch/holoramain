import Reveal from './motion/Reveal.jsx'
import TextReveal from './motion/TextReveal.jsx'

// `accent` lets a page italicize a word/phrase inside the title for a
// distinctive, editorial feel — e.g. accent="access" on "Your global access".
// `index` is optional and, when given, renders a small ghosted numeral
// (01, 02, …) beside the eyebrow as a lightweight section marker — an
// editorial device used to give a long page a sense of sequence and pace.
export default function SectionHeading({ eyebrow, title, accent, subtitle, center = false, dark = false, index }) {
  const marker = typeof index === 'number' ? String(index + 1).padStart(2, '0') : null

  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {(eyebrow || marker) && (
        <div className={`flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
          {marker && (
            <span
              aria-hidden="true"
              className={`font-display text-xs font-bold tracking-[0.3em] ${
                dark ? 'text-white/25' : 'text-brand-purple/25 dark:text-white/25'
              }`}
            >
              {marker}
            </span>
          )}
          {eyebrow && <p className={dark ? 'eyebrow' : 'eyebrow-onlight'}>{eyebrow}</p>}
        </div>
      )}
      {typeof title === 'string' ? (
        <TextReveal
          as="h2"
          text={title}
          emphasize={accent}
          emphasisClassName={dark ? 'italic text-brand-gold' : 'italic text-brand-purpledark dark:text-brand-gold'}
          className={`mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.1rem] ${
            dark ? 'text-white' : 'text-brand-purple dark:text-white'
          }`}
        />
      ) : (
        <h2
          className={`mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-tight sm:text-4xl lg:text-[3.1rem] ${
            dark ? 'text-white' : 'text-brand-purple dark:text-white'
          }`}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <p
          className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/75' : 'text-slate-600 dark:text-white/70'} ${
            center ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
