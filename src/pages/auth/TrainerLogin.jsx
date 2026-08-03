import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import FormField from '../../components/FormField.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ApiError } from '../../lib/apiClient.js'

export default function TrainerLogin() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setNotice('')
    setSubmitting(true)
    try {
      const user = await auth.login({ email: form.email, password: form.password })
      if (user && user.role && user.role !== 'trainer') {
        setNotice(
          "You're logged in, but this account isn't registered as a trainer yet. Submit a trainer application below to activate your TrainerConsole."
        )
        return
      }
      navigate('/trainers-hub')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (notice) {
    return (
      <AuthShell eyebrow="Trainer Login" title="Almost there" subtitle="Your Holora account is active — one more step for trainer access.">
        <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
          <p className="text-sm text-slate-700 dark:text-white/80">{notice}</p>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/trainer-register" className="btn-purple flex-1 text-center">
            <span>Apply as a Trainer</span>
          </Link>
          <Link
            to="/account"
            className="flex-1 rounded-full border-2 border-brand-purple px-7 py-3 text-center text-sm font-bold uppercase tracking-wide text-brand-purple transition-colors hover:bg-brand-purple hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
          >
            Go to My Account
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell eyebrow="Trainer Login" title="Trainer Log In" subtitle="Access your TrainerConsole, calendar, clients and analytics.">
      <p className="mb-5 rounded-lg bg-brand-purple/5 px-4 py-3 text-xs text-slate-600 dark:bg-white/5 dark:text-white/60">
        Trainers sign in with the same Holora account as members. If your account has been approved as a trainer, you'll be sent to your TrainerConsole automatically.
      </p>
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
            {error}
          </p>
        )}
        <FormField id="email" label="Trainer Email" type="email" placeholder="you@example.com" autoComplete="email" required value={form.email} onChange={update} />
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
      <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/70">
        New trainer?{' '}
        <Link to="/trainer-register" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
          Register as a Trainer
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-slate-600 dark:text-white/70">
        Looking for a member account instead?{' '}
        <Link to="/login" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
          Member Login
        </Link>
      </p>
    </AuthShell>
  )
}
