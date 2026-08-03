import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import FormField from '../../components/FormField.jsx'
import SocialAuthButtons from '../../components/SocialAuthButtons.jsx'
import { useAuth } from '../../context/AuthContext.jsx'
import { ApiError } from '../../lib/apiClient.js'

const selectClass =
  'mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-brand-purple focus:outline-none focus:ring-2 focus:ring-brand-purple/20 dark:border-white/15 dark:bg-white/5 dark:text-white dark:focus:border-brand-gold dark:focus:ring-brand-gold/20'

function Select({ id, label, value, onChange, options, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-brand-purple dark:text-white">
        {label}
      </label>
      <select id={id} name={id} value={value} onChange={onChange} className={selectClass}>
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-slate-900 dark:text-white dark:bg-brand-nightsoft">
            {o.label}
          </option>
        ))}
      </select>
    </div>
  )
}

const STEP_LABELS = ['Account', 'Verify Email', 'Username', 'Your Profile', 'Done']

function StepProgress({ step }) {
  return (
    <div className="mb-8 flex items-center gap-1.5">
      {STEP_LABELS.slice(0, 4).map((label, i) => (
        <div key={label} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? 'bg-brand-gold' : 'bg-slate-200 dark:bg-white/10'}`} title={label} />
      ))}
    </div>
  )
}

export default function Register() {
  const auth = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(0) // 0 account, 1 otp, 2 username, 3 profile, 4 done
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Step 0 — account basics
  const [account, setAccount] = useState({ name: '', email: '', password: '', confirmPassword: '', referralCode: '' })
  const [agreed, setAgreed] = useState(false)

  // Step 1 — OTP
  const [otp, setOtp] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)

  // Step 2 — username
  const [username, setUsernameInput] = useState('')
  const [usernameCheck, setUsernameCheck] = useState(null) // { available, reason }
  const [checkingUsername, setCheckingUsername] = useState(false)

  // Step 3 — profile / onboarding data (mirrors the fields the backend
  // actually syncs from onboarding — see AuthContext.saveOnboardingStep)
  const [profile, setProfile] = useState({
    gender: '',
    age: '',
    height_cm: '',
    weight_kg: '',
    fitness_level: '',
    goal: '',
    activity_level: '',
    diet_preference: '',
    food_allergies: '',
    wearable: '',
  })

  useEffect(() => {
    if (resendCooldown <= 0) return undefined
    const t = setTimeout(() => setResendCooldown((c) => c - 1), 1000)
    return () => clearTimeout(t)
  }, [resendCooldown])

  useEffect(() => {
    if (step !== 2 || username.trim().length < 3) {
      setUsernameCheck(null)
      return undefined
    }
    setCheckingUsername(true)
    const t = setTimeout(async () => {
      try {
        const result = await auth.checkUsernameAvailability(username.trim())
        setUsernameCheck(result)
      } catch {
        setUsernameCheck(null)
      } finally {
        setCheckingUsername(false)
      }
    }, 450)
    return () => clearTimeout(t)
  }, [username, step, auth])

  function updateAccount(e) {
    setAccount((f) => ({ ...f, [e.target.name]: e.target.value }))
  }
  function updateProfile(e) {
    setProfile((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleAccountSubmit(e) {
    e.preventDefault()
    setError('')
    if (account.password !== account.confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please agree to the Terms & Conditions and Privacy Policy to continue.')
      return
    }
    setSubmitting(true)
    try {
      await auth.register({
        email: account.email,
        firstName: account.name,
        password: account.password,
        confirmPassword: account.confirmPassword,
        referralCode: account.referralCode || undefined,
      })
      setStep(1)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleOtpSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      await auth.verifyOtp({ email: account.email, otp: otp.trim() })
      setStep(2)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Invalid or expired code. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleResendOtp() {
    setError('')
    try {
      await auth.resendOtp(account.email)
      setResendCooldown(30)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Could not resend the code. Please try again.')
    }
  }

  async function handleUsernameSubmit(e) {
    e.preventDefault()
    setError('')
    if (!usernameCheck?.available) {
      setError('Please choose an available username first.')
      return
    }
    setSubmitting(true)
    try {
      await auth.setUsername(username.trim())
      setStep(3)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'That username could not be set. Please try another.')
    } finally {
      setSubmitting(false)
    }
  }

  async function handleProfileSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const data = { ...profile }
      if (data.age) data.age = Number(data.age)
      if (data.height_cm) data.height_cm = Number(data.height_cm)
      if (data.weight_kg) data.weight_kg = Number(data.weight_kg)
      Object.keys(data).forEach((k) => {
        if (data[k] === '') delete data[k]
      })
      await auth.saveOnboardingStep(1, data)
      await auth.completeOnboarding()
      await auth.acceptConsent()
      setStep(4)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Something went wrong finishing your profile. You can complete it later from your Account page.')
      // Even if this step fails, the account itself is real and verified —
      // don't trap the user on a broken form.
      setStep(4)
    } finally {
      setSubmitting(false)
    }
  }

  function handleSkipProfile() {
    setStep(4)
  }

  if (step === 4) {
    return (
      <AuthShell eyebrow="Join Holora" title="Welcome to Holora!" subtitle="Your account is ready.">
        <div className="rounded-xl bg-brand-gold/10 p-6 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold text-xl font-black text-brand-purpledark">
            ✓
          </div>
          <p className="mt-4 font-semibold text-brand-purple dark:text-white">You're all set</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
            You're starting on the FREE plan — create a profile, join the community, and preview Global Gym content. Upgrade to Elite or Ultra any time from your Account page.
          </p>
        </div>
        <button type="button" onClick={() => navigate('/account')} className="btn-purple mt-6 w-full">
          <span>Continue to Account</span>
        </button>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      eyebrow="Join Holora"
      title={step === 0 ? 'Create Your Account' : step === 1 ? 'Verify Your Email' : step === 2 ? 'Choose a Username' : 'Tell Us About You'}
      subtitle={
        step === 0
          ? 'Start your journey and experience what is possible.'
          : step === 1
            ? `We sent a 6-digit code to ${account.email}.`
            : step === 2
              ? 'This is how other members and trainers will see you.'
              : 'A few quick details so Holora can personalize your training and nutrition — you can skip this and fill it in later.'
      }
      wide={step === 3}
    >
      <StepProgress step={step} />

      {error && (
        <p role="alert" className="mb-5 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300">
          {error}
        </p>
      )}

      {step === 0 && (
        <>
          <form onSubmit={handleAccountSubmit} className="space-y-5" noValidate>
            <FormField id="name" label="Full Name" placeholder="Jane Doe" autoComplete="name" value={account.name} onChange={updateAccount} />
            <FormField id="email" label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" required value={account.email} onChange={updateAccount} />
            <FormField
              id="password"
              label="Password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
              hint="At least 8 characters, with an uppercase letter, a lowercase letter, a number and a symbol (@$!%*?&#)."
              required
              value={account.password}
              onChange={updateAccount}
            />
            <FormField id="confirmPassword" label="Confirm Password" type="password" placeholder="••••••••" autoComplete="new-password" required value={account.confirmPassword} onChange={updateAccount} />
            <FormField id="referralCode" label="Referral Code (optional)" placeholder="e.g. HOLORA10" value={account.referralCode} onChange={updateAccount} />
            <label className="flex items-start gap-2 text-xs text-slate-500 dark:text-white/50">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-brand-purple focus:ring-brand-purple dark:border-white/20 dark:bg-white/5"
              />
              <span>
                I agree to the{' '}
                <Link to="/legal/terms" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
                  Terms &amp; Conditions
                </Link>{' '}
                and{' '}
                <Link to="/legal/privacy-policy" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            <button type="submit" disabled={submitting} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'Creating Account…' : 'Create Account'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-white/40">Or continue with</span>
            <span className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
          </div>
          <SocialAuthButtons onSuccess={() => navigate('/account', { replace: true })} onError={setError} />

          <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/70">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
              Log In
            </Link>
          </p>
        </>
      )}

      {step === 1 && (
        <form onSubmit={handleOtpSubmit} className="space-y-5" noValidate>
          <FormField id="otp" label="6-Digit Code" placeholder="123456" autoComplete="one-time-code" required value={otp} onChange={(e) => setOtp(e.target.value)} />
          <button type="submit" disabled={submitting || otp.trim().length !== 6} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Verifying…' : 'Verify & Continue'}
          </button>
          <button
            type="button"
            onClick={handleResendOtp}
            disabled={resendCooldown > 0}
            className="w-full text-center text-sm font-semibold text-brand-purple hover:underline disabled:cursor-not-allowed disabled:text-slate-400 disabled:no-underline dark:text-brand-gold dark:disabled:text-white/30"
          >
            {resendCooldown > 0 ? `Resend code in ${resendCooldown}s` : 'Resend code'}
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleUsernameSubmit} className="space-y-5" noValidate>
          <div>
            <FormField
              id="username"
              label="Username"
              placeholder="jane_doe"
              autoComplete="off"
              required
              value={username}
              onChange={(e) => setUsernameInput(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
            />
            <p className="mt-1.5 text-xs text-slate-500 dark:text-white/50">3–30 characters — letters, numbers and underscores only.</p>
            {username.trim().length >= 3 && (
              <p className={`mt-2 text-sm font-semibold ${checkingUsername ? 'text-slate-400 dark:text-white/40' : usernameCheck?.available ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {checkingUsername ? 'Checking availability…' : usernameCheck?.available ? '✓ Username available' : usernameCheck ? usernameCheck.reason || 'Username not available' : ''}
              </p>
            )}
          </div>
          <button type="submit" disabled={submitting || !usernameCheck?.available} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
            {submitting ? 'Saving…' : 'Continue'}
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleProfileSubmit} className="space-y-5" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <Select
              id="gender"
              label="Gender"
              value={profile.gender}
              onChange={updateProfile}
              placeholder="Select..."
              options={[
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' },
              ]}
            />
            <FormField id="age" label="Age" type="number" placeholder="28" value={profile.age} onChange={updateProfile} />
            <FormField id="height_cm" label="Height (cm)" type="number" placeholder="175" value={profile.height_cm} onChange={updateProfile} />
            <FormField id="weight_kg" label="Weight (kg)" type="number" placeholder="72" value={profile.weight_kg} onChange={updateProfile} />
            <Select
              id="fitness_level"
              label="Fitness Level"
              value={profile.fitness_level}
              onChange={updateProfile}
              placeholder="Select..."
              options={[
                { value: 'beginner', label: 'Beginner' },
                { value: 'intermediate', label: 'Intermediate' },
                { value: 'advanced', label: 'Advanced' },
              ]}
            />
            <Select
              id="goal"
              label="Primary Goal"
              value={profile.goal}
              onChange={updateProfile}
              placeholder="Select..."
              options={[
                { value: 'lose_fat', label: 'Lose Fat' },
                { value: 'maintain', label: 'Maintain' },
                { value: 'gain_muscle', label: 'Gain Muscle' },
                { value: 'cut', label: 'Fighter Cut' },
              ]}
            />
            <Select
              id="activity_level"
              label="Activity Level"
              value={profile.activity_level}
              onChange={updateProfile}
              placeholder="Select..."
              options={[
                { value: 'sedentary', label: 'Sedentary' },
                { value: 'lightly_active', label: 'Lightly Active' },
                { value: 'moderately_active', label: 'Moderately Active' },
                { value: 'very_active', label: 'Very Active' },
                { value: 'extremely_active', label: 'Extremely Active' },
              ]}
            />
            <Select
              id="diet_preference"
              label="Diet Preference"
              value={profile.diet_preference}
              onChange={updateProfile}
              placeholder="Select..."
              options={[
                { value: 'omnivore', label: 'Omnivore' },
                { value: 'vegetarian', label: 'Vegetarian' },
                { value: 'vegan', label: 'Vegan' },
                { value: 'keto', label: 'Keto' },
                { value: 'paleo', label: 'Paleo' },
                { value: 'mediterranean', label: 'Mediterranean' },
              ]}
            />
          </div>
          <FormField id="food_allergies" label="Food Allergies (optional)" placeholder="e.g. peanuts, shellfish" value={profile.food_allergies} onChange={updateProfile} />
          <FormField id="wearable" label="Wearable Device (optional)" placeholder="e.g. apple_watch, whoop, garmin" value={profile.wearable} onChange={updateProfile} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="submit" disabled={submitting} className="btn-purple w-full disabled:cursor-not-allowed disabled:opacity-60">
              {submitting ? 'Saving…' : 'Finish Setup'}
            </button>
            <button
              type="button"
              onClick={handleSkipProfile}
              className="w-full rounded-full border-2 border-brand-purple px-7 py-3 text-sm font-bold uppercase tracking-wide text-brand-purple transition-colors hover:bg-brand-purple hover:text-white dark:border-white/30 dark:text-white dark:hover:bg-white/10"
            >
              Skip for now
            </button>
          </div>
        </form>
      )}
    </AuthShell>
  )
}
