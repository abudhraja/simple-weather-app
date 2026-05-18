import { type ReactNode } from 'react'
import { Droplets, Wind, CloudRain, Sunrise, Sunset, Thermometer, Sun } from 'lucide-react'
import { formatSunTime, formatTemp, type TempUnit } from '../utils/formatWeather'

interface Props {
  feelsLike: number | null
  humidity: number | null
  windSpeed: number
  precipChance: number
  uvIndex: number | null
  sunrise: string
  sunset: string
  actualTemp?: number
  unit: TempUnit
  isDark: boolean
}

function uvColor(uv: number, isDark: boolean): string {
  if (isDark) {
    if (uv <= 2) return 'text-green-300'
    if (uv <= 5) return 'text-yellow-300'
    if (uv <= 7) return 'text-orange-300'
    if (uv <= 10) return 'text-red-300'
    return 'text-purple-300'
  } else {
    if (uv <= 2) return 'text-green-700'
    if (uv <= 5) return 'text-yellow-700'
    if (uv <= 7) return 'text-orange-600'
    if (uv <= 10) return 'text-red-600'
    return 'text-purple-700'
  }
}

function uvLabel(uv: number): string {
  if (uv <= 2) return 'Low'
  if (uv <= 5) return 'Moderate'
  if (uv <= 7) return 'High'
  if (uv <= 10) return 'Very High'
  return 'Extreme'
}

interface TileProps {
  icon: ReactNode
  value: string
  label: string
  sub?: string
  valueClass?: string
  isDark: boolean
}

function Tile({ icon, value, label, sub, valueClass, isDark }: TileProps) {
  const tile = isDark ? 'bg-white/15 border-white/20' : 'bg-white/50 border-white/55'
  const iconC = isDark ? 'text-white/65' : 'text-slate-500'
  const textC = valueClass ?? (isDark ? 'text-white' : 'text-slate-800')
  const subC = isDark ? 'text-white/45' : 'text-slate-400'
  const labelC = isDark ? 'text-white/55' : 'text-slate-500'

  return (
    <div className={`backdrop-blur-md border rounded-2xl p-4 flex flex-col items-center gap-1 min-w-0 ${tile}`}>
      <div className={iconC}>{icon}</div>
      <span className={`text-lg font-semibold ${textC}`}>{value}</span>
      {sub && <span className={`text-[11px] leading-none ${subC}`}>{sub}</span>}
      <span className={`text-xs ${labelC}`}>{label}</span>
    </div>
  )
}

export default function WeatherDetails({
  feelsLike, humidity, windSpeed, precipChance, uvIndex, sunrise, sunset, actualTemp, unit, isDark
}: Props) {
  const toDisplay = (f: number) => Math.round(unit === 'C' ? (f - 32) * 5 / 9 : f)
  const feelsLikeDiff = feelsLike !== null && actualTemp !== undefined
    ? toDisplay(feelsLike) - toDisplay(actualTemp)
    : null
  const diffLabel = feelsLikeDiff !== null && feelsLikeDiff !== 0
    ? `${feelsLikeDiff > 0 ? '+' : ''}${feelsLikeDiff}° from actual`
    : undefined

  const tileProps = isDark
    ? 'bg-white/15 border-white/20'
    : 'bg-white/50 border-white/55'
  const sunLabelC = isDark ? 'text-white/55' : 'text-slate-500'
  const sunTimeC = isDark ? 'text-white' : 'text-slate-800'
  const sunIconC = isDark ? 'text-white/65' : 'text-slate-500'

  return (
    <div className="grid grid-cols-3 gap-2.5 w-full">
      <Tile
        icon={<Thermometer size={19} />}
        value={feelsLike !== null ? formatTemp(feelsLike, unit) : '--'}
        label="Feels Like"
        sub={diffLabel}
        isDark={isDark}
      />
      <Tile
        icon={<Droplets size={19} />}
        value={humidity !== null ? `${humidity}%` : '--'}
        label="Humidity"
        isDark={isDark}
      />
      <Tile
        icon={<Wind size={19} />}
        value={`${Math.round(windSpeed)}`}
        label="Wind mph"
        isDark={isDark}
      />
      <Tile
        icon={<CloudRain size={19} />}
        value={`${precipChance}%`}
        label="Rain Chance"
        isDark={isDark}
      />
      <Tile
        icon={<Sun size={19} />}
        value={uvIndex !== null ? `${Math.round(uvIndex)}` : '--'}
        label={uvIndex !== null ? uvLabel(uvIndex) : 'UV Index'}
        valueClass={uvIndex !== null ? uvColor(uvIndex, isDark) : undefined}
        isDark={isDark}
      />
      <div className={`backdrop-blur-md border rounded-2xl p-4 flex flex-col items-center gap-1 ${tileProps}`}>
        <div className={`flex gap-2 ${sunIconC}`}>
          <Sunrise size={17} />
          <Sunset size={17} />
        </div>
        <span className={`text-sm font-semibold leading-tight ${sunTimeC}`}>{formatSunTime(sunrise)}</span>
        <span className={`text-sm font-semibold leading-tight ${sunTimeC}`}>{formatSunTime(sunset)}</span>
        <span className={`text-xs ${sunLabelC}`}>Sun</span>
      </div>
    </div>
  )
}
