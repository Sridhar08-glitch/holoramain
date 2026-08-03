import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { ApiError } from '../lib/apiClient.js'

// Real Google + Facebook social login, wired to the backend's
// /HoloraPerformance/auth/social-login/ endpoint (Holora/views.py's
// SocialLoginView) — not a placeholder. Apple is deliberately left out here:
// the backend verifies Apple's identity token against APPLE_CLIENT_ID
// (com.hope.app), which matches the native app's bundle id, not a
// configured Sign-in-with-Apple web Services ID + redirect URI, so a web
// Apple button would fail verification server-side until that's set up.
//
// Client IDs are safe to ship in frontend code (they identify the app, not
// a secret) and default to the same values already configured on the
// backend so this works without a local .env file.
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '837818596401-379hpa7p5e210no22o11bedip88ea58i.apps.googleusercontent.com'
const FACEBOOK_APP_ID = import.meta.env.VITE_FACEBOOK_APP_ID || '3884962211797709'

function GoogleLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" fill="#4285F4" />
      <path d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.5 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.3v3.1C3.3 21.3 7.3 24 12 24Z" fill="#34A853" />
      <path d="M5.4 14.4c-.2-.7-.4-1.4-.4-2.4s.1-1.7.4-2.4V6.5H1.3C.5 8.1 0 10 0 12s.5 3.9 1.3 5.5l4.1-3.1Z" fill="#FBBC05" />
      <path d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.5l4.1 3.1c.9-2.8 3.5-4.8 6.6-4.8Z" fill="#EA4335" />
    </svg>
  )
}

function FacebookLogo({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        d="M15.5 12.5h-2.2V20h-3v-7.5H8.7v-2.6h1.6V8.4c0-1.6.9-3 3.4-3 1 0 1.7.1 1.7.1v2.4h-1.2c-.9 0-1.1.4-1.1 1.1v1.9h2.3l-.3 2.6Z"
        fill="#fff"
      />
    </svg>
  )
}

// Rejects on script error AND on a timeout — some network conditions (ad
// blockers, corporate firewalls, offline dev environments) never fire
// either `onload` or `onerror`, which otherwise leaves the caller waiting
// forever with no signal at all.
function loadScript(id, src, timeoutMs = 7000) {
  return new Promise((resolve, reject) => {
    if (document.getElementById(id)) {
      resolve()
      return
    }
    const timer = setTimeout(() => reject(new Error(`Timed out loading ${src}`)), timeoutMs)
    const script = document.createElement('script')
    script.id = id
    script.src = src
    script.async = true
    script.defer = true
    script.onload = () => {
      clearTimeout(timer)
      resolve()
    }
    script.onerror = () => {
      clearTimeout(timer)
      reject(new Error(`Failed to load ${src}`))
    }
    document.body.appendChild(script)
  })
}

export default function SocialAuthButtons({ onSuccess, onError }) {
  const auth = useAuth()
  const [ready, setReady] = useState({ google: false, facebook: false })
  const [failed, setFailed] = useState({ google: false, facebook: false })
  const [busy, setBusy] = useState(false)

  // ---- Google Identity Services ----
  useEffect(() => {
    let cancelled = false

    async function handleCredential(response) {
      setBusy(true)
      try {
        const user = await auth.socialLogin('google', response.credential)
        onSuccess?.(user)
      } catch (err) {
        onError?.(err instanceof ApiError ? err.message : 'Google sign-in failed. Please try again.')
      } finally {
        setBusy(false)
      }
    }

    loadScript('google-identity-services', 'https://accounts.google.com/gsi/client')
      .then(() => {
        if (cancelled || !window.google?.accounts?.id) return
        // No renderButton() here on purpose — Google's rendered widget is an
        // iframe with its own fixed internal layout (hence the leftover
        // white sliver when stretched to full width), and its handful of
        // preset themes never actually match our own outlined button. Using
        // initialize() + prompt() instead lets the button below be a plain,
        // fully custom element identical in style to the Facebook one.
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredential,
        })
        setReady((r) => ({ ...r, google: true }))
      })
      .catch(() => {
        // Fails soft — the rest of the login form (email/password) stays
        // fully usable — but the person needs to actually see that Google
        // sign-in isn't available instead of staring at "Loading…" forever.
        if (!cancelled) setFailed((f) => ({ ...f, google: true }))
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ---- Facebook JS SDK ----
  useEffect(() => {
    let cancelled = false

    loadScript('facebook-jssdk', 'https://connect.facebook.net/en_US/sdk.js')
      .then(() => {
        if (cancelled) return
        window.FB?.init({ appId: FACEBOOK_APP_ID, cookie: false, xfbml: false, version: 'v19.0' })
        setReady((r) => ({ ...r, facebook: true }))
      })
      .catch(() => {
        if (!cancelled) setFailed((f) => ({ ...f, facebook: true }))
      })

    return () => {
      cancelled = true
    }
  }, [])

  function handleGoogleClick() {
    if (!window.google?.accounts?.id) return
    window.google.accounts.id.prompt()
  }

  async function handleFacebookClick() {
    if (!window.FB) return
    setBusy(true)
    try {
      const response = await new Promise((resolve) => window.FB.login(resolve, { scope: 'public_profile,email' }))
      if (response.status !== 'connected' || !response.authResponse?.accessToken) {
        setBusy(false)
        return
      }
      const user = await auth.socialLogin('facebook', response.authResponse.accessToken)
      onSuccess?.(user)
    } catch (err) {
      onError?.(err instanceof ApiError ? err.message : 'Facebook sign-in failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className={`grid gap-3 ${busy ? 'pointer-events-none opacity-60' : ''}`}>
      <button
        type="button"
        onClick={handleGoogleClick}
        disabled={!ready.google}
        className={`flex h-10 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors disabled:cursor-not-allowed dark:hover:border-brand-gold ${
          failed.google
            ? 'border-dashed border-slate-300 text-slate-400 dark:border-white/15 dark:text-white/40'
            : 'border-slate-300 text-slate-700 hover:border-brand-purple disabled:opacity-50 dark:border-white/15 dark:text-white/80'
        }`}
      >
        {!failed.google && <GoogleLogo className="h-[18px] w-[18px] flex-shrink-0" />}
        {failed.google ? 'Google sign-in unavailable' : ready.google ? 'Continue with Google' : 'Loading Google sign-in…'}
      </button>
      <button
        type="button"
        onClick={handleFacebookClick}
        disabled={!ready.facebook}
        className={`flex h-10 items-center justify-center gap-2 rounded-lg border text-sm font-semibold transition-colors disabled:cursor-not-allowed dark:hover:border-brand-gold ${
          failed.facebook
            ? 'border-dashed border-slate-300 text-slate-400 dark:border-white/15 dark:text-white/40'
            : 'border-slate-300 text-slate-700 hover:border-brand-purple disabled:opacity-50 dark:border-white/15 dark:text-white/80'
        }`}
      >
        {!failed.facebook && <FacebookLogo className="h-[18px] w-[18px] flex-shrink-0" />}
        {failed.facebook ? 'Facebook sign-in unavailable' : ready.facebook ? 'Continue with Facebook' : 'Loading Facebook sign-in…'}
      </button>
    </div>
  )
}
