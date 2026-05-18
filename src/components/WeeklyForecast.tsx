import {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail, type LucideIcon
} from 'lucide-react'
import { getWeatherInfo } from '../constants/weatherCodes'
import { formatTemp, type TempUnit } from '../utils/formatWeather'
import type { WeatherData, Day } from '../types'

const iconMap: Record<string, LucideIcon> = {
  Sun, Cloud, CloudSun, CloudFog, CloudDrizzle, CloudRain,
  CloudSnow, CloudLightning, CloudHail,
}

function shortDayName(dateString: string): string {
  const [y, m, d] = dateString.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { weekday: 'short' })
}

interface Props {
  daily: WeatherData['daily']
  activeDay: Day
  onDayClick: (day: Day) => void
  unit: TempUnit
  isDark: boolean
}

export default function WeeklyForecast({ daily, activeDay, onDayClick, unit, isDark }: Props) {
  const days = daily.time.slice(0, 7)

  const heading = isDark ? 'text-white/70' : 'text-slate-500'
  const activeRow = isDark ? 'bg-white/25 border-white/35 shadow-md' : 'bg-white/65 border-white/75 shadow-sm'
  const inactiveRow = isDark ? 'bg-white/10 border-white/15' : 'bg-white/40 border-white/50'
  const hoverRow = isDark ? 'hover:bg-white/20' : 'hover:bg-white/55'
  const dayLabel = isDark ? 'text-white' : 'text-slate-800'
  const iconC = isDark ? 'text-white/80' : 'text-slate-500'
  const lowC = isDark ? 'text-white/45' : 'text-slate-400'
  const highC = isDark ? 'text-white' : 'text-slate-800'
  const precipC = isDark ? 'text-blue-200/70' : 'text-blue-600/70'
  const barBg = isDark ? 'bg-white/15' : 'bg-black/8'

  return (
    <div className="w-full">
      <h3 className={`text-xs font-semibold uppercase tracking-wider mb-3 px-1 ${heading}`}>7-Day Forecast</h3>
      <div className="flex flex-col gap-1.5">
        {days.map((date, i) => {
          const info = getWeatherInfo(daily.weather_code[i])
          const Icon = iconMap[info.iconName] ?? Cloud
          const isToday = i === 0
          const isTomorrow = i === 1
          const isActive = (isToday && activeDay === 'today') || (isTomorrow && activeDay === 'tomorrow')
          const isClickable = isToday || isTomorrow
          const precip = daily.precipitation_probability_max[i]

          return (
            <div
              key={date}
              onClick={isClickable ? () => onDayClick(isToday ? 'today' : 'tomorrow') : undefined}
              className={`flex items-center gap-3 backdrop-blur-md border rounded-2xl px-4 py-3 transition-all ${
                isActive ? activeRow : inactiveRow
              } ${isClickable ? `cursor-pointer ${hoverRow}` : ''}`}
            >
              <span className={`text-sm font-medium w-[82px] shrink-0 ${dayLabel}`}>
                {isToday ? 'Today' : isTomorrow ? 'Tomorrow' : shortDayName(date)}
              </span>

              <Icon size={17} className={`shrink-0 ${iconC}`} strokeWidth={1.5} />

              <div className="flex-1 mx-1">
                <div className={`h-1 rounded-full overflow-hidden ${barBg}`}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${precip}%`,
                      background: precip > 60
                        ? 'rgba(96,165,250,0.8)'
                        : precip > 30
                          ? 'rgba(147,197,253,0.6)'
                          : 'rgba(186,230,253,0.4)',
                    }}
                  />
                </div>
                {precip > 10 && (
                  <span className={`text-[10px] leading-tight mt-0.5 block ${precipC}`}>{precip}% rain</span>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className={`text-sm tabular-nums w-7 text-right ${lowC}`}>
                  {formatTemp(daily.temperature_2m_min[i], unit)}
                </span>
                <span className="text-white/20 text-xs">·</span>
                <span className={`text-sm font-semibold tabular-nums w-7 text-right ${highC}`}>
                  {formatTemp(daily.temperature_2m_max[i], unit)}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
