import { useEffect, useState } from "react";

/**
 * useState that mirrors its value into localStorage.
 * - The initial value is read lazily (once) so there is no extra render.
 * - The write effect depends only on [key, value], so it cannot loop.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue; // private mode / corrupted JSON
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [key, value]);

  return [value, setValue];
}
