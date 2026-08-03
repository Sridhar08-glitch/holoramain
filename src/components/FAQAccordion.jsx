import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function FAQAccordion({ items, dark = false }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className={`divide-y ${dark ? 'divide-white/10' : 'divide-slate-200 dark:divide-white/10'}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div key={item.q} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className={`group flex w-full items-center justify-between gap-4 text-left text-base font-bold transition-colors sm:text-lg ${
                dark ? 'text-white' : 'text-brand-purple dark:text-white'
              }`}
            >
              <span className={`transition-colors ${dark ? 'group-hover:text-brand-gold' : 'group-hover:text-brand-purpledark dark:group-hover:text-brand-gold'}`}>
                {item.q}
              </span>
              <span
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen ? 'rotate-45 border-brand-gold bg-brand-gold' : dark ? 'border-white/20' : 'border-slate-200 dark:border-white/20'
                }`}
              >
                <svg
                  className={`h-4 w-4 ${isOpen ? 'text-brand-purpledark' : dark ? 'text-brand-gold' : 'text-brand-purple dark:text-white'}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`mt-3 max-w-3xl pr-10 text-sm leading-relaxed sm:text-base ${dark ? 'text-white/75' : 'text-slate-600 dark:text-white/70'}`}>
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
