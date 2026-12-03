import { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/weatherApi.js";

/**
 * Fetches weather whenever the selected city changes (and once on mount).
 * Dependency is the primitive city.id, and each run is cancelled on cleanup,
 * which prevents both infinite loops and out-of-order responses.
 */
export default function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });

  useEffect(() => {
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    fetchCurrentWeather(city, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city.id]);

  return state;
}
