import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'qa-hub:milestone-progress';

type ProgressMap = Record<string, boolean>;

interface ProgressContextValue {
  progress: ProgressMap;
  toggle: (id: string) => void;
  /** False until the client has hydrated from localStorage (always false during SSR). */
  isReady: boolean;
}

function readProgress(): ProgressMap {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ProgressMap) : {};
  } catch {
    return {};
  }
}

function writeProgress(progress: ProgressMap): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage unavailable (private browsing, quota, etc.) - progress just won't persist.
  }
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }): React.ReactElement {
  const [progress, setProgress] = useState<ProgressMap>({});
  const [isReady, setIsReady] = useState(false);

  // Runs client-side only, after the initial (SSR-matching) render.
  useEffect(() => {
    setProgress(readProgress());
    setIsReady(true);
  }, []);

  const toggle = (id: string) => {
    setProgress((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeProgress(next);
      return next;
    });
  };

  return (
    <ProgressContext.Provider value={{ progress, toggle, isReady }}>
      {children}
    </ProgressContext.Provider>
  );
}

const fallbackValue: ProgressContextValue = {
  progress: {},
  toggle: () => {},
  isReady: false,
};

/**
 * Safe to call even outside a <ProgressProvider> (e.g. in isolated tests):
 * falls back to a read-only, always-empty progress map.
 */
export function useProgress(): ProgressContextValue {
  return useContext(ProgressContext) ?? fallbackValue;
}
