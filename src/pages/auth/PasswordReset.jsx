import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthShell from '../../components/AuthShell.jsx'
import FormField from '../../components/FormField.jsx'

const steps = ['Request', 'Verify', 'New Password', 'Done']

function StepIndicator({ step }) {
  return (
    <ol className="mb-8 flex items-center justify-between gap-2" aria-label="Password reset progress">
      {steps.map((label, i) => {
        const stepNumber = i + 1
        const isComplete = stepNumber < step
        const isActive = stepNumber === step
        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                  isComplete
                    ? 'bg-brand-gold text-brand-purpledark'
                    : isActive
                      ? 'border-2 border-brand-purple text-brand-purple dark:border-brand-gold dark:text-brand-gold'
                      : 'border border-slate-300 text-slate-400 dark:border-white/15 dark:text-white/40'
                }`}
              >
                {isComplete ? '✓' : stepNumber}
              </span>
              <span
                className={`text-[0.65rem] font-semibold uppercase tracking-wide ${
                  isActive || isComplete ? 'text-brand-purple dark:text-white' : 'text-slate-400 dark:text-white/40'
                }`}
              >
                {label}
              </span>
            </div>
            {stepNumber < steps.length && (
              <span className={`mb-4 h-px flex-1 ${isComplete ? 'bg-brand-gold' : 'bg-slate-200 dark:bg-white/10'}`} aria-hidden="true" />
            )}
          </li>
        )
      })}
    </ol>
  )
}

export default function PasswordReset() {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')

  function handleRequest(e) {
    e.preventDefault()
    setStep(2)
  }

  function handleVerify(e) {
    e.preventDefault()
    setStep(3)
  }

  function handleNewPassword(e) {
    e.preventDefault()
    setStep(4)
  }

  return (
    <AuthShell
      eyebrow="Account Recovery"
      title="Reset Your Password"
      subtitle={step === 1 ? "Enter your email address and we'll send you a link to reset your password." : undefined}
    >
      <StepIndicator step={step} />

      {step === 1 && (
        <form onSubmit={handleRequest} className="space-y-5" noValidate>
          <FormField
            id="email"
            label="Email Address"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className="btn-purple w-full">
            Send Reset Link
          </button>
        </form>
      )}

      {step === 2 && (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold/20 text-2xl">✉️</div>
          <p className="mt-4 font-semibold text-brand-purple dark:text-white">Check your inbox</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
            If an account exists for <span className="font-semibold">{email || 'that email'}</span>, a reset link is on
            its way.
          </p>
          <button type="button" onClick={() => setStep(3)} className="btn-purple mt-6 w-full">
            <span>I clicked the link (demo)</span>
          </button>
          <button type="button" onClick={() => setStep(1)} className="mt-3 text-sm font-semibold text-brand-purple hover:underline dark:text-brand-gold">
            Use a different email
          </button>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={handleNewPassword} className="space-y-5" noValidate>
          <p className="text-sm text-slate-600 dark:text-white/70">Choose a new password for your account.</p>
          <FormField
            id="newPassword"
            label="New Password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            hint="At least 8 characters, with a number and a symbol."
            required
          />
          <FormField id="confirmNewPassword" label="Confirm New Password" type="password" placeholder="••••••••" autoComplete="new-password" required />
          <button type="submit" className="btn-purple w-full">
            Update Password
          </button>
        </form>
      )}

      {step === 4 && (
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-gold text-2xl font-black text-brand-purpledark">
            ✓
          </div>
          <p className="mt-4 font-semibold text-brand-purple dark:text-white">Password updated</p>
          <p className="mt-2 text-sm text-slate-600 dark:text-white/70">
            Your password has been changed (demo). You can now log in with your new password.
          </p>
          <Link to="/login" className="btn-purple mt-6 w-full">
            <span>Continue to Log In</span>
          </Link>
        </div>
      )}

      {step === 1 && (
        <p className="mt-6 text-center text-sm text-slate-600 dark:text-white/70">
          Remembered your password?{' '}
          <Link to="/login" className="font-semibold text-brand-purple hover:underline dark:text-brand-gold">
            Log In
          </Link>
        </p>
      )}
    </AuthShell>
  )
}
