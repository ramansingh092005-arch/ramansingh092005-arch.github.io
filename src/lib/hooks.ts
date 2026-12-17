'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';

function subscribeMedia(query: string) {
  return (cb: () => void) => {
    const m = window.matchMedia(query);
    m.addEventListener('change', cb);
    return () => m.removeEventListener('change', cb);
  };
}

/** Matches a media query; false during server render. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
export const usePrefersReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');

/** Current time in a time zone, ticking every second (null until mounted, to avoid hydration mismatch). */
export function useClock(timeZone: string) {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [timeZone]);
  return now;
}

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');
