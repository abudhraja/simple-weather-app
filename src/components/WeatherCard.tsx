import {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail, type LucideIcon
} from 'lucide-react'
import { getWeatherInfo } from '../constants/weatherCodes'
import { formatTemp, type TempUnit } from '../utils/formatWeather'

const iconMap: Record<string, LucideIcon> = {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail,
}

interface Props {
  weatherCode: number
  tempMax: number
  tempMin: number
  currentTemp?: number
  locationName: string
  dateLabel: string
  unit: TempUnit
}

export default function WeatherCard({ weatherCode, tempMax, tempMin, currentTemp, locationName, dateLabel, unit }: Props) {
  const info = getWeatherInfo(weatherCode)
  const Icon = iconMap[info.iconName] ?? Cloud
  const displayF = currentTemp !== undefined ? currentTemp : tempMax

  return (
    <div className={`w-full bg-gradient-to-br ${info.bgGradient} rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden relative`}>
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none rounded-3xl" />

      <div className={`relative flex items-start justify-between ${info.textClass}`}>
        <div>
          <p className="text-sm font-medium opacity-70 tracking-wide">{dateLabel}</p>
          <p className="text-xl font-semibold mt-0.5 truncate max-w-[200px] sm:max-w-xs">{locationName}</p>
        </div>
        <Icon size={68} strokeWidth={1.2} className="opacity-85 shrink-0 -mt-1 drop-shadow-lg" />
      </div>

      <div className={`relative mt-5 ${info.textClass}`}>
        <div className="flex items-end gap-1">
          <span className="font-display text-[6.5rem] leading-none">{formatTemp(displayF, unit)}</span>
          <span className="text-3xl font-light mb-4 opacity-65">°{unit}</span>
        </div>
        <p className="text-xl font-medium mt-1 opacity-85 tracking-wide">{info.label}</p>
        <p className="text-sm opacity-55 mt-1.5 font-light">
          H: {formatTemp(tempMax, unit)} &nbsp;·&nbsp; L: {formatTemp(tempMin, unit)}
        </p>
      </div>
    </div>
  )
}
