import { useMemo } from 'react'

type WeatherType = 'sunny' | 'partly-cloudy' | 'cloudy' | 'fog' | 'drizzle' | 'rain' | 'snow' | 'thunder'

function getWeatherType(code: number): WeatherType {
  if (code === 0 || code === 1) return 'sunny'
  if (code === 2) return 'partly-cloudy'
  if (code === 3) return 'cloudy'
  if (code === 45 || code === 48) return 'fog'
  if (code >= 51 && code <= 57) return 'drizzle'
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'rain'
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow'
  if (code >= 95) return 'thunder'
  return 'cloudy'
}

function RainLayer({ count }: { count: number }) {
  const drops = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: ((i * 7.3 + Math.sin(i * 1.7) * 20 + 50) % 100 + 100) % 100,
      delay: (i * 0.09) % 2.8,
      duration: 0.52 + (i % 7) * 0.07,
      opacity: 0.22 + (i % 5) * 0.08,
      width: i % 5 === 0 ? 1.5 : 1,
      height: 12 + (i % 5) * 5,
    }))
  , [count])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {drops.map(d => (
        <div
          key={d.id}
          style={{
            position: 'absolute',
            left: `${d.left}%`,
            top: 0,
            width: `${d.width}px`,
            height: `${d.height}px`,
            background: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.72))',
            borderRadius: '1px',
            animation: `weather-rain ${d.duration}s linear ${d.delay}s infinite`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}

function SnowLayer() {
  const flakes = useMemo(() =>
    Array.from({ length: 32 }, (_, i) => ({
      id: i,
      left: ((i * 3.7 + Math.sin(i * 2.1) * 14 + 40) % 100 + 100) % 100,
      delay: (i * 0.2) % 5,
      fallDuration: 3.5 + (i % 7) * 0.6,
      swayDuration: 2.8 + (i % 5) * 0.7,
      swayDelay: (i * 0.35) % 2.5,
      size: 3 + (i % 4),
      opacity: 0.45 + (i % 4) * 0.12,
    }))
  , [])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {flakes.map(f => (
        <div
          key={f.id}
          style={{
            position: 'absolute',
            left: `${f.left}%`,
            top: '-12px',
            width: `${f.size}px`,
            height: `${f.size}px`,
            background: 'rgba(255,255,255,0.88)',
            borderRadius: '50%',
            animation: `weather-snow ${f.fallDuration}s ease-in ${f.delay}s infinite,
                        weather-snow-sway ${f.swayDuration}s ease-in-out ${f.swayDelay}s infinite`,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  )
}

function SunLayer() {
  const shimmers = useMemo(() =>
    Array.from({ length: 9 }, (_, i) => ({
      id: i,
      left: 15 + (i * 9.3) % 70,
      delay: (i * 0.7) % 3.5,
      duration: 2.5 + (i % 4) * 0.8,
      size: 3 + (i % 3) * 2,
    }))
  , [])

  return (
    <>
      {/* Sun orb */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(255,235,120,0.6) 0%, rgba(255,195,60,0.32) 45%, transparent 70%)',
          borderRadius: '50%',
          animation: 'weather-sun-glow 5s ease-in-out infinite',
          willChange: 'transform, opacity',
        }}
      />
      {/* Rotating rays */}
      <div
        style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '380px',
          height: '380px',
          animation: 'weather-sun-rays 70s linear infinite',
        }}
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '220px',
              height: '1px',
              background: `linear-gradient(to right, rgba(255,220,80,${0.12 + (i % 3) * 0.06}), transparent)`,
              transformOrigin: 'left center',
              transform: `rotate(${i * (360 / 14)}deg)`,
            }}
          />
        ))}
      </div>
      {/* Shimmer dots */}
      {shimmers.map(s => (
        <div
          key={s.id}
          style={{
            position: 'absolute',
            left: `${s.left}%`,
            bottom: '25%',
            width: `${s.size}px`,
            height: `${s.size}px`,
            background: 'rgba(255, 242, 160, 0.8)',
            borderRadius: '50%',
            animation: `weather-shimmer ${s.duration}s ease-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </>
  )
}

function CloudLayer({ count, dark }: { count: number; dark?: boolean }) {
  const clouds = useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      top: 4 + (i * 13) % 42,
      width: 180 + (i % 5) * 85,
      height: 70 + (i % 4) * 38,
      duration: 28 + (i % 6) * 14,
      delay: -(i * 8),
      opacity: dark ? 0.07 + (i % 3) * 0.04 : 0.11 + (i % 3) * 0.05,
    }))
  , [count, dark])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {clouds.map(c => (
        <div
          key={c.id}
          style={{
            position: 'absolute',
            top: `${c.top}%`,
            width: `${c.width}px`,
            height: `${c.height}px`,
            background: dark ? 'rgba(40,45,70,0.65)' : 'rgba(255,255,255,0.52)',
            borderRadius: '50%',
            filter: 'blur(22px)',
            animation: `weather-cloud ${c.duration}s linear ${c.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

function FogLayer() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[0, 1, 2, 3, 4].map(i => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: `${12 + i * 16}%`,
            left: '-22%',
            width: '144%',
            height: `${35 + i * 12}px`,
            background: 'rgba(195, 210, 220, 0.22)',
            filter: 'blur(10px)',
            animation: `weather-fog ${7 + i * 2.5}s ease-in-out ${i * 1.4}s infinite alternate`,
          }}
        />
      ))}
    </div>
  )
}

function LightningLayer() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(210, 225, 255, 1)',
        animation: 'weather-lightning 9s ease-in-out 1s infinite',
        pointerEvents: 'none',
      }}
    />
  )
}

interface Props {
  weatherCode: number
}

export default function WeatherBackground({ weatherCode }: Props) {
  const type = getWeatherType(weatherCode)

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {type === 'sunny' && <SunLayer />}
      {type === 'partly-cloudy' && (
        <>
          <SunLayer />
          <CloudLayer count={3} />
        </>
      )}
      {type === 'cloudy' && <CloudLayer count={5} />}
      {type === 'fog' && <FogLayer />}
      {type === 'drizzle' && (
        <>
          <CloudLayer count={3} dark />
          <RainLayer count={28} />
        </>
      )}
      {type === 'rain' && (
        <>
          <CloudLayer count={4} dark />
          <RainLayer count={52} />
        </>
      )}
      {type === 'snow' && (
        <>
          <CloudLayer count={3} />
          <SnowLayer />
        </>
      )}
      {type === 'thunder' && (
        <>
          <CloudLayer count={5} dark />
          <RainLayer count={68} />
          <LightningLayer />
        </>
      )}
    </div>
  )
}
