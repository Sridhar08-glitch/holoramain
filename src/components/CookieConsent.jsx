import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

const STORAGE_KEY = 'holora_cookie_consent'

// Reads the stored consent choice, if any: { status: 'accepted' | 'rejected', at: ISO string }
function readStoredConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    return parsed?.status ? parsed : null
  } catch {
    return null
  }
}

function storeConsent(status) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, at: new Date().toISOString() }))
  } catch {
    // localStorage unavailable (private browsing, etc.) — the banner will
    // just reappear next visit, which is an acceptable degrade.
  }
}

// Site-wide cookie consent banner. Shows once per browser (until the choice
// is cleared) on first visit, offering Accept / Reject, matching the
// pattern most sites use. This only records the visitor's preference
// locally — it does not yet gate any specific analytics/marketing script
// from loading (there isn't one wired in this codebase to gate), but the
// stored `holora_cookie_consent` value is read by anything added later so
// non-essential cookies can respect a "Reject" choice.
export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = readStoredConsent()
    if (!stored) {
      // Small delay so it doesn't compete with the initial page-load
      // animations for attention.
      const timer = setTimeout(() => setVisible(true), 900)
      return () => clearTimeout(timer)
    }
  }, [])

  function handleChoice(status) {
    storeConsent(status)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[70] px-4 pb-4 sm:px-6 sm:pb-6"
        >
          <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-white/10 bg-brand-purpledark/95 p-5 shadow-2xl backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <p className="text-sm leading-relaxed text-white/80">
              We use cookies to keep you signed in, remember your preferences, and understand how the
              site is used. You can accept all cookies or reject non-essential ones — see our{' '}
              <Link to="/legal/cookie-policy" className="font-semibold text-brand-gold hover:underline">
                Cookie Policy
              </Link>{' '}
              for details.
            </p>
            <div className="flex flex-shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => handleChoice('rejected')}
                className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/80 transition-colors hover:border-white/40 hover:text-white"
              >
                Reject
              </button>
              <button
                type="button"
                onClick={() => handleChoice('accepted')}
                className="btn-gold rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Accept All
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

// Small helper other code can use later to check the stored choice without
// re-implementing the localStorage read (e.g. before loading an analytics
// script): import { getCookieConsent } from './CookieConsent.jsx'
export function getCookieConsent() {
  return readStoredConsent()?.status || null
}
