# Simple Weather App

A clean, responsive weather app for the United States built with React and TypeScript. No API keys required.

## Features

- **Search by city or ZIP code** — type any US city name or ZIP and get instant results
- **Use my location** — one-tap geolocation via the browser, no setup needed
- **Current conditions** — temperature, feels like, humidity, wind, rain chance, UV index, sunrise/sunset
- **Hourly forecast** — scrollable 24-hour strip with precipitation bars
- **7-day forecast** — weekly overview with high/low temps and rain probability
- **Today / Tomorrow toggle** — switch between detailed views for both days
- **°F / °C toggle** — convert all temperatures across the entire UI instantly
- **Animated weather backgrounds** — condition-matched animations: rain streaks, snowflakes, sun rays, cloud drift, lightning flashes
- **Dynamic contrast** — text and glass tile colors automatically adapt to light (sunny, cloudy) vs. dark (rain, storm) backgrounds for readability in all conditions
- **Fully responsive** — works on desktop and mobile

## Stack

| | |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Weather data | [Open-Meteo](https://open-meteo.com) — free, no API key |
| Geocoding | [Nominatim / OpenStreetMap](https://nominatim.org) — free, no API key |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Notes

- Location data is US-only (searches are scoped to `countrycodes=us`)
- All weather data is fetched in imperial units (°F, mph) and converted to metric client-side when °C is selected
- The animated background layer is GPU-accelerated via CSS `transform` animations and has no impact on scroll or interaction
