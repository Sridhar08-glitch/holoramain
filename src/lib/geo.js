import { useEffect, useState } from 'react'
import { api } from './apiClient.js'

// ISO country code -> friendly display name, used anywhere we tell the
// visitor "this content is shown for your region". Not exhaustive — falls
// back to the raw code for countries not listed here, which is still a
// correct (if less pretty) label.
export const COUNTRY_NAMES = {
  US: 'the United States', GB: 'the United Kingdom', DE: 'Germany', FR: 'France',
  IN: 'India', AE: 'the UAE', QA: 'Qatar', SA: 'Saudi Arabia', CA: 'Canada',
  AU: 'Australia', BR: 'Brazil', ES: 'Spain', IT: 'Italy', NL: 'the Netherlands',
  SG: 'Singapore', JP: 'Japan', ZA: 'South Africa', MX: 'Mexico', PK: 'Pakistan',
  EG: 'Egypt', TR: 'Turkey', KE: 'Kenya', NG: 'Nigeria',
}

export function regionLabel(countryCode) {
  if (!countryCode) return null
  return COUNTRY_NAMES[countryCode] || countryCode
}

// Real backend integration — see Holora/views.py's DetectRegionView
// (GeoIP2 lookup via Holora.utils.get_user_region) and
// subscriptions/views.py's public_pricing_quote (GlobalPricingService,
// no-auth pricing engine). Both are AllowAny, so this works for anonymous
// visitors before they register/log in.
const REGION_ENDPOINT = '/HoloraPerformance/auth/detect-region/'
const PUBLIC_PRICING_ENDPOINT = '/HoloraPerformance/subscriptions/public-quote/'

// Cached for the browser tab's session — geolocation by IP doesn't change
// mid-visit, and this avoids re-hitting GeoIP2 on every page navigation.
const SESSION_KEY = 'holora_region_cache'

function readCachedRegion() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeCachedRegion(region) {
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(region))
  } catch {
    // sessionStorage unavailable — just skip caching, every call re-fetches.
  }
}

export async function detectRegion() {
  const cached = readCachedRegion()
  if (cached) return cached
  const { data } = await api.get(REGION_ENDPOINT, { auth: false })
  const region = { countryCode: data?.country_code || 'US', currencyCode: data?.currency_code || 'USD' }
  writeCachedRegion(region)
  return region
}

export async function getPublicPricing(countryCode, billingCycle = 'monthly') {
  const params = new URLSearchParams({ billing_cycle: billingCycle })
  if (countryCode) params.set('country', countryCode)
  const { data } = await api.get(`${PUBLIC_PRICING_ENDPOINT}?${params.toString()}`, { auth: false })
  return data // { country, billing_cycle, plans: { elite: {...}|null, ultra: {...}|null } }
}

// Combined hook for the pricing cards: detects the visitor's region, then
// fetches localized Elite/Ultra pricing for it. Always resolves to a safe
// "no personalization" state on any failure (no GeoIP configured, network
// error, etc.) so callers can fall back to their static USD copy — this
// never blocks or blanks the pricing section.
export function useRegionPricing() {
  const [state, setState] = useState({ loading: true, country: null, plans: null, error: null })

  useEffect(() => {
    let cancelled = false
    async function run() {
      try {
        const region = await detectRegion()
        const pricing = await getPublicPricing(region.countryCode)
        if (!cancelled) {
          setState({ loading: false, country: pricing.country || region.countryCode, plans: pricing.plans, error: null })
        }
      } catch (err) {
        if (!cancelled) {
          setState({ loading: false, country: null, plans: null, error: err })
        }
      }
    }
    run()
    return () => {
      cancelled = true
    }
  }, [])

  return state
}
