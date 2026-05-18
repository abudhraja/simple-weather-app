import type { Day } from '../types'

interface Props {
  activeDay: Day
  todayLabel: string
  tomorrowLabel: string
  onChange: (day: Day) => void
  isDark: boolean
}

export default function DayToggle({ activeDay, todayLabel, tomorrowLabel, onChange, isDark }: Props) {
  const wrap = isDark
    ? 'bg-white/15 border-white/20'
    : 'bg-white/45 border-white/55'
  const inactive = isDark
    ? 'text-white/75 hover:text-white hover:bg-white/10'
    : 'text-slate-600 hover:text-slate-900 hover:bg-white/40'

  return (
    <div className={`inline-flex backdrop-blur-md border rounded-full p-1 gap-1 ${wrap}`}>
      {(['today', 'tomorrow'] as Day[]).map(day => (
        <button
          key={day}
          onClick={() => onChange(day)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
            activeDay === day ? 'bg-white text-slate-700 shadow-md' : inactive
          }`}
        >
          {day === 'today' ? todayLabel : tomorrowLabel}
        </button>
      ))}
    </div>
  )
}
