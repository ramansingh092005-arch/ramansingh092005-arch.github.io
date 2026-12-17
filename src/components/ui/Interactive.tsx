'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useRef, type ReactNode } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

/** Pulls its child gently toward the pointer. Used only on primary calls to action. */
export function Magnetic({ children, strength = 0.32, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.5 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.5 });
  const on = fine && !reduced;
  return (
    <motion.div
      ref={ref}
      className={className}
      style={on ? { x, y } : undefined}
      onPointerMove={(e) => {
        if (!on || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Switches the page palette (html[data-theme]) while this block holds the middle of the viewport. */
export function ThemeZone({ theme, children, className, id, ...rest }: { theme: 'default' | 'nyayika' | 'aaspaas' | 'nagarvaani'; children: ReactNode; className?: string; id?: string } & React.HTMLAttributes<HTMLElement>) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) document.documentElement.dataset.theme = theme;
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [theme]);
  return (
    <section ref={ref} id={id} className={className} {...rest}>
      {children}
    </section>
  );
}

export function Arrow({ className, dir = 'right' }: { className?: string; dir?: 'right' | 'up-right' | 'down' | 'left' }) {
  const rot = { right: 0, 'up-right': -45, down: 90, left: 180 }[dir];
  return (
    <svg viewBox="0 0 16 16" className={className} width="1em" height="1em" aria-hidden style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M1 8h13M9 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
    </svg>
  );
}
