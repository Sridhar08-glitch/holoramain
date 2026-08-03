// Thin fetch wrapper around the Holora Performance Django backend.
//
// Base URL is configurable via VITE_API_URL (see .env.example) so this same
// build can point at a local Django dev server, a staging tunnel, or
// production without code changes. Defaults to Django's default local
// runserver address.
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '')

const ACCESS_TOKEN_KEY = 'holora_access_token'
const REFRESH_TOKEN_KEY = 'holora_refresh_token'

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem(ACCESS_TOKEN_KEY, access)
  if (refresh) localStorage.setItem(REFRESH_TOKEN_KEY, refresh)
}

export function clearTokens() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

// The backend wraps almost every response as { success, message, data }, but
// a couple of middleware-level errors (rate limiting) use { error }, and
// validation failures put DRF's field-error dict straight into `data`. This
// error carries everything a form can need: a human message, the raw field
// error dict (when present) for inline field errors, the HTTP status, and
// any extra payload (e.g. `requires_consent`, `code`, `retry_after`).
export class ApiError extends Error {
  constructor({ message, status, fieldErrors, data }) {
    super(message || 'Something went wrong. Please try again.')
    this.name = 'ApiError'
    this.status = status
    this.fieldErrors = fieldErrors || null
    this.data = data
  }
}

function isPlainFieldErrorDict(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false
  return Object.values(data).some((v) => Array.isArray(v) || typeof v === 'string')
}

/**
 * @param {string} path - e.g. '/HoloraPerformance/auth/login/'
 * @param {object} options
 * @param {'GET'|'POST'|'PUT'|'PATCH'|'DELETE'} [options.method]
 * @param {object|FormData} [options.body]
 * @param {boolean} [options.auth] - attach Authorization header (default true)
 */
export async function apiRequest(path, { method = 'GET', body, auth = true } = {}) {
  const url = `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData
  const headers = {}
  if (!isFormData && body !== undefined) headers['Content-Type'] = 'application/json'
  if (auth) {
    const token = getAccessToken()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let response
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body === undefined ? undefined : isFormData ? body : JSON.stringify(body),
    })
  } catch (networkError) {
    throw new ApiError({
      message: 'Could not reach the Holora server. Check that the backend is running and reachable.',
      status: 0,
    })
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    // No/invalid JSON body (e.g. 204, or an HTML error page from a proxy).
  }

  if (!response.ok) {
    const data = payload && 'data' in payload ? payload.data : payload
    const message =
      (payload && (payload.message || payload.error)) ||
      (isPlainFieldErrorDict(data) ? 'Please check the highlighted fields.' : null) ||
      `Request failed (${response.status}).`
    throw new ApiError({
      message,
      status: response.status,
      fieldErrors: isPlainFieldErrorDict(data) ? data : null,
      data: payload && 'data' in payload ? payload.data : payload,
    })
  }

  // Success envelope is { success, message, data } — return just the useful
  // parts. Some endpoints (rare) return the payload directly with no
  // envelope; fall back to the raw payload in that case.
  if (payload && typeof payload === 'object' && 'data' in payload) {
    return { data: payload.data, message: payload.message }
  }
  return { data: payload, message: null }
}

export const api = {
  get: (path, opts) => apiRequest(path, { ...opts, method: 'GET' }),
  post: (path, body, opts) => apiRequest(path, { ...opts, method: 'POST', body }),
  put: (path, body, opts) => apiRequest(path, { ...opts, method: 'PUT', body }),
  patch: (path, body, opts) => apiRequest(path, { ...opts, method: 'PATCH', body }),
  del: (path, opts) => apiRequest(path, { ...opts, method: 'DELETE' }),
}

export { API_BASE_URL }
