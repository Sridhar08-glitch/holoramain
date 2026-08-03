import { useEffect, useState } from 'react'
import { api } from './apiClient.js'
import { detectRegion } from './geo.js'

// Real backend integration — trainer/views/trainer_user_views.py's
// TrainerListView (AllowAny, public) already supports filtering by
// `country`/`city`. This just calls it with the visitor's detected
// country so the Trainers Hub can surface trainers near them first.
const TRAINERS_ENDPOINT = '/HoloraPerformance/trainer/trainers/'

export async function getTrainersByCountry(countryCode) {
  const params = new URLSearchParams()
  if (countryCode) params.set('country', countryCode)
  const { data } = await api.get(`${TRAINERS_ENDPOINT}?${params.toString()}`, { auth: false })
  // ListAPIView's DRF pagination returns { count, next, previous, results }
  // directly (not the {success,message,data} envelope), so apiClient hands
  // that whole object back as `data`.
  return Array.isArray(data?.results) ? data.results : []
}

// Fetches real trainers near the visitor's detected region. Only returns
// trainers that have an actual profile photo, since the showcase UI is
// image-led (see the earlier ImageReveal fix — a trainer card with no
// image would reproduce that same blank-card problem). If there are no
// real trainers with a photo for that region yet (a very likely case
// before the trainer network has grown), `trainers` comes back empty and
// callers should fall back to the curated static roster rather than show
// nothing.
export function useNearbyTrainers() {
  const [state, setState] = useState({ loading: true, country: null, trainers: [] })

  useEffect(() => {
    let cancelled = false
    async function run() {
      try {
        const region = await detectRegion()
        const results = await getTrainersByCountry(region.countryCode)
        const withPhotos = results
          .filter((t) => t.profile_image)
          .map((t) => ({
            name: t.name,
            specialty: t.specialty || t.category || 'Personal Training',
            image: t.profile_image,
            city: t.city,
            country: t.country,
          }))
        if (!cancelled) {
          setState({ loading: false, country: region.countryCode, trainers: withPhotos })
        }
      } catch {
        if (!cancelled) {
          setState({ loading: false, country: null, trainers: [] })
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
