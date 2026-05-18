export interface WeatherCodeEntry {
  label: string
  iconName: string
  bgGradient: string
  textClass: string
  isDark: boolean  // false = light background, use dark text
}

const codes: Record<number, WeatherCodeEntry> = {
  // ── Clear / partly cloudy – light backgrounds ──
  0:  { label: 'Clear Sky',      iconName: 'Sun',          bgGradient: 'from-sky-400 to-blue-500',    textClass: 'text-slate-800', isDark: false },
  1:  { label: 'Mostly Clear',   iconName: 'Sun',          bgGradient: 'from-sky-300 to-blue-400',    textClass: 'text-slate-800', isDark: false },
  2:  { label: 'Partly Cloudy',  iconName: 'CloudSun',     bgGradient: 'from-slate-300 to-sky-400',   textClass: 'text-slate-800', isDark: false },
  3:  { label: 'Overcast',       iconName: 'Cloud',        bgGradient: 'from-slate-400 to-slate-500', textClass: 'text-slate-800', isDark: false },

  // ── Fog – light backgrounds ──
  45: { label: 'Foggy',          iconName: 'CloudFog',     bgGradient: 'from-slate-300 to-gray-400',  textClass: 'text-slate-800', isDark: false },
  48: { label: 'Icy Fog',        iconName: 'CloudFog',     bgGradient: 'from-slate-300 to-gray-400',  textClass: 'text-slate-800', isDark: false },

  // ── Drizzle – light/medium backgrounds ──
  51: { label: 'Light Drizzle',         iconName: 'CloudDrizzle', bgGradient: 'from-blue-300 to-slate-400',  textClass: 'text-slate-800', isDark: false },
  53: { label: 'Drizzle',               iconName: 'CloudDrizzle', bgGradient: 'from-blue-300 to-slate-400',  textClass: 'text-slate-800', isDark: false },
  55: { label: 'Heavy Drizzle',         iconName: 'CloudDrizzle', bgGradient: 'from-blue-400 to-slate-500',  textClass: 'text-slate-800', isDark: false },
  56: { label: 'Freezing Drizzle',      iconName: 'CloudDrizzle', bgGradient: 'from-blue-200 to-slate-400',  textClass: 'text-slate-800', isDark: false },
  57: { label: 'Heavy Freezing Drizzle',iconName: 'CloudDrizzle', bgGradient: 'from-blue-200 to-slate-500',  textClass: 'text-slate-800', isDark: false },

  // ── Rain – medium to dark backgrounds ──
  61: { label: 'Light Rain',         iconName: 'CloudRain', bgGradient: 'from-blue-500 to-indigo-600', textClass: 'text-white', isDark: true },
  63: { label: 'Rain',               iconName: 'CloudRain', bgGradient: 'from-blue-600 to-indigo-700', textClass: 'text-white', isDark: true },
  65: { label: 'Heavy Rain',         iconName: 'CloudRain', bgGradient: 'from-blue-700 to-indigo-800', textClass: 'text-white', isDark: true },
  66: { label: 'Freezing Rain',      iconName: 'CloudRain', bgGradient: 'from-blue-400 to-indigo-500', textClass: 'text-slate-800', isDark: false },
  67: { label: 'Heavy Freezing Rain',iconName: 'CloudRain', bgGradient: 'from-blue-500 to-indigo-600', textClass: 'text-white', isDark: true },

  // ── Snow – very light backgrounds ──
  71: { label: 'Light Snow',        iconName: 'CloudSnow', bgGradient: 'from-slate-100 to-blue-200', textClass: 'text-slate-800', isDark: false },
  73: { label: 'Snow',              iconName: 'CloudSnow', bgGradient: 'from-slate-200 to-blue-200', textClass: 'text-slate-800', isDark: false },
  75: { label: 'Heavy Snow',        iconName: 'CloudSnow', bgGradient: 'from-slate-300 to-blue-300', textClass: 'text-slate-800', isDark: false },
  77: { label: 'Snow Grains',       iconName: 'CloudSnow', bgGradient: 'from-slate-200 to-blue-200', textClass: 'text-slate-800', isDark: false },

  // ── Showers – dark backgrounds ──
  80: { label: 'Light Showers', iconName: 'CloudRain', bgGradient: 'from-blue-500 to-indigo-600', textClass: 'text-white', isDark: true },
  81: { label: 'Showers',       iconName: 'CloudRain', bgGradient: 'from-blue-600 to-indigo-700', textClass: 'text-white', isDark: true },
  82: { label: 'Heavy Showers', iconName: 'CloudRain', bgGradient: 'from-blue-700 to-indigo-800', textClass: 'text-white', isDark: true },

  // ── Snow showers – light backgrounds ──
  85: { label: 'Snow Showers',       iconName: 'CloudSnow', bgGradient: 'from-slate-200 to-blue-300', textClass: 'text-slate-800', isDark: false },
  86: { label: 'Heavy Snow Showers', iconName: 'CloudSnow', bgGradient: 'from-slate-300 to-blue-400', textClass: 'text-slate-800', isDark: false },

  // ── Thunderstorm – dark backgrounds ──
  95: { label: 'Thunderstorm',            iconName: 'CloudLightning', bgGradient: 'from-gray-600 to-slate-700', textClass: 'text-white', isDark: true },
  96: { label: 'Thunderstorm w/ Hail',    iconName: 'CloudHail',      bgGradient: 'from-gray-500 to-slate-600', textClass: 'text-white', isDark: true },
  99: { label: 'Heavy Thunderstorm',      iconName: 'CloudHail',      bgGradient: 'from-gray-600 to-slate-700', textClass: 'text-white', isDark: true },
}

const fallback: WeatherCodeEntry = {
  label: 'Cloudy', iconName: 'Cloud', bgGradient: 'from-slate-400 to-slate-500',
  textClass: 'text-slate-800', isDark: false,
}

export function getWeatherInfo(code: number): WeatherCodeEntry {
  return codes[code] ?? fallback
}
