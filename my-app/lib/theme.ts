'use client';

import { useCallback, useSyncExternalStore } from 'react';

export type Theme = 'dark' | 'light';

// Theme persists in localStorage['pc-theme'] (default dark). Every subscriber
// re-renders on toggle, and other tabs follow via the 'storage' event.
const listeners = new Set<() => void>();

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}

function read(): Theme {
  try {
    return localStorage.getItem('pc-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => 'dark' as Theme);
  const toggleTheme = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem('pc-theme', next);
    } catch {}
    listeners.forEach((cb) => cb());
  }, []);
  const isDark = theme === 'dark';
  return {
    theme,
    isDark,
    isLight: !isDark,
    themeLabel: isDark ? 'Switch to light mode' : 'Switch to dark mode',
    toggleTheme,
  };
}
