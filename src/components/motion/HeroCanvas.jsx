import { useEffect, useRef } from 'react'

// Brand palette used for the drifting gradient blobs — kept to the exact
// hex values from tailwind.config.js (converted to rgb for canvas use).
const BASE_RGB = { r: 45, g: 1, b: 64 } // brand-purpledark-ish base wash
const COLORS = [
  { r: 96, g: 7, b: 130 }, // brand-purple
  { r: 69, g: 2, b: 97 }, // brand-purpledark
  { r: 122, g: 27, b: 163 }, // brand-purplelight
  { r: 244, g: 190, b: 105 }, // brand-gold
]

// A living, slow-moving hero background: soft radial-gradient "blobs" drift
// along independent slow paths and blend together (Canvas 2D — no WebGL/
// Three.js), plus a faint animated grain layer for texture. Meant to sit
// behind/under the existing hero photo (see Home.jsx), not replace it.
//
// Performance: the rAF loop only ever runs when the canvas is on-screen
// (IntersectionObserver) AND the tab is visible (visibilitychange) — both
// are re-checked live, so scrolling the hero away or switching tabs fully
// stops the animation rather than just hiding it.
//
// Accessibility: prefers-reduced-motion renders one static frame and never
// starts the loop at all.
export default function HeroCanvas({ className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = null
    let running = false
    let tabVisible = document.visibilityState === 'visible'
    let inView = true
    let lastNoiseUpdate = -Infinity

    const blobs = COLORS.map((color, i) => ({
      color,
      speed: 0.00007 + i * 0.000018,
      phase: (i / COLORS.length) * Math.PI * 2,
      radiusRatio: 0.4 + i * 0.045,
      ax: 0.26 + i * 0.05,
      ay: 0.2 + i * 0.045,
    }))

    const noiseCanvas = document.createElement('canvas')
    noiseCanvas.width = 96
    noiseCanvas.height = 96
    const noiseCtx = noiseCanvas.getContext('2d')

    function generateNoise() {
      if (!noiseCtx) return
      const imageData = noiseCtx.createImageData(96, 96)
      for (let i = 0; i < imageData.data.length; i += 4) {
        const v = Math.random() * 255
        imageData.data[i] = v
        imageData.data[i + 1] = v
        imageData.data[i + 2] = v
        imageData.data[i + 3] = 255
      }
      noiseCtx.putImageData(imageData, 0, 0)
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function drawFrame(t) {
      if (width === 0 || height === 0) return

      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = `rgb(${BASE_RGB.r}, ${BASE_RGB.g}, ${BASE_RGB.b})`
      ctx.fillRect(0, 0, width, height)

      ctx.globalCompositeOperation = 'lighter'
      blobs.forEach((b) => {
        const angle = t * b.speed + b.phase
        const cx = width * (0.5 + b.ax * Math.sin(angle * 1.3))
        const cy = height * (0.5 + b.ay * Math.cos(angle))
        const radius = Math.max(width, height) * b.radiusRatio
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius)
        gradient.addColorStop(0, `rgba(${b.color.r}, ${b.color.g}, ${b.color.b}, 0.5)`)
        gradient.addColorStop(1, `rgba(${b.color.r}, ${b.color.g}, ${b.color.b}, 0)`)
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, width, height)
      })
      ctx.globalCompositeOperation = 'source-over'

      if (t - lastNoiseUpdate > 90) {
        generateNoise()
        lastNoiseUpdate = t
      }
      const pattern = ctx.createPattern(noiseCanvas, 'repeat')
      if (pattern) {
        ctx.save()
        ctx.globalAlpha = 0.05
        ctx.globalCompositeOperation = 'overlay'
        ctx.fillStyle = pattern
        ctx.fillRect(0, 0, width, height)
        ctx.restore()
      }
    }

    function loop(now) {
      if (!running) return
      drawFrame(now)
      rafId = requestAnimationFrame(loop)
    }

    function play() {
      if (running || prefersReduced) return
      running = true
      rafId = requestAnimationFrame(loop)
    }

    function pause() {
      running = false
      if (rafId) cancelAnimationFrame(rafId)
      rafId = null
    }

    function syncPlayState() {
      if (tabVisible && inView) play()
      else pause()
    }

    resize()
    generateNoise()
    drawFrame(0)

    let resizeTimer = null
    function onResize() {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        resize()
        drawFrame(running ? performance.now() : 0)
      }, 150)
    }
    window.addEventListener('resize', onResize)

    let io = null
    let onVisibility = null

    if (!prefersReduced) {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting
          syncPlayState()
        },
        { threshold: 0 }
      )
      io.observe(canvas)

      onVisibility = () => {
        tabVisible = document.visibilityState === 'visible'
        syncPlayState()
      }
      document.addEventListener('visibilitychange', onVisibility)

      syncPlayState()
    }

    return () => {
      pause()
      window.removeEventListener('resize', onResize)
      clearTimeout(resizeTimer)
      if (io) io.disconnect()
      if (onVisibility) document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={canvasRef} aria-hidden="true" className={`block h-full w-full ${className}`} />
}
