'use client';

import Lenis from 'lenis';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { usePrefersReducedMotion } from '@/lib/hooks';

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

/** Smooth, weighted scrolling. Off for reduced-motion users (native scrolling instead). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = usePrefersReducedMotion();
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const isInitialLoad = useRef(true);

  useEffect(() => {
    if (reduced) return;
    const l = new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4), smoothWheel: true, touchMultiplier: 1.4 });
    let raf = 0;
    const loop = (t: number) => {
      l.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the Lenis instance only exists after mount
    setLenis(l);
    return () => {
      cancelAnimationFrame(raf);
      l.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // A hard reload always starts at the top. Keep hash navigation for later
  // client-side route changes, while preventing the browser restoring an old
  // scroll position behind Lenis.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (isInitialLoad.current) {
      isInitialLoad.current = false;

      // Remove a stale section hash so a refresh cannot jump back to it.
      if (window.location.hash) {
        window.history.replaceState(
          window.history.state,
          '',
          `${window.location.pathname}${window.location.search}`,
        );
      }

      if (lenis) lenis.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }

    // Subsequent client-side navigation may intentionally target a section.
    const hash = window.location.hash;
    const target = hash ? document.querySelector(hash) : null;
    if (lenis) {
      if (target) lenis.scrollTo(target as HTMLElement, { immediate: true, offset: 0 });
      else lenis.scrollTo(0, { immediate: true });
    } else if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/** Scroll to an element id, smoothly when Lenis is active. */
export function useScrollTo() {
  const lenis = useLenis();
  return (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
    else el.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);
  };
}
