export function formatHour(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
}

export function formatDayLabel(dateString: string): string {
  // dateString is "YYYY-MM-DD"
  const [year, month, day] = dateString.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

export function formatSunTime(isoString: string): string {
  const date = new Date(isoString)
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

export function formatLocationName(displayName: string): string {
  const parts = displayName.split(',').map(s => s.trim())
  if (parts.length >= 2) return `${parts[0]}, ${parts[1]}`
  return parts[0]
}

export type TempUnit = 'F' | 'C'

export function formatTemp(fahrenheit: number, unit: TempUnit): string {
  if (unit === 'C') return `${Math.round((fahrenheit - 32) * 5 / 9)}°`
  return `${Math.round(fahrenheit)}°`
}

export function getHourlyIndicesForDate(times: string[], date: string): number[] {
  return times.reduce<number[]>((acc, t, i) => {
    if (t.startsWith(date)) acc.push(i)
    return acc
  }, [])
}
