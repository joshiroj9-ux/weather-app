import { useState } from "react";
import CitySelect from "../components/CitySelect.jsx";
import Toggle from "../components/Toggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";
import useWeather from "../hooks/useWeather.js";
import { CITIES, DEFAULT_CITY_ID } from "../data/cities.js";

const UNIT_OPTIONS = [{ value: "C", label: "°C" }, { value: "F", label: "°F" }];
const THEME_OPTIONS = [{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }];

export default function Home({ unit, setUnit, theme, setTheme }) {
  const [cityId, setCityId] = useState(DEFAULT_CITY_ID);
  const city = CITIES.find((c) => c.id === cityId) ?? CITIES[0];
  const { data, loading, error } = useWeather(city);

  return (
    <main className="page home">
      <h1 className="sr-only">Weather dashboard</h1>
      <div className="controls">
        <CitySelect value={cityId} onChange={setCityId} />
        <Toggle legend="Temperature" name="unit" value={unit} options={UNIT_OPTIONS} onChange={setUnit} />
        <Toggle legend="Theme" name="theme" value={theme} options={THEME_OPTIONS} onChange={setTheme} />
      </div>

      {loading && <p className="status" role="status">Loading weather for {city.name}…</p>}
      {error && (
        <p className="status status--error" role="alert">
          Couldn’t load weather for {city.name}: {error}. Check your connection and pick the city again.
        </p>
      )}
      {data && !loading && <WeatherCard city={city} weather={data} unit={unit} />}
    </main>
  );
}
