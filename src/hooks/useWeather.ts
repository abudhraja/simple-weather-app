import { useState, useEffect } from 'react'
import type { WeatherData } from '../types'

interface WeatherState {
  data: WeatherData | null
  loading: boolean
  error: string | null
}

export function useWeather(lat: string | null | undefined, lon: string | null | undefined): WeatherState {
  const [state, setState] = useState<WeatherState>({ data: null, loading: false, error: null })

  useEffect(() => {
    if (!lat || !lon) return

    const controller = new AbortController()
    setState({ data: null, loading: true, error: null })

    const url = new URL('https://api.open-meteo.com/v1/forecast')
    url.searchParams.set('latitude', lat)
    url.searchParams.set('longitude', lon)
    url.searchParams.set('current', 'temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation_probability,uv_index')
    url.searchParams.set('hourly', 'temperature_2m,precipitation_probability,weather_code')
    url.searchParams.set('daily', 'weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,precipitation_probability_max,wind_speed_10m_max,sunrise,sunset')
    url.searchParams.set('temperature_unit', 'fahrenheit')
    url.searchParams.set('wind_speed_unit', 'mph')
    url.searchParams.set('precipitation_unit', 'inch')
    url.searchParams.set('timezone', 'auto')
    url.searchParams.set('forecast_days', '7')

    fetch(url.toString(), { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('Weather request failed')
        return res.json() as Promise<WeatherData>
      })
      .then(data => setState({ data, loading: false, error: null }))
      .catch(err => {
        if ((err as Error).name === 'AbortError') return
        setState({ data: null, loading: false, error: 'Weather data unavailable. Please try again.' })
      })

    return () => controller.abort()
  }, [lat, lon])

  return state
}
