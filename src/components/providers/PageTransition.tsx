'use client';

import NextLink from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { animate } from 'motion/react';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type MouseEvent, type ReactNode } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';

type Options = { color?: string; ink?: string; label?: string };
type Ctx = { go: (href: string, o?: Options) => void };
const TransitionContext = createContext<Ctx>({ go: () => {} });

/**
 * Route transitions: a coloured panel wipes up over the page carrying the destination's name,
 * the route changes underneath, then the panel lifts off the top. Reduced motion: instant navigation.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = usePrefersReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pending = useRef<string | null>(null);
  const [opts, setOpts] = useState<Options>({});

  const go = useCallback(
    async (href: string, o: Options = {}) => {
      const target = href.split('#')[0] || '/';
      if (reduced || !panel.current || normalise(target) === normalise(pathname)) {
        router.push(href);
        return;
      }
      setOpts(o);
      pending.current = normalise(target);
      const el = panel.current;
      el.style.visibility = 'visible';
      await Promise.all([
        animate(el, { clipPath: ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] }, { duration: 0.75, ease: [0.76, 0, 0.24, 1] }),
        labelRef.current && animate(labelRef.current, { y: ['60%', '0%'], opacity: [0, 1] }, { duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }),
      ]);
      router.push(href);
    },
    [pathname, reduced, router],
  );

  // When the new route has rendered, lift the panel away.
  useEffect(() => {
    if (!pending.current || normalise(pathname) !== pending.current || !panel.current) return;
    pending.current = null;
    const el = panel.current;
    const t = setTimeout(async () => {
      await animate(el, { clipPath: ['inset(0% 0% 0% 0%)', 'inset(0% 0% 100% 0%)'] }, { duration: 0.85, ease: [0.76, 0, 0.24, 1] });
      el.style.visibility = 'hidden';
    }, 120);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <TransitionContext.Provider value={{ go }}>
      {children}
      <div
        ref={panel}
        aria-hidden
        className="fixed inset-0 z-[80] flex items-end px-gutter pb-[8vh]"
        style={{ visibility: 'hidden', clipPath: 'inset(100% 0% 0% 0%)', background: opts.color ?? 'var(--color-paper)', color: opts.ink ?? 'var(--color-ink)' }}
      >
        <div ref={labelRef} className="w-full">
          <div className="t-label mb-4 opacity-60">Opening</div>
          <div className="t-display">{opts.label ?? ''}</div>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

const normalise = (p: string) => (p.endsWith('/') ? p : p + '/');

export const usePageTransition = () => useContext(TransitionContext);

/** next/link that plays the page transition for internal, unmodified clicks. */
export function TLink({ href, transition, onClick, ...rest }: ComponentProps<typeof NextLink> & { href: string; transition?: Options }) {
  const { go } = usePageTransition();
  return (
    <NextLink
      href={href}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        if (href.startsWith('#')) return;
        e.preventDefault();
        go(href, transition);
      }}
    />
  );
}
