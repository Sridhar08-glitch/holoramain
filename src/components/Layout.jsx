import { useLocation, useOutlet } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import ScrollProgress from './motion/ScrollProgress.jsx'
import PageTransition from './motion/PageTransition.jsx'
import SmoothScroll from './SmoothScroll.jsx'
import CustomCursor from './CustomCursor.jsx'
import CookieConsent from './CookieConsent.jsx'

export default function Layout() {
  const location = useLocation()
  const outlet = useOutlet()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-brand-night">
      <SmoothScroll />
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <PageTransition key={location.pathname}>{outlet}</PageTransition>
        </AnimatePresence>
      </main>
      <Footer />
      <CookieConsent />
    </div>
  )
}
