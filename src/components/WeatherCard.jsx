import { toFahrenheit } from "../services/weatherApi.js";

export default function WeatherCard({ city, weather, unit }) {
  const temp = unit === "F" ? toFahrenheit(weather.tempC) : weather.tempC;
  return (
    <section className="weather" aria-live="polite" aria-label={`Current weather in ${city.name}`}>
      <p className="weather__place">{city.name}, {city.country}</p>
      <p className="weather__temp">{Math.round(temp)}°<span>{unit}</span></p>
      <p className="weather__cond">{weather.conditions}</p>
      <dl className="weather__stats">
        <div><dt>Humidity</dt><dd>{weather.humidity}%</dd></div>
        <div><dt>Wind</dt><dd>{Math.round(weather.windKmh)} km/h</dd></div>
        <div><dt>Time of day</dt><dd>{weather.isDay ? "Daytime" : "Night"}</dd></div>
      </dl>
    </section>
  );
}
