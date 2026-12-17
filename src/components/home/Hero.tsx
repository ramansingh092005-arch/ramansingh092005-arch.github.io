'use client';

import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { useState } from 'react';
import { site, socials } from '@/content/site';
import { projects } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot } from '@/components/ui/Media';
import { Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { useScrollTo } from '@/components/providers/SmoothScroll';
import { useFinePointer, cx } from '@/lib/hooks';
import { SystemField, type ClusterId } from './SystemField';

export const THEME_COLOR: Record<string, { color: string; ink: string }> = {
  nyayika: { color: 'var(--color-ny-bg)', ink: 'var(--color-ny-ink)' },
  aaspaas: { color: 'var(--color-aa-bg)', ink: '#f3efe2' },
  nagarvaani: { color: 'var(--color-nv-bg)', ink: '#e6edf2' },
};

const TONE: Record<string, string> = { live: 'bg-emerald-400', beta: 'bg-amber-400', demo: 'bg-sky-300' };

export function Hero() {
  const [focus, setFocus] = useState<ClusterId | null>(null);
  const fine = useFinePointer();
  const scrollTo = useScrollTo();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 260, damping: 28 });
  const sy = useSpring(py, { stiffness: 260, damping: 28 });

  return (
    <section id="top" aria-label="Introduction" className="relative flex min-h-[100svh] flex-col overflow-hidden pt-[var(--nav-h)]">
      {/* Living diagram: sits behind the right of the composition */}
      <SystemField focus={focus} className="pointer-events-none absolute top-[8%] right-[-12%] h-[62%] w-[95%] opacity-70 md:top-[6%] md:right-[-4%] md:h-[78%] md:w-[62%] md:opacity-100" />

      {/* Top rail */}
      <div className="px-gutter relative mt-[3vh] grid grid-cols-12 gap-x-4 md:mt-[4.5vh]">
        <FadeIn className="col-span-12 flex items-center gap-4 md:col-span-6" y={10}>
          <span className="t-label tracking-[0.28em]">{site.role}</span>
          <span className="h-px flex-1 max-w-[14rem] bg-current opacity-25" aria-hidden />
        </FadeIn>
        <FadeIn className="col-span-6 col-start-10 hidden text-right text-[0.92rem] leading-relaxed md:block" delay={0.5} y={10}>
          <p>Build&ensp;·&ensp;Ship&ensp;·&ensp;Iterate</p>
          <p className="opacity-55">{site.education.institute} · B.Tech ECE</p>
        </FadeIn>
      </div>

      {/* Headline */}
      <div className="px-gutter relative mt-[4vh] md:mt-[3.5vh]">
        <h1 className="t-display" aria-label="I build systems that solve real problems.">
          <RevealText as="span" className="block" text="I build systems" delay={0.15} breaks={false} />
          <RevealText as="span" className="block md:pl-[8.5vw]" text="that solve *real*" emClassName="t-serif italic text-[var(--page-accent)] pr-[0.06em]" delay={0.3} breaks={false} />
          <RevealText as="span" className="block" text="problems." delay={0.45} breaks={false} />
        </h1>
      </div>

      {/* Lower band: intro + index */}
      <div className="px-gutter relative mt-auto grid grid-cols-12 gap-x-4 gap-y-10 pt-10 pb-8 md:pt-8 md:pb-[4vh]">
        <FadeIn className="col-span-12 md:col-span-5 lg:col-span-4" delay={0.8}>
          <p className="t-label mb-4 flex items-center gap-2 opacity-70"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" aria-hidden />Now: building Nyayika</p>
          <p className="max-w-[30rem] text-[clamp(1.05rem,1.35vw,1.35rem)] leading-[1.38] tracking-[-0.012em] text-balance">
            Products for workflows that still run on paper, phone calls and memory: a law office, a corner shop, a grievance desk. From the first conversation to the deployed system.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="group flex items-center gap-3 rounded-full bg-[var(--page-fg)] py-3 pr-4 pl-5 text-[0.95rem] font-medium text-[var(--page-bg)]"
            >
              Explore the work
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--page-bg)] text-[var(--page-fg)] transition-transform duration-500 group-hover:rotate-90">
                <Arrow />
              </span>
            </button>
            <button type="button" onClick={() => scrollTo('systems')} className="link-draw px-2 py-3 text-[0.95rem] opacity-80 hover:opacity-100">
              How they’re built
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t hairline pt-4">
            {socials.filter((s) => s.url).map((s) => (
              <a key={s.label} href={s.url!} target="_blank" rel="noreferrer" className="link-draw t-label py-2 opacity-65 transition-opacity hover:opacity-100">
                {s.label} ↗
              </a>
            ))}
            <button type="button" onClick={() => scrollTo('record')} className="link-draw t-label py-2 opacity-65 transition-opacity hover:opacity-100">
              Experience &amp; credentials ↓
            </button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t hairline pt-4" aria-label="Selected credentials">
            <div>
              <p className="t-label opacity-45">Research</p>
              <p className="mt-1 text-[0.92rem] font-medium">WorldQuant</p>
              <p className="t-label mt-1 opacity-45">Quant Researcher</p>
            </div>
            <div>
              <p className="t-label opacity-45">Recognition</p>
              <p className="mt-1 text-[0.92rem] font-medium">AIR 2</p>
              <p className="t-label mt-1 opacity-45">India Invents</p>
            </div>
            <div>
              <p className="t-label opacity-45">Education</p>
              <p className="mt-1 text-[0.92rem] font-medium">IIIT Nagpur</p>
              <p className="t-label mt-1 opacity-45">B.Tech · ECE</p>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="col-span-12 md:col-span-7 md:col-start-6 lg:col-span-6 lg:col-start-7" delay={0.95}>
          <div className="mb-3 flex items-center justify-between">
            <span className="t-label opacity-55">Selected work</span>
            <span className="t-label opacity-35">{String(projects.length).padStart(2, '0')} products</span>
          </div>
          <ul
            className="border-t hairline"
            onPointerMove={(e) => {
              px.set(e.clientX);
              py.set(e.clientY);
            }}
            onPointerLeave={() => setFocus(null)}
          >
            {projects.map((p) => (
              <li key={p.slug} className="border-b hairline">
                <TLink
                  href={`/work/${p.slug}/`}
                  transition={{ label: p.name, ...THEME_COLOR[p.slug] }}
                  data-cursor="view"
                  data-cursor-label="Open"
                  onPointerEnter={() => setFocus(p.slug)}
                  onFocus={() => setFocus(p.slug)}
                  onBlur={() => setFocus(null)}
                  className={cx('group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-x-3 py-4 transition-opacity duration-500 md:grid-cols-[2.6rem_1fr_auto_auto] md:py-[min(1.05rem,1.6vh)]', focus && focus !== p.slug && 'opacity-35')}
                >
                  <span className="t-label opacity-50">{p.index}</span>
                  <span className="flex items-baseline gap-3">
                    <span className="text-[clamp(1.5rem,2.4vw,2.2rem)] leading-none font-medium tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-2">{p.name}</span>
                    <span className="t-serif hidden text-[1.05rem] italic opacity-0 transition-opacity duration-500 group-hover:opacity-60 sm:inline">{p.devanagari}</span>
                  </span>
                  <span className="t-label hidden text-right opacity-55 md:block">{p.tag}</span>
                  <span className="t-label flex items-center justify-end gap-2 opacity-80">
                    <span className={cx('h-1.5 w-1.5 rounded-full', TONE[p.status.tone])} aria-hidden />
                    {p.status.label}
                  </span>
                </TLink>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      {/* Floating preview that follows the pointer over the index (desktop only) */}
      {fine && (
        <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-30 hidden w-[22rem] md:block" style={{ x: sx, y: sy, translateX: '-115%', translateY: '-50%' }}>
          <AnimatePresence mode="popLayout">
            {focus && (
              <motion.div
                key={focus}
                initial={{ clipPath: 'inset(50% 50% 50% 50% round 8px)', opacity: 0.6 }}
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 8px)', opacity: 1 }}
                exit={{ clipPath: 'inset(50% 50% 50% 50% round 8px)', opacity: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden shadow-2xl"
              >
                <Shot name={projects.find((p) => p.slug === focus)!.cover} alt="" sizes="22rem" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}

      <div aria-hidden className="t-label absolute right-[calc(var(--gutter)*0.5)] bottom-28 hidden origin-bottom-right rotate-90 items-center gap-3 opacity-40 xl:flex">
        Scroll to explore <span className="block h-px w-10 bg-current" />
      </div>
    </section>
  );
}
