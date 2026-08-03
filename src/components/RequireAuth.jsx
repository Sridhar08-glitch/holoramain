import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Route guard for pages that should only be reachable by a logged-in member
// — trainer applications and event submissions both require a real account
// on the backend (see AuthContext's submitTrainerApplication / submitEvent).
// Logged-out visitors are bounced to /login with the page they wanted
// stashed in router state, so Login can send them back after signing in.
export default function RequireAuth({ children, message }) {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'idle' || status === 'loading') {
    return (
      <div className="container-page py-24 text-center text-slate-400 dark:text-white/40">
        Checking your account…
      </div>
    )
  }

  if (status !== 'authenticated') {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          notice: message || 'Log in or create a free Holora account first — this page is only available to registered members.',
        }}
      />
    )
  }

  return children
}
