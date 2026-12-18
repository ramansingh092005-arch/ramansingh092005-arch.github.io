'use client';

import { motion } from 'motion/react';
import { useRef, useState, type CSSProperties } from 'react';
import { site } from '@/content/site';
import { projects, type Project } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot } from '@/components/ui/Media';
import { Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { useScrollTo } from '@/components/providers/SmoothScroll';
import { useFinePointer, usePrefersReducedMotion, cx } from '@/lib/hooks';

export const THEME_COLOR: Record<string, { color: string; ink: string }> = {
  nyayika: { color: 'var(--color-ny-bg)', ink: 'var(--color-ny-ink)' },
  aaspaas: { color: 'var(--color-aa-bg)', ink: '#f3efe2' },
  nagarvaani: { color: 'var(--color-nv-bg)', ink: '#e6edf2' },
};

/** What each product replaced, in the words the case studies use. Struck through in ballpoint as the page opens. */
const REPLACED: Record<Project['slug'], string> = {
  nyayika: 'A hearing register and one lawyer’s memory',
  aaspaas: 'A credit notebook behind the counter',
  nagarvaani: 'A complaint waiting on someone’s desk',
};

/** Columns step down the page like entries in a ledger, not a row of identical cards. */
const OFFSET = ['lg:mt-0', 'lg:mt-[12vh]', 'lg:mt-[5vh]'];

export function Hero() {
  const [focus, setFocus] = useState<Project['slug'] | null>(null);
  const fine = useFinePointer();
  const reduced = usePrefersReducedMotion();
  const scrollTo = useScrollTo();
  const headline = useRef<HTMLHeadingElement>(null);

  // Words near the pointer open up along the variable font's width and weight axes; the rest settle back.
  const flex = (x: number | null, y = 0) => {
    if (!fine || reduced || !headline.current) return;
    headline.current.querySelectorAll<HTMLElement>('.word').forEach((w) => {
      if (x === null) {
        w.style.fontStretch = '';
        w.style.fontWeight = '';
        return;
      }
      const r = w.getBoundingClientRect();
      const d = Math.hypot(x - (r.left + r.width / 2), (y - (r.top + r.height / 2)) * 1.6);
      const k = Math.max(0, 1 - d / (window.innerWidth * 0.3));
      w.style.fontStretch = `${(72 + k * 28).toFixed(1)}%`;
      w.style.fontWeight = String(Math.round(520 + k * 160));
    });
  };

  return (
    <section id="top" aria-label="Introduction" className="relative pt-[var(--nav-h)]">
      <div className="px-gutter grid grid-cols-12 gap-x-4 gap-y-10 pt-[5vh] md:pt-[5vh]">
        <div className="col-span-12 lg:col-span-8">
          <FadeIn y={8}>
            <p className="t-label mb-7 opacity-60">
              {site.role} — {site.education.institute}, B.Tech ECE
            </p>
          </FadeIn>
          <h1
            ref={headline}
            className="t-display t-flex"
            onPointerMove={(e) => flex(e.clientX, e.clientY)}
            onPointerLeave={() => flex(null)}
            aria-label="I build systems that solve real problems."
          >
            <RevealText as="span" className="block" text="I build systems" delay={0.1} breaks={false} />
            <RevealText as="span" className="block" text="that solve real" delay={0.22} breaks={false} />
            <RevealText as="span" className="block" text="problems." delay={0.34} breaks={false} />
          </h1>
        </div>

        <FadeIn className="col-span-12 self-end md:col-span-7 lg:col-span-4 lg:pb-3" delay={0.6}>
          <p className="t-label mb-4 flex items-center gap-2 opacity-70">
            <span className="mark" data-tone="live" aria-hidden />
            Now: building Nyayika
          </p>
          <p className="max-w-[32rem] text-[clamp(1.05rem,1.25vw,1.25rem)] leading-[1.42] text-balance">
            Products for workflows that still run on paper, phone calls and memory: a law office, a corner shop, a grievance desk. From the first conversation to the deployed system.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="group flex items-center gap-3 bg-[var(--page-fg)] py-3 pr-4 pl-5 text-[0.95rem] font-medium text-[var(--page-bg)]"
            >
              Explore the work
              <Arrow dir="down" className="transition-transform duration-500 group-hover:translate-y-0.5" />
            </button>
            <button type="button" onClick={() => scrollTo('systems')} className="link-draw py-3 text-[0.95rem]">
              How they’re built
            </button>
          </div>
        </FadeIn>
      </div>

      {/* The ledger: what each product replaced, struck through, and the working system beneath it. */}
      <div className="px-gutter mt-[9vh] pb-[12vh] lg:mt-[7vh]">
        <div className="t-label flex items-baseline justify-between border-t hairline pt-3 opacity-60">
          <span>What each one replaced</span>
          <span>{String(projects.length).padStart(2, '0')} products</span>
        </div>
        <ul className="mt-8 grid gap-y-12 lg:grid-cols-3 lg:gap-x-[var(--gutter)]" onPointerLeave={() => setFocus(null)}>
          {projects.map((p, i) => (
            <li key={p.slug} className={cx(OFFSET[i], 'transition-opacity duration-500', focus && focus !== p.slug && 'lg:opacity-40')}>
              <TLink
                href={`/work/${p.slug}/`}
                transition={{ label: p.name, ...THEME_COLOR[p.slug] }}
                data-cursor="view"
                data-cursor-label="Open"
                onPointerEnter={() => setFocus(p.slug)}
                onFocus={() => setFocus(p.slug)}
                onBlur={() => setFocus(null)}
                className="group grid grid-cols-[1fr_38%] gap-x-4 gap-y-3 md:grid-cols-[1fr_44%] md:gap-x-8 lg:block"
              >
                <div className="t-label col-span-2 flex items-center justify-between opacity-70">
                  <span>
                    {p.index} · {p.tag}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="mark" data-tone={p.status.tone} aria-hidden />
                    {p.status.label}
                  </span>
                </div>
                <p className="text-[clamp(1.05rem,1.3vw,1.3rem)] leading-[1.3] tracking-[-0.01em] text-balance lg:mt-4 lg:min-h-[2.6em]">
                  <span className="sr-only">Replaced: </span>
                  <span className="strike text-[var(--page-mute)]" style={{ '--d': `${1.1 + i * 0.28}s` } as CSSProperties}>
                    {REPLACED[p.slug]}
                  </span>
                </p>
                <motion.div
                  className="plate col-start-2 row-span-2 row-start-2 overflow-hidden lg:mt-5"
                  initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
                  animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 1.1, delay: 1.5 + i * 0.18, ease: [0.76, 0, 0.24, 1] }}
                >
                  <div className="aspect-[4/5] overflow-hidden md:aspect-[4/3] lg:aspect-[16/11]">
                    <Shot
                      name={p.cover}
                      alt=""
                      sizes="(min-width: 768px) 30vw, 38vw"
                      priority={i === 0}
                      className="h-full object-cover object-top transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]"
                    />
                  </div>
                </motion.div>
                <div className="col-start-1 lg:mt-4 lg:flex lg:items-baseline lg:justify-between lg:gap-4">
                  <span className="block text-[clamp(1.7rem,2.5vw,2.5rem)] leading-none font-[580] tracking-[-0.035em] [font-stretch:82%]">
                    {p.name}
                    <Arrow className="ml-2 inline-block -translate-x-1 text-[0.6em] opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                  </span>
                  <span className="t-label mt-2 block opacity-55 lg:mt-0 lg:text-right">{p.domain}</span>
                </div>
              </TLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
