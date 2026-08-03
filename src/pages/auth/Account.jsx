import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../../components/PageHero.jsx'
import { StaggerGrid, StaggerItem } from '../../components/motion/StaggerGrid.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ApiError } from '../../lib/apiClient.js'

const selectClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'
const inputClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/30 dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'

const quickLinks = [
  { to: '/members', label: 'Members', description: 'Browse the global community' },
  { to: '/checkout', label: 'Checkout', description: 'Manage your membership & orders' },
  { to: '/support', label: 'Support', description: 'Get help from our team' },
  { to: '/logout', label: 'Log Out', description: 'Sign out of your account' },
]

function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="font-semibold text-brand-purple dark:text-white">{label}</span>
      {children}
    </label>
  )
}

function GatePanel() {
  const auth = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function resolve() {
    setError('')
    setBusy(true)
    try {
      if (auth.accountGate === 'consent') {
        await auth.acceptConsent()
      } else if (auth.accountGate === 'onboarding') {
        await auth.completeOnboarding()
      } else if (auth.accountGate === 'username') {
        // Handled inline below via the username form instead.
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  if (auth.accountGate === 'username') return <UsernameGate />

  return (
    <div className="card text-center">
      <p className="font-semibold text-brand-purple dark:text-white">One more step to finish setting up your account</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
        {auth.accountGate === 'consent'
          ? 'Please accept our Terms & Conditions and Privacy Policy to unlock your profile.'
          : 'Your account is verified — finish onboarding to unlock your profile and dashboard.'}
      </p>
      {error && <p className="mt-3 text-sm text-red-600 dark:text-red-400">{error}</p>}
      <button type="button" onClick={resolve} disabled={busy} className="btn-purple mt-5 disabled:cursor-not-allowed disabled:opacity-60">
        <span>{busy ? 'Please wait…' : auth.accountGate === 'consent' ? 'Accept & Continue' : 'Complete Onboarding'}</span>
      </button>
    </div>
  )
}

function UsernameGate() {
  const auth = useAuth()
  const [username, setUsernameInput] = useState('')
  const [check, setCheck] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (username.trim().length < 3) {
      setCheck(null)
      return undefined
    }
    const t = setTimeout(async () => {
      try {
        setCheck(await auth.checkUsernameAvailability(username.trim()))
      } catch {
        setCheck(null)
      }
    }, 450)
    return () => clearTimeout(t)
  }, [username, auth])

  async function submit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await auth.setUsername(username.trim())
      await auth.loadProfile()
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'That username could not be set. Please try another.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <p className="font-semibold text-brand-purple dark:text-white">Choose a username to continue</p>
      <p className="mt-2 text-sm text-slate-600 dark:text-white/70">This is how other members and trainers will see you.</p>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={username}
          onChange={(e) => setUsernameInput(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
          placeholder="jane_doe"
          className={`${inputClass} mt-0 sm:flex-1`}
        />
        <button type="submit" disabled={busy || !check?.available} className="btn-purple whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60">
          <span>{busy ? 'Saving…' : 'Save Username'}</span>
        </button>
      </form>
      {username.trim().length >= 3 && (
        <p className={`mt-2 text-sm font-semibold ${check?.available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {check ? (check.available ? '✓ Available' : check.reason || 'Not available') : 'Checking…'}
        </p>
      )}
      {error && <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  )
}

function ProfileEditor({ user }) {
  const auth = useAuth()
  const [form, setForm] = useState({
    first_name: user.first_name || '',
    last_name: user.last_name || '',
    display_name: user.display_name || '',
    phone_number: user.phone_number || '',
    date_of_birth: user.date_of_birth || '',
    gender: user.gender || '',
    fitness_goal: user.fitness_goal || '',
    fitness_level: user.fitness_level || '',
    height_cm: user.height_cm ?? '',
    weight_kg: user.weight_kg ?? '',
    unit_system: user.unit_system || '',
    timezone: user.timezone || '',
  })
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  function update(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)
    try {
      const payload = { ...form }
      if (payload.height_cm !== '') payload.height_cm = Number(payload.height_cm)
      else delete payload.height_cm
      if (payload.weight_kg !== '') payload.weight_kg = Number(payload.weight_kg)
      else delete payload.weight_kg
      await auth.updateProfile(payload)
      setMessage('Profile updated.')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not save your profile. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card mt-6 space-y-5">
      <h3 className="font-display text-lg font-bold text-brand-purple dark:text-white">Edit Profile</h3>
      {message && <p className="rounded-lg bg-green-50 px-4 py-2.5 text-sm text-green-700 dark:bg-green-500/10 dark:text-green-300">{message}</p>}
      {error && <p className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">{error}</p>}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="First Name">
          <input name="first_name" value={form.first_name} onChange={update} className={inputClass} />
        </Field>
        <Field label="Last Name">
          <input name="last_name" value={form.last_name} onChange={update} className={inputClass} />
        </Field>
        <Field label="Display Name">
          <input name="display_name" value={form.display_name} onChange={update} className={inputClass} />
        </Field>
        <Field label="Phone Number">
          <input name="phone_number" value={form.phone_number} onChange={update} className={inputClass} />
        </Field>
        <Field label="Date of Birth">
          <input type="date" name="date_of_birth" value={form.date_of_birth || ''} onChange={update} className={inputClass} />
        </Field>
        <Field label="Gender">
          <select name="gender" value={form.gender} onChange={update} className={selectClass}>
            <option value="">Not set</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </Field>
        <Field label="Fitness Level">
          <select name="fitness_level" value={form.fitness_level} onChange={update} className={selectClass}>
            <option value="">Not set</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </Field>
        <Field label="Fitness Goal">
          <select name="fitness_goal" value={form.fitness_goal} onChange={update} className={selectClass}>
            <option value="">Not set</option>
            <option value="lose_fat">Lose Fat</option>
            <option value="maintain">Maintain</option>
            <option value="gain_muscle">Gain Muscle</option>
            <option value="cut">Fighter Cut</option>
          </select>
        </Field>
        <Field label="Height (cm)">
          <input type="number" name="height_cm" value={form.height_cm} onChange={update} className={inputClass} />
        </Field>
        <Field label="Weight (kg)">
          <input type="number" name="weight_kg" value={form.weight_kg} onChange={update} className={inputClass} />
        </Field>
        <Field label="Unit System">
          <select name="unit_system" value={form.unit_system} onChange={update} className={selectClass}>
            <option value="">Not set</option>
            <option value="metric">Metric</option>
            <option value="imperial">Imperial</option>
          </select>
        </Field>
        <Field label="Timezone">
          <input name="timezone" value={form.timezone} onChange={update} placeholder="e.g. Europe/Berlin" className={inputClass} />
        </Field>
      </div>
      <button type="submit" disabled={saving} className="btn-purple disabled:cursor-not-allowed disabled:opacity-60">
        <span>{saving ? 'Saving…' : 'Save Changes'}</span>
      </button>
    </form>
  )
}

export default function Account() {
  const auth = useAuth()
  const [editing, setEditing] = useState(false)

  if (auth.status === 'idle' || auth.status === 'loading') {
    return (
      <section className="section bg-white dark:bg-brand-night">
        <div className="container-page max-w-3xl py-24 text-center text-slate-400 dark:text-white/40">Loading your account…</div>
      </section>
    )
  }

  if (auth.status === 'unauthenticated') {
    return (
      <>
        <PageHero eyebrow="My Account" title="Account Overview" subtitle="Log in to see your Holora profile and dashboard." />
        <section className="section bg-white dark:bg-brand-night">
          <div className="container-page max-w-md text-center">
            <p className="text-slate-600 dark:text-white/70">You need to be logged in to view this page.</p>
            <div className="mt-6 flex justify-center gap-4">
              <Link to="/login" className="btn-purple">
                <span>Log In</span>
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-full border-2 border-brand-purple px-7 py-3 text-sm font-bold uppercase tracking-wide text-brand-purple transition-colors hover:bg-brand-purple hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
              >
                Register
              </Link>
            </div>
          </div>
        </section>
      </>
    )
  }

  const user = auth.user

  return (
    <>
      <PageHero eyebrow="My Account" title="Account Overview" subtitle="Your real Holora profile and dashboard." />
      <section className="section bg-white dark:bg-brand-night">
        <div className="container-page max-w-3xl">
          {auth.accountGate ? (
            <GatePanel />
          ) : user ? (
            <>
              <div className="card">
                <div className="flex flex-col items-center gap-6 sm:flex-row">
                  <div className="flex h-24 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-purple text-3xl font-black text-white">
                    {user.profile_photo_url ? (
                      <img src={user.profile_photo_url} alt="" className="h-full w-full object-cover" />
                    ) : (
                      (user.display_name || user.first_name || user.username || '?').slice(0, 2).toUpperCase()
                    )}
                  </div>
                  <div className="text-center sm:text-left">
                    <h2 className="font-display text-2xl font-bold text-brand-purple dark:text-white">
                      {user.full_name || user.display_name || user.username}
                    </h2>
                    <p className="text-slate-600 dark:text-white/70">{user.email}</p>
                    <span className="mt-2 inline-block rounded-full bg-brand-gold/20 px-4 py-1 text-xs font-bold uppercase tracking-wide text-brand-purpledark dark:text-brand-gold">
                      {user.tier || user.role || 'Member'}
                    </span>
                  </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Coin Balance', value: user.coin_balance ?? 0 },
                    { label: 'Total XP', value: user.total_xp ?? 0 },
                    { label: 'Streak', value: `${user.streak_days ?? 0} Days` },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl border border-slate-200 p-4 text-center transition-colors hover:border-brand-gold/50 dark:border-white/10">
                      <p className="font-display text-2xl font-bold text-brand-purple dark:text-white">{s.value}</p>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-white/50">{s.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button type="button" onClick={() => setEditing((v) => !v)} className="btn-purple">
                    <span>{editing ? 'Hide Editor' : 'Edit Profile'}</span>
                  </button>
                  <Link
                    to="/logout"
                    className="inline-flex items-center justify-center rounded-full border-2 border-brand-purple px-7 py-3 text-sm font-bold uppercase tracking-wide text-brand-purple transition-colors hover:bg-brand-purple hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
                  >
                    Log Out
                  </Link>
                </div>
              </div>

              {editing && <ProfileEditor user={user} />}

              <StaggerGrid className="mt-6 grid gap-4 sm:grid-cols-2">
                {quickLinks.map((l) => (
                  <StaggerItem key={l.to}>
                    <Link
                      to={l.to}
                      className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/40 hover:shadow-lg dark:border-white/10 dark:bg-brand-nightsoft dark:hover:border-brand-gold/40"
                    >
                      <div>
                        <p className="font-semibold text-brand-purple dark:text-white">{l.label}</p>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-white/50">{l.description}</p>
                      </div>
                      <svg
                        className="h-5 w-5 flex-shrink-0 text-brand-purple transition-transform duration-300 group-hover:translate-x-1 dark:text-brand-gold"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </>
          ) : (
            <p className="text-center text-slate-500 dark:text-white/50">Could not load your profile. Please refresh the page.</p>
          )}
        </div>
      </section>
    </>
  )
}
