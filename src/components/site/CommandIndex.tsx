'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '@/content/projects';
import { site, socials } from '@/content/site';
import { usePageTransition } from '@/components/providers/PageTransition';
import { useLenis } from '@/components/providers/SmoothScroll';
import { THEME_COLOR } from '@/components/home/Hero';
import { SECTIONS } from './Nav';
import { cx } from '@/lib/hooks';

export const openIndex = () => window.dispatchEvent(new Event('index:open'));

type Item = { group: string; label: string; hint?: string; run: () => void; external?: boolean };

const INK = { color: 'var(--color-ink)', ink: 'var(--color-paper)' };

/** Loose subsequence match, scored so that contiguous and early hits rank first. */
function score(q: string, text: string) {
  if (!q) return 1;
  const t = text.toLowerCase();
  const at = t.indexOf(q);
  if (at >= 0) return 100 - at;
  let i = 0;
  for (const c of t) if (c === q[i]) i++;
  return i === q.length ? 10 : 0;
}

/**
 * A keyboard index of the whole site (⌘K, Ctrl K or "/"): projects, home sections,
 * the chapters of the page you are on, and every outbound link.
 */
export function CommandIndex() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const [chapters, setChapters] = useState<{ id: string; label: string }[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const restore = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { go } = usePageTransition();
  const lenis = useLenis();

  const close = useCallback(() => setOpen(false), []);

  const show = useCallback(() => {
    restore.current = document.activeElement as HTMLElement;
    setChapters(
      Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]'))
        .map((el) => ({ id: el.dataset.chapter!, label: el.textContent ?? '' }))
        .filter((c) => c.id && c.label),
    );
    setQ('');
    setSel(0);
    setOpen(true);
  }, []);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) close();
        else show();
      } else if (e.key === '/' && !typing && !open) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener('keydown', key);
    window.addEventListener('index:open', show);
    return () => {
      window.removeEventListener('keydown', key);
      window.removeEventListener('index:open', show);
    };
  }, [open, show, close]);

  useEffect(() => {
    if (open) {
      lenis?.stop();
      requestAnimationFrame(() => input.current?.focus());
    } else {
      lenis?.start();
      restore.current?.focus?.();
    }
  }, [open, lenis]);

  const scrollToEl = useCallback(
    (el: Element | null) => {
      if (!el) return;
      const target = (el.closest('section') ?? el) as HTMLElement;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target, { offset: -24, duration: 1.4 });
      } else target.scrollIntoView({ behavior: 'smooth' });
    },
    [lenis],
  );

  const items = useMemo<Item[]>(() => {
    const all: Item[] = [
      ...projects.map((p) => ({
        group: 'Case studies',
        label: p.name,
        hint: `${p.domain} · ${p.status.label}`,
        run: () => go(`/work/${p.slug}/`, { label: p.name, ...THEME_COLOR[p.slug] }),
      })),
      ...chapters.map((c) => ({ group: 'On this page', label: c.label, run: () => scrollToEl(document.getElementById(c.id)) })),
      ...[{ id: 'top', label: 'Index', n: '00' }, ...SECTIONS].map((s) => ({
        group: 'Sections',
        label: s.label,
        hint: s.n,
        run: () => {
          if (!isHome) return go(s.id === 'top' ? '/' : `/#${s.id}`, { label: s.label, ...INK });
          if (s.id === 'top') return lenis ? lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: 'smooth' });
          scrollToEl(document.getElementById(s.id));
        },
      })),
      ...projects.flatMap((p) => p.links.map((l) => ({ group: 'Open', label: `${p.name} — ${l.label}`, hint: new URL(l.url).hostname, external: true, run: () => window.open(l.url, '_blank', 'noopener') }))),
      ...socials.filter((s) => s.url).map((s) => ({ group: 'Elsewhere', label: s.label, hint: s.handle, external: true, run: () => window.open(s.url!, '_blank', 'noopener') })),
      { group: 'Elsewhere', label: 'Email', hint: site.email, run: () => window.location.assign(`mailto:${site.email}`) },
    ];
    const needle = q.trim().toLowerCase();
    if (!needle) return all;
    return all
      .map((it) => ({ it, s: Math.max(score(needle, it.label), score(needle, it.hint ?? '') / 2) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((x) => x.it);
  }, [q, chapters, isHome, go, lenis, scrollToEl]);

  const pick = (it?: Item) => {
    if (!it) return;
    setOpen(false);
    // Let the panel close and scrolling resume before moving.
    setTimeout(it.run, 60);
  };

  useEffect(() => {
    list.current?.querySelector(`[data-i="${sel}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [sel]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onPointerDown={(e) => e.target === e.currentTarget && close()}
          style={{ background: 'color-mix(in oklab, var(--page-bg) 70%, transparent)' }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Site index"
            data-lenis-prevent
            className="w-full max-w-[40rem] border hairline bg-[var(--page-bg)] text-[var(--page-fg)] shadow-[0_40px_120px_-40px_rgb(0_0_0/0.6)]"
            initial={{ y: 16, clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ y: 8, clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close();
              else if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSel((s) => Math.min(items.length - 1, s + 1));
              }
              else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSel((s) => Math.max(0, s - 1));
              }
              else if (e.key === 'Enter') {
                e.preventDefault();
                pick(items[sel]);
              }
              else if (e.key === 'Tab') e.preventDefault();
            }}
          >
            <div className="flex items-baseline gap-4 border-b hairline px-5 pt-5 pb-4">
              <span className="t-label opacity-45">Index</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => (setQ(e.target.value), setSel(0))}
                placeholder="Jump to a project, chapter or link"
                aria-label="Search the site"
                aria-controls="index-list"
                aria-activedescendant={items[sel] ? `index-${sel}` : undefined}
                role="combobox"
                aria-expanded="true"
                className="min-w-0 flex-1 bg-transparent text-[1.35rem] tracking-[-0.02em] outline-none placeholder:opacity-35 focus-visible:outline-none!"
              />
              <kbd className="hidden sm:inline">esc</kbd>
            </div>
            <ul ref={list} id="index-list" role="listbox" className="max-h-[min(58vh,30rem)] overflow-y-auto py-2">
              {items.length === 0 && <li className="t-label px-5 py-6 opacity-50">Nothing by that name.</li>}
              {items.map((it, i) => {
                const head = i === 0 || items[i - 1].group !== it.group ? it.group : null;
                return (
                  <li key={`${it.group}-${it.label}`} role="presentation">
                    {head && <p className="t-label px-5 pt-4 pb-1.5 opacity-40">{head}</p>}
                    <div
                      id={`index-${i}`}
                      data-i={i}
                      role="option"
                      aria-selected={i === sel}
                      onPointerMove={() => i !== sel && setSel(i)}
                      onClick={() => pick(it)}
                      className="relative grid cursor-pointer grid-cols-[1fr_auto] items-baseline gap-4 px-5 py-2.5"
                    >
                      {i === sel && <motion.span layoutId="index-sel" aria-hidden className="absolute inset-y-0 left-0 w-px bg-[var(--page-fg)]" transition={{ type: 'spring', stiffness: 500, damping: 40 }} />}
                      <span className={cx('truncate text-[1.02rem] transition-[transform,opacity] duration-300', i === sel ? 'translate-x-1.5 opacity-100' : 'opacity-65')}>
                        {it.label}
                        {it.external && <span className="ml-1.5 opacity-50">↗</span>}
                      </span>
                      {it.hint && <span className="t-label hidden max-w-[22rem] truncate opacity-40 sm:block">{it.hint}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="t-label flex items-center gap-4 border-t hairline px-5 py-3 opacity-50">
              <span><kbd>↑</kbd> <kbd>↓</kbd> move</span>
              <span><kbd>↵</kbd> open</span>
              <span className="ml-auto hidden sm:inline"><kbd>⌘</kbd> <kbd>K</kbd> anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
