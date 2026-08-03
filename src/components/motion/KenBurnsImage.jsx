import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// Simulates "video-like" full-bleed energy using only real photography: a
// slow, continuous scale + pan loop (Ken-Burns style) instead of any actual
// video footage, of which the site has none. Used in the discipline reel to
// get that Nike/Instagram immersive feel from static images.
//
// Renders a plain, fully-visible static image with no animation at all when
// the reader has requested reduced motion.
//
// Performance: the infinite scale/pan loop is gated behind an
// IntersectionObserver so only cards actually on/near screen keep animating
// — with a dozen-plus of these mounted at once in DisciplineReel's
// horizontal rail, running every loop unconditionally would mean many
// off-screen canvases/images animating simultaneously for no visible gain.
export default function KenBurnsImage({ src, alt, className = '', imgClassName = '', duration = 16, loading = 'lazy' }) {
  const shouldReduceMotion = useReducedMotion()
  const wrapperRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (shouldReduceMotion) return undefined
    const el = wrapperRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      // Generous rootMargin so horizontally-adjacent cards are already
      // animating by the time they're dragged into view, instead of
      // popping from a cold static frame.
      { threshold: 0.01, rootMargin: '200px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [shouldReduceMotion])

  if (shouldReduceMotion) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={`h-full w-full object-cover ${imgClassName}`} loading={loading} />
      </div>
    )
  }

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        className={`h-full w-full object-cover ${imgClassName}`}
        initial={{ scale: 1.1, x: '0%', y: '0%' }}
        animate={
          inView
            ? { scale: [1.1, 1.22, 1.1], x: ['0%', '-3%', '0%'], y: ['0%', '2%', '0%'] }
            : { scale: 1.1, x: '0%', y: '0%' }
        }
        transition={{ duration, repeat: inView ? Infinity : 0, ease: 'easeInOut' }}
      />
    </div>
  )
}
