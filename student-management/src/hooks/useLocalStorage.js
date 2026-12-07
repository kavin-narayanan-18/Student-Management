import { useEffect, useState } from 'react';

/**
 * useState that is mirrored to localStorage.
 * `initialValue` is used only when nothing valid is stored yet.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore corrupted storage and fall back to initial value
    }
    return initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage may be full or unavailable; fail silently
    }
  }, [key, value]);

  return [value, setValue];
}
