import { useState, useCallback } from 'react'
import type { TempUnit } from './utils/formatWeather'
import { useGeocode } from './hooks/useGeocode'
import { useWeather } from './hooks/useWeather'
import { getWeatherInfo } from './constants/weatherCodes'
import { formatDayLabel, formatLocationName } from './utils/formatWeather'
import type { Day } from './types'
import SearchBar from './components/SearchBar'
import DayToggle from './components/DayToggle'
import WeatherCard from './components/WeatherCard'
import WeatherDetails from './components/WeatherDetails'
import HourlyStrip from './components/HourlyStrip'
import WeeklyForecast from './components/WeeklyForecast'
import WeatherBackground from './components/WeatherBackground'
import ErrorMessage from './components/ErrorMessage'

interface GeoCoords {
  lat: string
  lon: string
  name: string
}

export default function App() {
  const [searchInput, setSearchInput] = useState('')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [activeDay, setActiveDay] = useState<Day>('today')
  const [dismissed, setDismissed] = useState(false)
  const [geoCoords, setGeoCoords] = useState<GeoCoords | null>(null)
  const [geolocating, setGeolocating] = useState(false)
  const [geolocateError, setGeolocateError] = useState<string | null>(null)
  const [unit, setUnit] = useState<TempUnit>('F')

  const { result: geo, loading: geoLoading, error: geoError } = useGeocode(submittedQuery)

  // Use browser geolocation coords if available, otherwise fall back to search
  const activeLat = geoCoords?.lat ?? geo?.lat
  const activeLon = geoCoords?.lon ?? geo?.lon
  const locationName = geoCoords?.name ?? (geo ? formatLocationName(geo.display_name) : '')

  const { data: weather, loading: wxLoading, error: wxError } = useWeather(activeLat, activeLon)

  const loading = geolocating || geoLoading || wxLoading
  const error = geolocateError ?? geoError ?? wxError

  function handleSubmit() {
    if (!searchInput.trim()) return
    setDismissed(false)
    setActiveDay('today')
    setGeoCoords(null)
    setGeolocateError(null)
    setSubmittedQuery(searchInput.trim())
  }

  const handleGeolocate = useCallback(() => {
    if (!navigator.geolocation) {
      setGeolocateError('Geolocation is not supported by your browser.')
      return
    }
    setGeolocating(true)
    setGeolocateError(null)
    setDismissed(false)

    navigator.geolocation.getCurrentPosition(
      async pos => {
        const lat = pos.coords.latitude.toFixed(4)
        const lon = pos.coords.longitude.toFixed(4)
        let name = `${Math.abs(pos.coords.latitude).toFixed(1)}° ${pos.coords.latitude >= 0 ? 'N' : 'S'}`
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`,
            { headers: { 'User-Agent': 'SimpleWeatherApp/1.0' } }
          )
          const data = await res.json() as { display_name: string }
          name = formatLocationName(data.display_name)
        } catch { /* use coordinate fallback */ }

        setGeoCoords({ lat, lon, name })
        setSearchInput(name)
        setSubmittedQuery('')
        setActiveDay('today')
        setGeolocating(false)
      },
      err => {
        setGeolocating(false)
        setGeolocateError(
          err.code === 1
            ? 'Location access denied. Check your browser settings.'
            : 'Could not determine your location. Please try again.'
        )
      },
      { timeout: 10000, enableHighAccuracy: false }
    )
  }, [])

  const dayIndex = activeDay === 'today' ? 0 : 1
  const hasWeather = weather !== null

  const activeWeatherCode = hasWeather ? weather.daily.weather_code[dayIndex] : 0
  const activeInfo = hasWeather ? getWeatherInfo(activeWeatherCode) : null
  const bgGradient = activeInfo?.bgGradient ?? 'from-sky-600 to-indigo-700'
  const isDark = activeInfo?.isDark ?? true

  return (
    <div className="relative min-h-screen">
      {/* Animated background layer */}
      {hasWeather && <WeatherBackground weatherCode={activeWeatherCode} />}

      {/* Gradient color layer */}
      <div className={`fixed inset-0 bg-gradient-to-br ${bgGradient} -z-10 transition-all duration-700`} />

      {/* Content */}
      <div className="relative z-10 max-w-xl mx-auto px-4 py-8 flex flex-col gap-5">
        {/* Header */}
        <div className="relative flex items-center justify-center pt-2">
          <div className="text-center">
            <h1 className={`text-2xl font-semibold tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>Weather</h1>
            <p className={`text-sm mt-0.5 ${isDark ? 'text-white/50' : 'text-slate-500'}`}>United States</p>
          </div>
          <div className={`absolute right-0 flex backdrop-blur-md rounded-full p-0.5 border ${isDark ? 'bg-white/15 border-white/25' : 'bg-white/50 border-white/60'}`}>
            {(['F', 'C'] as TempUnit[]).map(u => (
              <button
                key={u}
                onClick={() => setUnit(u)}
                className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all ${
                  unit === u
                    ? 'bg-white text-slate-700 shadow-sm'
                    : isDark ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                °{u}
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <SearchBar
          value={searchInput}
          onChange={setSearchInput}
          onSubmit={handleSubmit}
          loading={loading}
          onGeolocate={handleGeolocate}
          geolocating={geolocating}
          isDark={isDark}
        />

        {/* Error */}
        {error && !dismissed && (
          <ErrorMessage message={error} onDismiss={() => setDismissed(true)} />
        )}

        {/* Skeleton */}
        {loading && !hasWeather && (
          <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-52 rounded-3xl bg-white/20" />
            <div className="grid grid-cols-3 gap-2.5">
              {[0, 1, 2, 3, 4, 5].map(i => <div key={i} className="h-24 rounded-2xl bg-white/20" />)}
            </div>
            <div className="h-28 rounded-2xl bg-white/20" />
            <div className="h-48 rounded-2xl bg-white/20" />
          </div>
        )}

        {/* Weather content */}
        {hasWeather && !loading && (
          <>
            {/* Day Toggle */}
            <div className="flex justify-center">
              <DayToggle
                activeDay={activeDay}
                todayLabel={`Today · ${formatDayLabel(weather.daily.time[0])}`}
                tomorrowLabel={`Tomorrow · ${formatDayLabel(weather.daily.time[1])}`}
                onChange={setActiveDay}
                isDark={isDark}
              />
            </div>

            {/* Hero Card */}
            <WeatherCard
              weatherCode={weather.daily.weather_code[dayIndex]}
              tempMax={weather.daily.temperature_2m_max[dayIndex]}
              tempMin={weather.daily.temperature_2m_min[dayIndex]}
              currentTemp={activeDay === 'today' ? weather.current.temperature_2m : undefined}
              locationName={locationName}
              dateLabel={formatDayLabel(weather.daily.time[dayIndex])}
              unit={unit}
            />

            {/* Detail Tiles */}
            <WeatherDetails
              feelsLike={
                activeDay === 'today'
                  ? weather.current.apparent_temperature
                  : weather.daily.apparent_temperature_max[1] ?? null
              }
              humidity={activeDay === 'today' ? weather.current.relative_humidity_2m : null}
              windSpeed={weather.daily.wind_speed_10m_max[dayIndex]}
              precipChance={weather.daily.precipitation_probability_max[dayIndex]}
              uvIndex={activeDay === 'today' ? weather.current.uv_index : null}
              sunrise={weather.daily.sunrise[dayIndex]}
              sunset={weather.daily.sunset[dayIndex]}
              actualTemp={activeDay === 'today' ? weather.current.temperature_2m : undefined}
              unit={unit}
              isDark={isDark}
            />

            {/* Hourly Strip */}
            <HourlyStrip
              hourlyData={weather.hourly}
              targetDate={weather.daily.time[dayIndex]}
              unit={unit}
              isDark={isDark}
            />

            {/* Weekly Forecast */}
            <WeeklyForecast
              daily={weather.daily}
              activeDay={activeDay}
              onDayClick={setActiveDay}
              unit={unit}
              isDark={isDark}
            />
          </>
        )}

        {/* Empty state */}
        {!hasWeather && !loading && !error && (
          <div className="text-center pt-12">
            <p className="text-white/45 text-base">Search for a US city or ZIP code<br />to see the weather.</p>
          </div>
        )}
      </div>
    </div>
  )
}
