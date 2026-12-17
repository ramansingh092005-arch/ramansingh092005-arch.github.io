'use client';

import { useEffect } from 'react';

/** Sets the page palette when a route mounts (case studies use their project's theme). */
export function ThemeReset({ theme }: { theme: string }) {
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return null;
}
