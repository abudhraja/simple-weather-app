import { Search, Loader2, Navigation } from 'lucide-react'

interface Props {
  value: string
  onChange: (v: string) => void
  onSubmit: () => void
  loading: boolean
  onGeolocate: () => void
  geolocating: boolean
  isDark: boolean
}

export default function SearchBar({ value, onChange, onSubmit, loading, onGeolocate, geolocating, isDark }: Props) {
  const wrap = isDark
    ? 'bg-white/20 border-white/30 focus-within:ring-white/50'
    : 'bg-white/50 border-white/60 focus-within:ring-black/10'
  const inputText = isDark ? 'text-white placeholder-white/55' : 'text-slate-800 placeholder-slate-400'
  const icon = isDark ? 'text-white/75' : 'text-slate-400'
  const btn = isDark
    ? 'bg-white/25 hover:bg-white/40 text-white'
    : 'bg-white/60 hover:bg-white/80 text-slate-700'
  const geoBtn = isDark
    ? 'bg-white/20 hover:bg-white/35 border-white/25 text-white'
    : 'bg-white/50 hover:bg-white/70 border-white/55 text-slate-600'

  return (
    <div className="w-full max-w-xl mx-auto flex items-center gap-2">
      <button
        onClick={onGeolocate}
        disabled={geolocating || loading}
        title="Use my location"
        className={`shrink-0 backdrop-blur-md border rounded-full p-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${geoBtn}`}
      >
        {geolocating ? <Loader2 size={18} className="animate-spin" /> : <Navigation size={18} />}
      </button>

      <div className={`flex-1 flex items-center gap-2 backdrop-blur-md border rounded-full px-4 py-3 shadow-lg focus-within:ring-2 transition-all ${wrap}`}>
        <Search size={17} className={`shrink-0 ${icon}`} />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onSubmit()}
          placeholder="City name or ZIP code..."
          autoComplete="off"
          className={`flex-1 bg-transparent outline-none text-base ${inputText}`}
        />
        <button
          onClick={onSubmit}
          disabled={loading || geolocating || !value.trim()}
          className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${btn}`}
        >
          {loading ? <Loader2 size={15} className="animate-spin" /> : 'Go'}
        </button>
      </div>
    </div>
  )
}
