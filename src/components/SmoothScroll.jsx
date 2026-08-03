import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

// Site-wide buttery smooth-scroll feel via Lenis. Renders nothing — it just
// owns a Lenis instance and its rAF loop for as long as the app is mounted.
//
// Deliberately left in Lenis's default "window" mode (it animates the real
// `window.scrollTo`, not a CSS transform on a wrapper div), so it stays
// compatible with everything that already depends on native scroll position:
// Header's `position: sticky`, ScrollProgress's `useScroll()`, and every
// `whileInView` reveal (Reveal/StaggerGrid/TextReveal/ImageReveal), which key
// off IntersectionObserver and don't care how scroll position changes.
//
// Anchor links (e.g. ServicesApp's `#get-started`) are intercepted so they
// resolve through `lenis.scrollTo` instead of a native jump, which would
// otherwise fight Lenis's own animated scroll position on the next frame.
//
// Respects prefers-reduced-motion by never instantiating Lenis at all —
// native (already reduced-motion-safe) scrolling is used instead.
export default function SmoothScroll() {
  const lenisRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const lenis = new Lenis({
      duration: 0.7,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.15,
      // Native touch scrolling is left untouched (Lenis default) — this is
      // what keeps the mobile menu and normal touch scroll feeling native.
      touchMultiplier: 1.1,
    })
    lenisRef.current = lenis

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    function onClick(e) {
      const anchor = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return
      const el = document.getElementById(hash.slice(1))
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -88, duration: 1.2 })
    }
    document.addEventListener('click', onClick)

    return () => {
      document.removeEventListener('click', onClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Keep Lenis's internal scroll state in sync on route change (Layout
  // already does a plain `window.scrollTo(0, 0)`; this just makes sure
  // Lenis's animated-scroll bookkeeping agrees with that jump so it doesn't
  // try to animate back to the old position on the next wheel tick).
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
  }, [location.pathname])

  return null
}
