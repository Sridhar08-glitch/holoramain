import { useMemo } from 'react'
import PageHero from './PageHero.jsx'
import MarkdownLegal from './MarkdownLegal.jsx'
import Reveal from './motion/Reveal.jsx'
import { extractHeadings, tocFromHeadings } from '../lib/legalHeadings.js'

// A premium reading layout for the verbatim legal documents: restrained
// hero, generous type, comfortable line length, and a sticky table of
// contents generated straight from the document's own headings so it can
// never drift out of sync with the text.
export default function LegalPageLayout({ eyebrow = 'Legal', title, description, content }) {
  const headings = useMemo(() => extractHeadings(content), [content])
  const toc = useMemo(() => tocFromHeadings(headings, title), [headings, title])

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={description} simple />

      <section className="bg-white py-14 dark:bg-brand-night sm:py-20">
        <div className={`container-page grid gap-12 lg:items-start lg:gap-16 ${toc.length > 0 ? 'lg:grid-cols-[240px_1fr]' : ''}`}>
          {toc.length > 0 && (
            <aside className="hidden lg:block">
              <div className="sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-purple/50 dark:text-white/50">On this page</p>
                <nav className="mt-4 space-y-0.5 border-l border-slate-200 text-sm dark:border-white/10">
                  {toc.map((h) => (
                    <a
                      key={h.id}
                      href={`#${h.id}`}
                      className="block border-l-2 border-transparent py-1.5 pl-4 leading-snug text-slate-500 transition-colors hover:border-brand-gold hover:text-brand-purple dark:text-white/50 dark:hover:text-brand-gold"
                    >
                      {h.text}
                    </a>
                  ))}
                </nav>
              </div>
            </aside>
          )}
          <Reveal className="max-w-[70ch] lg:border-l lg:border-slate-100 lg:pl-16 dark:lg:border-white/10">
            <MarkdownLegal content={content} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
