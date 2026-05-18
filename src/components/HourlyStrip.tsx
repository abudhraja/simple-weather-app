import {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail, type LucideIcon
} from 'lucide-react'
import { getWeatherInfo } from '../constants/weatherCodes'
import { formatHour, formatTemp, getHourlyIndicesForDate, type TempUnit } from '../utils/formatWeather'
import type { WeatherData } from '../types'

const iconMap: Record<string, LucideIcon> = {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail,
}

interface Props {
  hourlyData: WeatherData['hourly']
  targetDate: string
  unit: TempUnit
  isDark: boolean
}

export default function HourlyStrip({ hourlyData, targetDate, unit, isDark }: Props) {
  const indices = getHourlyIndicesForDate(hourlyData.time, targetDate)

  const heading = isDark ? 'text-white/70' : 'text-slate-500'
  const card = isDark ? 'bg-white/15 border-white/20' : 'bg-white/50 border-white/55'
  const timeC = isDark ? 'text-white/65' : 'text-slate-500'
  const iconC = isDark ? 'text-white opacity-90' : 'text-slate-600 opacity-90'
  const tempC = isDark ? 'text-white' : 'text-slate-800'
  const barBg = isDark ? 'bg-white/15' : 'bg-black/8'

  return (
    <div className="w-full">
      <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 px-1 ${heading}`}>Hourly</h3>
      <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {indices.map(i => {
          const info = getWeatherInfo(hourlyData.weather_code[i])
          const Icon = iconMap[info.iconName] ?? Cloud
          const precip = Math.round(hourlyData.precipitation_probability[i])

          return (
            <div
              key={hourlyData.time[i]}
              className={`shrink-0 backdrop-blur-md border rounded-2xl px-3 pt-3 pb-2 flex flex-col items-center gap-1.5 min-w-[66px] ${card}`}
            >
              <span className={`text-xs whitespace-nowrap ${timeC}`}>{formatHour(hourlyData.time[i])}</span>
              <Icon size={19} className={iconC} strokeWidth={1.5} />
              <span className={`text-sm font-semibold ${tempC}`}>{formatTemp(hourlyData.temperature_2m[i], unit)}</span>

              <div className="w-full flex flex-col gap-0.5">
                <div className={`h-1 w-full rounded-full overflow-hidden ${barBg}`}>
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${precip}%`,
                      background: precip > 60
                        ? 'rgba(96,165,250,0.85)'
                        : precip > 25
                          ? 'rgba(147,197,253,0.7)'
                          : 'rgba(186,230,253,0.5)',
                    }}
                  />
                </div>
                <span
                  className="text-center text-[10px] leading-none"
                  style={{ color: precip > 5 ? (isDark ? 'rgba(186,230,253,0.75)' : 'rgba(37,99,235,0.7)') : 'transparent' }}
                >
                  {precip}%
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
