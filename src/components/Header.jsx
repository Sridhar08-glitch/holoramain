import { useState, useRef, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import MagneticButton from './motion/MagneticButton.jsx'
import AnimatedLogo from './motion/AnimatedLogo.jsx'
import ThemeToggle from './ThemeToggle.jsx'

function UnderlineLink({ to, children, end, className = '' }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group relative py-2 text-sm font-semibold uppercase tracking-wide transition-colors ${
          isActive ? 'text-brand-gold' : 'text-white/90 hover:text-white'
        } ${className}`
      }
    >
      {({ isActive }) => (
        <>
          {children}
          <span
            className={`pointer-events-none absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-brand-gold transition-transform duration-300 ease-out group-hover:scale-x-100 ${
              isActive ? 'scale-x-100' : ''
            }`}
            aria-hidden="true"
          />
        </>
      )}
    </NavLink>
  )
}

function Dropdown({ label, items, isActivePath }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    function onClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const active = items.some((i) => isActivePath(i.to))

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        className={`flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wide transition-colors ${
          active ? 'text-brand-gold' : 'text-white/90 hover:text-white'
        }`}
      >
        {label}
        <svg
          className={`h-3 w-3 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute left-1/2 top-full z-40 mt-4 w-56 -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-brand-purpledark/95 shadow-2xl backdrop-blur dark:bg-brand-night/95"
          >
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-5 py-3 text-sm font-semibold uppercase tracking-wide transition-colors ${
                    isActive ? 'bg-white/10 text-brand-gold' : 'text-white hover:bg-white/10 hover:text-brand-gold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const trainerItems = [
    { to: '/trainer-register', label: 'Apply As Trainer' },
    { to: '/trainers-hub', label: 'Trainers Hub' },
  ]
  const supportItems = [
    { to: '/support', label: 'Support' },
    { to: '/contact', label: 'Contact' },
  ]
  const moreItems = [
    { to: '/longevity', label: 'Longevity' },
    { to: '/events', label: 'Events' },
    { to: '/b2b', label: 'B2B' },
    { to: '/become-a-partner', label: 'Become a Partner' },
  ]

  const isActivePath = (path) =>
    typeof window !== 'undefined' && window.location.pathname === path

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-purple/95 shadow-lg backdrop-blur supports-[backdrop-filter]:bg-brand-purple/90 dark:bg-brand-purpledark/95 dark:supports-[backdrop-filter]:bg-brand-purpledark/90'
          : 'bg-brand-purple/70 backdrop-blur-sm dark:bg-brand-purpledark/70'
      }`}
    >
      <div className={`container-page flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <AnimatedLogo
          className={scrolled ? 'h-9' : 'h-11'}
          imgClassName="transition-[height] duration-300 ease-out"
        />

        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="Primary">
          <UnderlineLink to="/" end>
            Home
          </UnderlineLink>
          <UnderlineLink to="/about">About</UnderlineLink>
          <UnderlineLink to="/sport-wellbeing">All Sports</UnderlineLink>
          <UnderlineLink to="/services">Services &amp; App</UnderlineLink>
          <Dropdown label="More" items={moreItems} isActivePath={isActivePath} />
          <Dropdown label="Trainers" items={trainerItems} isActivePath={isActivePath} />
          <Dropdown label="Support" items={supportItems} isActivePath={isActivePath} />
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <MagneticButton to="/contact" className="btn-gold" strength={6}>
            <span>Get In Touch</span>
          </MagneticButton>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-white"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-brand-purpledark dark:bg-brand-night lg:hidden"
          >
            <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
              <MobileLink to="/" label="Home" onNavigate={() => setMobileOpen(false)} end />
              <MobileLink to="/about" label="About" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/services" label="Services & App" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/sport-wellbeing" label="Sport & Well-Being" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/longevity" label="Longevity" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/events" label="Events" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/become-a-partner" label="Become a Partner" onNavigate={() => setMobileOpen(false)} />
              <MobileLink to="/b2b" label="B2B" onNavigate={() => setMobileOpen(false)} />

              <button
                type="button"
                className="flex items-center justify-between px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide text-white"
                onClick={() => setMobileSection(mobileSection === 'trainer' ? null : 'trainer')}
              >
                Trainers
                <svg className={`h-4 w-4 transition-transform ${mobileSection === 'trainer' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileSection === 'trainer' && (
                <div className="ml-3 flex flex-col gap-1 border-l border-white/10 pl-3">
                  <MobileLink to="/trainer-register" label="Apply As Trainer" onNavigate={() => setMobileOpen(false)} />
                  <MobileLink to="/trainers-hub" label="Trainers Hub" onNavigate={() => setMobileOpen(false)} />
                </div>
              )}

              <button
                type="button"
                className="flex items-center justify-between px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide text-white"
                onClick={() => setMobileSection(mobileSection === 'support' ? null : 'support')}
              >
                Support
                <svg className={`h-4 w-4 transition-transform ${mobileSection === 'support' ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileSection === 'support' && (
                <div className="ml-3 flex flex-col gap-1 border-l border-white/10 pl-3">
                  <MobileLink to="/support" label="Support" onNavigate={() => setMobileOpen(false)} />
                  <MobileLink to="/contact" label="Contact" onNavigate={() => setMobileOpen(false)} />
                </div>
              )}

              <Link to="/contact" onClick={() => setMobileOpen(false)} className="btn-gold mt-3 w-full">
                <span>Get In Touch</span>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function MobileLink({ to, label, onNavigate, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        `rounded-md px-3 py-3 text-sm font-semibold uppercase tracking-wide ${
          isActive ? 'bg-white/10 text-brand-gold' : 'text-white hover:bg-white/10 hover:text-brand-gold'
        }`
      }
    >
      {label}
    </NavLink>
  )
}
