import { useEffect, useRef, useState } from 'react'

// AI-generated (Descript Underlord) looping brand motion clip — abstract
// purple/gold light streaks, no people/text/logos — layered on top of
// HeroCanvas to give the hero a genuine "video energy" background instead of
// only the generative canvas + static photo.
//
// Mirrors HeroCanvas's play/pause discipline: only plays while on-screen
// (IntersectionObserver) and the tab is visible (visibilitychange), and never
// autoplays at all under prefers-reduced-motion — the static hero photo
// already covers that case on its own.
//
// Fails soft: if /videos/hero-bg.mp4 is missing or errors, this renders
// nothing and HeroCanvas + the static photo carry the hero exactly as before.
export default function HeroVideo({ className = '' }) {
  const videoRef = useRef(null)
  const [errored, setErrored] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return undefined

    const video = videoRef.current
    if (!video) return undefined

    let inView = true
    let tabVisible = document.visibilityState === 'visible'

    function syncPlayState() {
      if (inView && tabVisible) {
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        syncPlayState()
      },
      { threshold: 0 }
    )
    io.observe(video)

    function onVisibility() {
      tabVisible = document.visibilityState === 'visible'
      syncPlayState()
    }
    document.addEventListener('visibilitychange', onVisibility)

    syncPlayState()

    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  if (errored) return null

  return (
    <video
      ref={videoRef}
      className={`pointer-events-none block h-full w-full object-cover mix-blend-screen ${className}`}
      src="/videos/hero-bg.mp4"
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onError={() => setErrored(true)}
    />
  )
}
