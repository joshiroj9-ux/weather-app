# Skyline Weather

A responsive, client-side multi-page weather app built with React, React Router and Vite.

## Features
- **Routing:** `/` (dashboard), `/about`, `/contact` via React Router, with a shared `<Navbar>` using `NavLink` (no full-page reloads).
- **Live weather:** fetches the default city on mount (`useEffect`) and re-fetches whenever the controlled `<select>` changes. Shows temperature, humidity, conditions (plus wind).
- **Persistent settings:** temperature unit (°C/°F) **and** theme (light/dark) are saved to `localStorage` through a reusable `useLocalStorage` hook.
- **Accessible contact form:** Name, Email and Message (`<textarea>`) each have an explicitly paired `<label htmlFor>`.

## API choice: Open-Meteo
[Open-Meteo](https://open-meteo.com/) was chosen because it is a real weather REST API that is free for non-commercial use, supports browser (CORS) requests, and **requires no API key**. That means there are **no environment variables to configure**, and nothing secret can leak from a client-only app.

Endpoint used: `GET https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day`

Temperatures are always requested in Celsius and converted to Fahrenheit in the browser, so switching units is instant and makes no extra request.

## Setup
Requires Node.js 18+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the production build locally
```

> When deploying the build, configure your host to serve `index.html` for unknown paths (SPA fallback) so refreshing `/about` or `/contact` works.

## Project structure
```
src/
├── main.jsx               # entry: BrowserRouter + App
├── App.jsx                # routes, persisted preferences, theme attribute
├── components/            # Navbar, CitySelect, Toggle, WeatherCard
├── pages/                 # Home, About, Contact
├── hooks/
│   ├── useLocalStorage.js # state <-> localStorage sync
│   └── useWeather.js      # fetch lifecycle (loading/error/data)
├── services/weatherApi.js # REST call + weather-code mapping
├── data/cities.js         # city list with coordinates
└── styles.css
```

## Avoiding infinite render loops
- `useWeather` depends on the primitive `city.id`, not on an object recreated each render.
- Each fetch is cancelled with `AbortController` on cleanup, so fast city switching can't show stale results.
- `useLocalStorage` reads storage lazily once and its write effect depends only on `[key, value]`.
- The initial `useEffect` fetch and the select-triggered fetch are the same effect, so there is only one data path.

## Adding cities
Add an entry (`id`, `name`, `country`, `latitude`, `longitude`) to `src/data/cities.js`.
