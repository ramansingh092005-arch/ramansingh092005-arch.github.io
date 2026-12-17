'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { useFinePointer, usePrefersReducedMotion } from '@/lib/hooks';

type Mode = 'default' | 'link' | 'view' | 'hidden';

/**
 * A small dot that tracks the pointer exactly, plus a ring that follows with a spring.
 * Elements opt in to richer states with data-cursor="link" | "view" | "hide" and
 * data-cursor-label="…" (shown inside the ring in "view" mode).
 * Only on fine pointers with motion allowed; everyone else keeps the native cursor.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 420, damping: 38, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 420, damping: 38, mass: 0.6 });
  const [mode, setMode] = useState<Mode>('default');
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add('has-cursor');
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const el = (e.target as Element | null)?.closest?.('[data-cursor], a, button, [role="button"], summary, label[for]');
      if (!el) {
        setMode('default');
        return;
      }
      const m = el.getAttribute('data-cursor');
      if (m === 'view') {
        setMode('view');
        setLabel(el.getAttribute('data-cursor-label') || 'View');
      } else if (m === 'hide') setMode('hidden');
      else setMode('link');
    };
    const leave = () => setVisible(false);
    const dn = () => setDown(true);
    const up = () => setDown(false);
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', dn);
    window.addEventListener('pointerup', up);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', dn);
      window.removeEventListener('pointerup', up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const size = mode === 'view' ? 104 : mode === 'link' ? 54 : 30;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90]" style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s' }}>
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center rounded-full"
        style={{ x: rx, y: ry, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: size,
          height: size,
          scale: down ? 0.86 : mode === 'hidden' ? 0 : 1,
          backgroundColor: mode === 'view' ? 'var(--page-fg)' : 'rgba(0,0,0,0)',
          borderColor: mode === 'view' ? 'var(--page-fg)' : 'color-mix(in oklab, var(--page-fg) 55%, transparent)',
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      >
        <span className="absolute inset-0 rounded-full border" style={{ borderColor: 'inherit' }} />
        <motion.span
          className="t-label whitespace-nowrap"
          style={{ color: 'var(--page-bg)' }}
          animate={{ opacity: mode === 'view' ? 1 : 0, scale: mode === 'view' ? 1 : 0.6 }}
        >
          {label}
        </motion.span>
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 h-[5px] w-[5px] rounded-full"
        style={{ x, y, translateX: '-50%', translateY: '-50%', background: 'var(--page-fg)' }}
        animate={{ opacity: mode === 'view' || mode === 'hidden' ? 0 : 1 }}
      />
    </div>
  );
}
