'use client';

import {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';

export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

type ThemeContextValue = {
  theme: string | undefined;
  setTheme: (theme: string) => void;
  resolvedTheme: string | undefined;
  themes: string[];
  systemTheme: ResolvedTheme | undefined;
};

const STORAGE_KEY = 'theme';
const THEME_CHANGE_EVENT = 'agy-theme-change';
const DARK_MQ = '(prefers-color-scheme: dark)';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function subscribeTheme(callback: () => void) {
  const mq = window.matchMedia(DARK_MQ);
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  mq.addEventListener('change', callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    mq.removeEventListener('change', callback);
  };
}

function getStoredTheme(defaultTheme: string): string {
  try {
    return localStorage.getItem(STORAGE_KEY) || defaultTheme;
  } catch {
    return defaultTheme;
  }
}

function getSystemThemeSnapshot(): ResolvedTheme {
  return window.matchMedia(DARK_MQ).matches ? 'dark' : 'light';
}

const getServerUndefined = () => undefined;

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  enableSystem = true,
}: {
  children: ReactNode;
  attribute?: string;
  defaultTheme?: string;
  enableSystem?: boolean;
}) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    () => getStoredTheme(defaultTheme),
    getServerUndefined,
  );

  const systemTheme = useSyncExternalStore(
    subscribeTheme,
    getSystemThemeSnapshot,
    getServerUndefined,
  );

  const resolvedTheme: string | undefined =
    theme === undefined
      ? undefined
      : theme === 'system' && enableSystem
        ? systemTheme
        : theme;

  useLayoutEffect(() => {
    if (!resolvedTheme) return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    if (resolvedTheme === 'light' || resolvedTheme === 'dark') {
      root.classList.add(resolvedTheme);
      root.style.colorScheme = resolvedTheme;
    }
  }, [resolvedTheme]);

  const setTheme = useCallback((next: string) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      resolvedTheme,
      themes: enableSystem ? ['light', 'dark', 'system'] : ['light', 'dark'],
      systemTheme: enableSystem ? systemTheme : undefined,
    }),
    [theme, setTheme, resolvedTheme, enableSystem, systemTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      theme: undefined,
      setTheme: () => {},
      resolvedTheme: undefined,
      themes: [],
      systemTheme: undefined,
    };
  }
  return ctx;
}
