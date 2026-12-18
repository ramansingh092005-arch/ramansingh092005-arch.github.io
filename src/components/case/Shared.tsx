'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { nextProject, type Project } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, BrowserFrame, PhoneFrame, ratioOf } from '@/components/ui/Media';
import { Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { ArchExplorer } from '@/components/home/Systems';
import { THEME_COLOR } from '@/components/home/Hero';
import { useMedia, usePrefersReducedMotion, cx } from '@/lib/hooks';

/** Section heading: sticky label on the left, revealed title on the right. */
export function SectionHead({ label, title, lede, id }: { label: string; title: string; lede?: string; id?: string }) {
  return (
    <div className="grid grid-cols-12 gap-x-4 gap-y-6">
      <div className="col-span-12 md:col-span-3">
        <p className="t-label opacity-60 md:sticky md:top-28" data-chapter={id}>{label}</p>
      </div>
      <div className="col-span-12 md:col-span-9">
        <RevealText id={id} as="h2" className="t-h2 max-w-[20ch]" text={title} />
        {lede && (
          <FadeIn delay={0.12}>
            <p className="t-lede mt-7 max-w-[52ch] opacity-80">{lede}</p>
          </FadeIn>
        )}
      </div>
    </div>
  );
}

/** Role / year / stack / status / links, as a ruled table. */
export function MetaTable({ p }: { p: Project }) {
  const rows: [string, ReactNode][] = [
    ['Role', p.role.replace(/ ?TODO:.*$/, '')],
    ['Year', p.year],
    ['Status', p.status.label],
    ['Stack', p.stack.join(' · ')],
  ];
  return (
    <dl className="grid grid-cols-1 border-t hairline sm:grid-cols-2 lg:grid-cols-5">
      {rows.map(([k, v]) => (
        <div key={k} className="border-b hairline py-4 pr-6 lg:border-b-0">
          <dt className="t-label mb-1.5 opacity-55">{k}</dt>
          <dd className="text-[0.98rem] leading-snug">{v}</dd>
        </div>
      ))}
      <div className="py-4">
        <dt className="t-label mb-1.5 opacity-55">Open</dt>
        <dd className="flex flex-col gap-1">
          {p.links.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link-draw inline-flex w-fit items-center gap-1.5 text-[0.98rem]">
              {l.label} <Arrow dir="up-right" className="opacity-60" />
              {l.note && <span className="t-label opacity-50">({l.note})</span>}
            </a>
          ))}
        </dd>
      </div>
    </dl>
  );
}

export type GalleryItem = { name: string; title: string; caption: string; kind: 'desktop' | 'phone'; url?: string };

/**
 * Pinned horizontal gallery: on desktop the section pins and vertical scrolling slides the strip sideways.
 * Touch devices and reduced motion get a native horizontally scrolling, snapping strip instead.
 */
export function PinnedGallery({ items, tone = 'light', label }: { items: GalleryItem[]; tone?: 'light' | 'dark'; label: string }) {
  const wide = useMedia('(min-width: 1024px) and (hover: hover)');
  const reduced = usePrefersReducedMotion();
  const pinned = wide && !reduced;
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: outer, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const bar = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    if (!pinned) return;
    const measure = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    window.addEventListener('resize', measure);
    const t = setTimeout(measure, 600);
    return () => {
      window.removeEventListener('resize', measure);
      clearTimeout(t);
    };
  }, [pinned]);

  const cards = items.map((it, i) => (
    <figure key={it.name} className={cx('shrink-0 snap-start', it.kind === 'phone' ? 'w-[62vw] sm:w-[16rem] lg:w-[19rem]' : 'w-[86vw] sm:w-[34rem] lg:w-[min(52rem,58vw)]')}>
      {it.kind === 'phone' ? (
        <PhoneFrame>
          <Shot name={it.name} alt={`${it.title}: ${it.caption}`} sizes="19rem" />
        </PhoneFrame>
      ) : (
        <BrowserFrame url={it.url ?? it.title} tone={tone}>
          <div style={{ aspectRatio: ratioOf(it.name) }}>
            <Shot name={it.name} alt={`${it.title}: ${it.caption}`} sizes="(min-width: 1024px) 58vw, 86vw" />
          </div>
        </BrowserFrame>
      )}
      <figcaption className="mt-4 flex gap-4">
        <span className="t-label pt-0.5 opacity-50">{String(i + 1).padStart(2, '0')}</span>
        <span>
          <span className="block text-[1.05rem] font-medium">{it.title}</span>
          <span className="t-body block max-w-[44ch] opacity-70">{it.caption}</span>
        </span>
      </figcaption>
    </figure>
  ));

  if (!pinned) {
    return (
      <div aria-label={label} role="region" className="px-gutter -mx-0 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:thin]">
        {cards}
      </div>
    );
  }
  return (
    <div ref={outer} style={{ height: `calc(100vh + ${distance}px)` }} aria-label={label} role="region">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="px-gutter flex items-center gap-10 will-change-transform">
          {cards}
          <div className="w-[10vw] shrink-0" aria-hidden />
        </motion.div>
        <div className="px-gutter t-label pointer-events-none absolute bottom-8 left-0 flex w-full items-center gap-4 opacity-55">
          <span>{label}</span>
          <span className="relative h-px flex-1 bg-current/25">
            <motion.span className="absolute inset-y-0 left-0 bg-current" style={{ width: bar }} />
          </span>
          <span>{items.length} screens</span>
        </div>
      </div>
    </div>
  );
}

export type Decision = { title: string; why: string; cost: string };

/** Numbered engineering decisions: what, why, and what it cost. */
export function Decisions({ items }: { items: Decision[] }) {
  return (
    <ol className="border-t hairline">
      {items.map((d, i) => (
        <FadeIn as="li" key={d.title} className="grid grid-cols-12 gap-x-4 gap-y-3 border-b hairline py-8">
          <span className="t-label col-span-12 opacity-50 md:col-span-1">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="t-h3 col-span-12 md:col-span-4">{d.title}</h3>
          <div className="col-span-12 md:col-span-4">
            <p className="t-label mb-2 opacity-50">Why</p>
            <p className="t-body opacity-80">{d.why}</p>
          </div>
          <div className="col-span-12 md:col-span-3">
            <p className="t-label mb-2 opacity-50">Trade-off</p>
            <p className="t-body opacity-65">{d.cost}</p>
          </div>
        </FadeIn>
      ))}
    </ol>
  );
}

/** Embedded architecture explorer for one system. */
export function CaseArchitecture({ slug, label = 'Architecture' }: { slug: string; label?: string }) {
  return (
    <section className="px-gutter py-[14vh]" aria-labelledby={`arch-${slug}`}>
      <SectionHead id={`arch-${slug}`} label={label} title="Follow a request *through it.*" lede="Pick a flow and press play. Each step lights the hop it describes; click a box for what that part does." />
      <ArchExplorer only={slug} />
    </section>
  );
}

export function ScreenshotNote({ text }: { text: string }) {
  return <p className="t-label px-gutter mt-6 max-w-[80ch] normal-case tracking-[0.02em] opacity-55">{text}</p>;
}

/** Full-bleed finale linking to the next case study. */
export function NextProject({ slug }: { slug: Project['slug'] }) {
  const n = nextProject(slug);
  return (
    <section className="px-gutter border-t hairline pt-10 pb-12" aria-label="Next project">
      <TLink href={`/work/${n.slug}/`} transition={{ label: n.name, ...THEME_COLOR[n.slug] }} data-cursor="view" data-cursor-label="Next" className="group block">
        <span className="t-label flex justify-between opacity-55">
          <span>Next · {n.index}</span>
          <span>{n.domain}</span>
        </span>
        <span className="mt-6 flex items-end justify-between gap-6">
          <span className="t-display block transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-4">{n.name}</span>
          <Arrow className="mb-[2vw] text-[clamp(2rem,5vw,5rem)] transition-transform duration-700 group-hover:translate-x-3" />
        </span>
        <span className="t-serif mt-4 block text-[1.4rem] italic opacity-70">{n.oneLiner}</span>
      </TLink>
      <div className="t-label mt-16 flex flex-wrap justify-between gap-4 opacity-55">
        <TLink href="/" className="link-draw" transition={{ label: 'Index', color: 'var(--color-ink)', ink: 'var(--color-paper)' }}>← Back to the index</TLink>
        <span>© {new Date().getFullYear()} Utkarsh Singh</span>
      </div>
    </section>
  );
}

export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('t-body space-y-5 opacity-85 [&_strong]:font-semibold', className)}>{children}</div>;
}
