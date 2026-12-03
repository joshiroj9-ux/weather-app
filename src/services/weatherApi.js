// Open-Meteo: free, CORS-enabled, no API key required.
const BASE_URL = "https://api.open-meteo.com/v1/forecast";

// WMO weather interpretation codes -> human-readable label
const WMO = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Rime fog",
  51: "Light drizzle", 53: "Drizzle", 55: "Heavy drizzle",
  56: "Freezing drizzle", 57: "Heavy freezing drizzle",
  61: "Light rain", 63: "Rain", 65: "Heavy rain",
  66: "Freezing rain", 67: "Heavy freezing rain",
  71: "Light snow", 73: "Snow", 75: "Heavy snow", 77: "Snow grains",
  80: "Light showers", 81: "Showers", 82: "Violent showers",
  85: "Snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with hail", 99: "Severe thunderstorm with hail",
};

export const describeWeather = (code) => WMO[code] ?? "Unknown conditions";

/** Always requests Celsius; unit conversion happens client-side so toggling never refetches. */
export async function fetchCurrentWeather({ latitude, longitude }, signal) {
  const params = new URLSearchParams({
    latitude,
    longitude,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day",
    timezone: "auto",
  });
  const res = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Weather service returned ${res.status}`);
  const { current } = await res.json();
  return {
    tempC: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    windKmh: current.wind_speed_10m,
    isDay: current.is_day === 1,
    conditions: describeWeather(current.weather_code),
    observedAt: current.time,
  };
}

export const toFahrenheit = (c) => (c * 9) / 5 + 32;
