import { useState, useEffect, useRef, useCallback } from 'react';

const SETTINGS_KEY = 'piano-parent-settings';

interface ParentSettings {
  sessionLimitMinutes: number; // 0 = no limit
}

function loadSettings(): ParentSettings {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? JSON.parse(data) : { sessionLimitMinutes: 10 };
  } catch {
    return { sessionLimitMinutes: 10 };
  }
}

export function saveSettings(settings: ParentSettings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function useSessionTimer() {
  const settings = loadSettings();
  const limitMs = settings.sessionLimitMinutes * 60 * 1000;
  const [elapsed, setElapsed] = useState(0);
  const [expired, setExpired] = useState(false);
  const startTime = useRef(Date.now());

  useEffect(() => {
    if (limitMs === 0) return; // no limit

    const interval = setInterval(() => {
      const now = Date.now();
      const e = now - startTime.current;
      setElapsed(e);
      if (e >= limitMs) {
        setExpired(true);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [limitMs]);

  const elapsedMinutes = Math.floor(elapsed / 60000);
  const elapsedSeconds = Math.floor((elapsed % 60000) / 1000);

  const reset = useCallback(() => {
    startTime.current = Date.now();
    setElapsed(0);
    setExpired(false);
  }, []);

  return {
    elapsed,
    elapsedMinutes,
    elapsedSeconds,
    expired,
    limitMinutes: settings.sessionLimitMinutes,
    reset,
  };
}

export { loadSettings };
export type { ParentSettings };
