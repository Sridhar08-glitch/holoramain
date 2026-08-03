import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext.jsx'

export default function Logout() {
  const shouldReduceMotion = useReducedMotion()
  const { logout } = useAuth()
  const [done, setDone] = useState(false)
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    ran.current = true
    logout().finally(() => setDone(true))
  }, [logout])

  return (
    <section className="section bg-brand-purple text-white">
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="container-page flex flex-col items-center justify-center py-16 text-center"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-gold text-2xl font-black text-brand-purpledark">
          {done ? '✓' : '…'}
        </div>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {done ? 'You have been logged out' : 'Logging you out…'}
        </h1>
        <p className="mt-4 max-w-md text-white/75">
          {done
            ? 'Thanks for training with Holora Performance. Come back any time.'
            : 'One moment while we securely end your session.'}
        </p>
        <Link to="/" className="btn-gold mt-8">
          <span>Back to Home</span>
        </Link>
      </motion.div>
    </section>
  )
}
