import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, ApiError, clearTokens, getAccessToken, getRefreshToken, setTokens } from '../lib/apiClient.js'

// Real integration with the Holora Django backend (see Holora/urls.py,
// Holora/views.py). Endpoints and payload shapes below are taken directly
// from that codebase — not guessed — so field names must stay in sync with
// the backend if it changes.
const ENDPOINTS = {
  register: '/HoloraPerformance/auth/register/',
  verifyOtp: '/HoloraPerformance/auth/verify-otp/',
  sendOtp: '/HoloraPerformance/auth/send-otp/',
  login: '/HoloraPerformance/auth/login/',
  logout: '/HoloraPerformance/auth/logout/',
  profile: '/HoloraPerformance/auth/profile/',
  userConsent: '/HoloraPerformance/auth/user-consent/',
  trainerApplication: '/HoloraPerformance/trainer/trainer-application/',
  usernameAvailability: '/HoloraPerformance/auth/username/availability/',
  usernameSet: '/HoloraPerformance/auth/username/set/',
  onboardingStart: '/HoloraPerformance/auth/user-start/',
  onboardingSaveStep: '/HoloraPerformance/auth/user-save-step/',
  onboardingComplete: '/HoloraPerformance/auth/complete-onboarding/',
  eventSubmit: '/HoloraPerformance/events/events/',
  socialLogin: '/HoloraPerformance/auth/social-login/',
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // idle: haven't checked yet · loading: checking stored token · authenticated
  // / unauthenticated: settled. accountGate flags why /profile/ is blocked
  // even though the user has a valid token (server-side gates, not errors).
  const [status, setStatus] = useState('idle')
  const [accountGate, setAccountGate] = useState(null)

  const loadProfile = useCallback(async () => {
    try {
      const { data } = await api.get(ENDPOINTS.profile)
      setUser(data)
      setAccountGate(null)
      setStatus('authenticated')
      return data
    } catch (err) {
      if (err instanceof ApiError && err.status === 403 && err.data?.requires_consent) {
        setAccountGate('consent')
        setStatus('authenticated')
        return null
      }
      if (err instanceof ApiError && err.status === 403 && err.data?.code === 'onboarding_required') {
        setAccountGate('onboarding')
        setStatus('authenticated')
        return null
      }
      if (err instanceof ApiError && err.status === 403 && err.data?.code === 'username_selection_required') {
        setAccountGate('username')
        setStatus('authenticated')
        return null
      }
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        clearTokens()
        setUser(null)
        setAccountGate(null)
        setStatus('unauthenticated')
        return null
      }
      // Network/unexpected error — don't wipe a possibly-valid session, just
      // surface as unauthenticated for this load so the UI can show a retry.
      setStatus('unauthenticated')
      throw err
    }
  }, [])

  useEffect(() => {
    if (!getAccessToken()) {
      setStatus('unauthenticated')
      return
    }
    setStatus('loading')
    loadProfile().catch(() => {})
  }, [loadProfile])

  const register = useCallback(async ({ email, firstName, password, confirmPassword, referralCode }) => {
    const { data } = await api.post(
      ENDPOINTS.register,
      {
        email,
        first_name: firstName || '',
        password,
        confirm_password: confirmPassword,
        ...(referralCode ? { referral_code: referralCode } : {}),
      },
      { auth: false }
    )
    return data // { email }
  }, [])

  const verifyOtp = useCallback(async ({ email, otp }) => {
    const { data } = await api.post(ENDPOINTS.verifyOtp, { email, otp }, { auth: false })
    setTokens({ access: data?.tokens?.access_token, refresh: data?.tokens?.refresh_token })
    setUser(data?.user || null)
    setAccountGate(null)
    setStatus('authenticated')
    return data
  }, [])

  const resendOtp = useCallback(async (email) => {
    await api.post(ENDPOINTS.sendOtp, { email }, { auth: false })
  }, [])

  const login = useCallback(async ({ email, password }) => {
    const { data } = await api.post(ENDPOINTS.login, { email, password }, { auth: false })
    setTokens({ access: data?.tokens?.access_token, refresh: data?.tokens?.refresh_token })
    setUser(data?.user || null)
    setStatus('authenticated')
    // The login payload's `user` object is a lightweight summary. Load the
    // full profile right after so the UI has every field (and so consent /
    // onboarding gates are detected immediately).
    await loadProfile().catch(() => {})
    return data?.user || null
  }, [loadProfile])

  // Google / Facebook / Apple — provider is 'google' | 'facebook' | 'apple',
  // token is the provider's own credential (Google ID token, Facebook access
  // token, or Apple identity token). Returns the same {user, tokens} shape
  // as email/password login (see Holora/views.py's auth_payload()) — new
  // accounts are created server-side on first social login, so this doubles
  // as "continue with Google/Facebook" for both sign-up and sign-in.
  const socialLogin = useCallback(async (provider, token) => {
    const { data } = await api.post(ENDPOINTS.socialLogin, { provider, token }, { auth: false })
    setTokens({ access: data?.tokens?.access_token, refresh: data?.tokens?.refresh_token })
    setUser(data?.user || null)
    setStatus('authenticated')
    await loadProfile().catch(() => {})
    return data?.user || null
  }, [loadProfile])

  const logout = useCallback(async () => {
    const refresh = getRefreshToken()
    try {
      if (refresh) await api.post(ENDPOINTS.logout, { refresh_token: refresh })
    } catch {
      // Best-effort — always clear local state even if the network call fails.
    }
    clearTokens()
    setUser(null)
    setAccountGate(null)
    setStatus('unauthenticated')
  }, [])

  const acceptConsent = useCallback(async () => {
    await api.post(ENDPOINTS.userConsent, { terms_accepted: true, privacy_accepted: true })
    await loadProfile()
  }, [loadProfile])

  // ---- Username selection (mandatory before onboarding can complete) ----
  const checkUsernameAvailability = useCallback(async (username) => {
    const { data } = await api.get(`${ENDPOINTS.usernameAvailability}?username=${encodeURIComponent(username)}`)
    return data // { available, reason, code }
  }, [])

  const setUsername = useCallback(async (username) => {
    const { data } = await api.post(ENDPOINTS.usernameSet, { username })
    setUser((u) => (u ? { ...u, username: data?.username, username_is_placeholder: false } : u))
    return data
  }, [])

  // ---- Onboarding (step sequence is client-driven — the backend just
  // stores whatever `data` object is sent for a given step number and syncs
  // the fields it recognizes onto the User/FitnessProfile/NutritionProfile
  // models once complete-onboarding is called). We collect everything in
  // one consolidated step (1) rather than a multi-screen wizard, since the
  // backend never enforces step count or order. ----
  const startOnboarding = useCallback(async () => {
    const { data } = await api.post(ENDPOINTS.onboardingStart, {})
    return data
  }, [])

  const saveOnboardingStep = useCallback(async (step, data) => {
    const { data: result } = await api.post(ENDPOINTS.onboardingSaveStep, { step, data })
    return result
  }, [])

  const completeOnboarding = useCallback(async () => {
    const { data } = await api.post(ENDPOINTS.onboardingComplete, {})
    await loadProfile()
    return data
  }, [loadProfile])

  const updateProfile = useCallback(async (fields) => {
    const isFormData = typeof FormData !== 'undefined' && fields instanceof FormData
    const { data } = await api.put(ENDPOINTS.profile, fields, isFormData ? {} : undefined)
    setUser(data)
    return data
  }, [])

  // Submitting a trainer application does not require an account, but if the
  // visitor is already logged in we send the token so the backend links the
  // application to their user record (see trainer/views.py).
  const submitTrainerApplication = useCallback(async (formData) => {
    const { data } = await api.post(ENDPOINTS.trainerApplication, formData, { auth: Boolean(getAccessToken()) })
    return data
  }, [])

  // Submitting a community event requires being logged in (POST is
  // IsAuthenticated-only on the backend — see events/views.py). Returns
  // { id, ref_id, status, message } straight from the API, not the
  // {success,message,data} envelope, since this endpoint doesn't use it.
  const submitEvent = useCallback(async (payload) => {
    const { data } = await api.post(ENDPOINTS.eventSubmit, payload)
    return data
  }, [])

  const value = useMemo(
    () => ({
      user,
      status,
      accountGate,
      isAuthenticated: status === 'authenticated',
      register,
      verifyOtp,
      resendOtp,
      login,
      socialLogin,
      logout,
      acceptConsent,
      loadProfile,
      updateProfile,
      submitTrainerApplication,
      checkUsernameAvailability,
      setUsername,
      startOnboarding,
      saveOnboardingStep,
      completeOnboarding,
      submitEvent,
    }),
    [
      user,
      status,
      accountGate,
      register,
      verifyOtp,
      resendOtp,
      login,
      socialLogin,
      logout,
      acceptConsent,
      loadProfile,
      updateProfile,
      submitTrainerApplication,
      checkUsernameAvailability,
      setUsername,
      startOnboarding,
      saveOnboardingStep,
      completeOnboarding,
      submitEvent,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider')
  return ctx
}
