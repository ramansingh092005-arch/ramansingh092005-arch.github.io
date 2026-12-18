'use client';

import { useEffect, useState } from 'react';
import { useLenis } from '@/components/providers/SmoothScroll';
import { cx } from '@/lib/hooks';

/**
 * A quiet table of contents pinned to the right edge of a case study: one tick per chapter,
 * the current one drawn longer. Hover (or focus) reveals the chapter names. Large screens only.
 */
export function ChapterRail() {
  const [chapters, setChapters] = useState<{ id: string; label: string }[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    const marks = Array.from(document.querySelectorAll<HTMLElement>('[data-chapter]')).filter((el) => el.dataset.chapter);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- chapters are read from the rendered page
    setChapters(marks.map((el) => ({ id: el.dataset.chapter!, label: (el.textContent ?? '').replace(/^(§\s*)?\w{1,2}\s*·\s*/, '') })));
    const sections = marks.map((el) => el.closest('section')).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.querySelector<HTMLElement>('[data-chapter]')?.dataset.chapter ?? null);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  if (chapters.length < 2) return null;

  return (
    <nav aria-label="Chapters" className="group/rail fixed top-1/2 right-0 z-40 hidden -translate-y-1/2 pr-[calc(var(--gutter)*0.45)] pl-6 xl:block">
      <ol className="flex flex-col items-end gap-2.5">
        {chapters.map((c, i) => {
          const on = c.id === active;
          return (
            <li key={c.id}>
              <a
                href={`#${c.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const s = document.getElementById(c.id)?.closest('section') as HTMLElement | null;
                  if (!s) return;
                  if (lenis) lenis.scrollTo(s, { offset: -24, duration: 1.4 });
                  else s.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-current={on ? 'location' : undefined}
                className="flex items-center gap-3 py-0.5"
              >
                <span className="t-label translate-x-2 whitespace-nowrap bg-[var(--page-bg)] px-2 py-0.5 opacity-0 transition-[opacity,transform] duration-500 group-focus-within/rail:translate-x-0 group-focus-within/rail:opacity-100 group-hover/rail:translate-x-0 group-hover/rail:opacity-100" style={{ transitionDelay: `${i * 30}ms` }}>
                  <span className="opacity-45">{String(i + 1).padStart(2, '0')}</span> <span className={on ? '' : 'opacity-60'}>{c.label}</span>
                </span>
                <span aria-hidden className={cx('block h-px bg-current transition-[width,opacity] duration-700 ease-[var(--ease-out-expo)]', on ? 'w-7 opacity-100' : 'w-3 opacity-35')} />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
