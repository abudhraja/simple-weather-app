import { useState, useEffect } from 'react'
import type { GeoResult } from '../types'

interface GeocodeState {
  result: GeoResult | null
  loading: boolean
  error: string | null
}

export function useGeocode(query: string): GeocodeState {
  const [state, setState] = useState<GeocodeState>({ result: null, loading: false, error: null })

  useEffect(() => {
    if (!query.trim()) return

    const controller = new AbortController()
    setState({ result: null, loading: true, error: null })

    const url = new URL('https://nominatim.openstreetmap.org/search')
    url.searchParams.set('q', query.trim())
    url.searchParams.set('countrycodes', 'us')
    url.searchParams.set('format', 'json')
    url.searchParams.set('limit', '1')
    url.searchParams.set('addressdetails', '1')

    fetch(url.toString(), {
      signal: controller.signal,
      headers: { 'User-Agent': 'SimpleWeatherApp/1.0' },
    })
      .then(res => {
        if (!res.ok) throw new Error('Geocoding request failed')
        return res.json() as Promise<GeoResult[]>
      })
      .then(data => {
        if (!Array.isArray(data) || data.length === 0) {
          setState({ result: null, loading: false, error: 'Location not found. Try a city name or ZIP code.' })
        } else {
          setState({ result: data[0], loading: false, error: null })
        }
      })
      .catch(err => {
        if ((err as Error).name === 'AbortError') return
        setState({ result: null, loading: false, error: 'Could not look up location. Please try again.' })
      })

    return () => controller.abort()
  }, [query])

  return state
}
