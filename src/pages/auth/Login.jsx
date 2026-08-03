import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import FormField from '../../components/FormField.jsx'
import SocialAuthButtons from '../../components/SocialAuthButtons.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ApiError } from '../../lib/apiClient.js'

// Trainers use this same login form (there's no separate trainer login), but
// once we know the account is role="trainer" they belong on the dedicated
// TrainerConsole subdomain, not the main marketing/member app. This is a
// hard cross-origin redirect (not react-router navigate), since it's a
// different subdomain entirely. NOTE: this only sends the browser there —
// it does not hand off the access/refresh tokens, so trainer.holoraperformance.com
// needs its own way to pick up the session (shared-domain cookies, or its
// own login) for this to feel seamless. Flag that to the backend/infra team
// if it isn't already handled.
const TRAINER_DASHBOARD_URL = 'https://trainer.holoraperformance.com'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const notice = location.state?.notice
  const redirectTo = location.state?.from ? `${location.state.from.pathname}${location.state.from.search || ''}` : '/account'
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function afterLogin(loggedInUser) {
    if (loggedInUser?.role === 'trainer') {
      window.location.href = TRAINER_DASHBOARD_URL
      return
    }
    navigate(redirectTo, { replace: true })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const loggedInUser = await login({ email: form.email, password: form.password })
      afterLogin(loggedInUser)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell eyebrow="Member Login" title="Log In" subtitle="Welcome back. Enter your details to access your Holora account.">
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {notice && !error && (
          <p className="rounded-lg border border-brand-gold/40 bg-brand-gold/10 px-4 py-3 text-sm text-brand-purpledark dark:text-brand-gold">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </p>
        )}
        <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" required value={form.email} onChange={update} />
        <FormField id="password" label="Password" type="password" placeholder="••••••••" autoComplete="current-password" required value={form.password} onChange={update} />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2 text-slate-600 dark:text-white/70">
            <input type="checkbox" className="rounded border-slate-300 text-brand-purple focus:ring-brand-purple dark:border-white/20 dark:bg-white/5" />
            Remember me
          </label>
          <Link to="/password-reset" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
            Forgot password?
          </Link>
        </div>
        <button type="submit" disabled={submitting} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
          {submitting ? 'Logging In…' : 'Log In'}
        </button>
      </form>

      <div className="my-6 flex items-center gap-4">
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-white/40">Or continue with</span>
        <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
      </div>
      <SocialAuthButtons onSuccess={afterLogin} onError={setError} />

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/70">
        Don't have an account?{' '}
        <Link to="/register" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
          Register
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-slate-600 dark:text-white/70">
        Trainers log in here too — apply for trainer access from your{' '}
        <Link to="/account" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
          account
        </Link>{' '}
        once you're signed in.
      </p>
    </AuthShell>
  )
}
