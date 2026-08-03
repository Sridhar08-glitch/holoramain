import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

function splitWords(text) {
  return text.trim().split(/\s+/).filter(Boolean)
}

// Word-by-word, scroll-triggered headline reveal. Each word is masked inside
// an overflow-hidden span and slides up into place with a staggered delay —
// used on hero and section headlines so they arrive with a considered,
// editorial entrance instead of appearing all at once.
//
// `emphasize` optionally italicizes/golds a substring of `text` (matched the
// same way SectionHeading's `accent` prop works), so headlines that mix a
// highlighted word/phrase still animate word-by-word.
//
// Falls back to plain static text (with the same emphasis styling) when the
// reader has requested reduced motion, or when `text` isn't a simple string.
export default function TextReveal({
  text,
  emphasize,
  as: Tag = 'span',
  className = '',
  emphasisClassName = 'italic text-brand-gold',
  delay = 0,
  stagger = 0.045,
  duration = 0.75,
  once = true,
  amount = 0.4,
  ...rest
}) {
  const shouldReduceMotion = useReducedMotion()

  if (typeof text !== 'string' || !text.trim()) {
    return (
      <Tag className={className} {...rest}>
        {text}
      </Tag>
    )
  }

  const idx = emphasize ? text.lastIndexOf(emphasize) : -1
  const emphasizeStartWord = idx >= 0 ? splitWords(text.slice(0, idx)).length : -1
  const emphasizeWordCount = emphasize ? splitWords(emphasize).length : 0

  if (shouldReduceMotion) {
    return (
      <Tag className={className} {...rest}>
        {idx >= 0 ? (
          <>
            {text.slice(0, idx)}
            <em className={emphasisClassName}>{emphasize}</em>
            {text.slice(idx + emphasize.length)}
          </>
        ) : (
          text
        )}
      </Tag>
    )
  }

  const words = splitWords(text)

  return (
    <Tag className={className} {...rest}>
      {words.map((word, i) => {
        const isEmphasized =
          emphasizeStartWord >= 0 && i >= emphasizeStartWord && i < emphasizeStartWord + emphasizeWordCount
        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden pb-[0.18em] mb-[-0.18em] align-bottom"
          >
            <motion.span
              className={`inline-block will-change-transform ${isEmphasized ? emphasisClassName : ''}`}
              initial={{ y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once, amount }}
              transition={{ duration, delay: delay + i * stagger, ease: EASE }}
            >
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        )
      })}
    </Tag>
  )
}
