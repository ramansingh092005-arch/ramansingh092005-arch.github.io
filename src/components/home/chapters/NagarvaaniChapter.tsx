'use client';

import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, ClipReveal, BrowserFrame } from '@/components/ui/Media';
import { ThemeZone, Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { THEME_COLOR } from '../Hero';

const p = getProject('nagarvaani')!;

const STOPS = [
  { x: 60, y: 250, label: 'Citizen', sub: 'portal or WhatsApp' },
  { x: 250, y: 120, label: 'Ward', sub: 'category · location' },
  { x: 470, y: 210, label: 'District queue', sub: 'SLA clock starts' },
  { x: 690, y: 90, label: 'Department', sub: 'assigned officer' },
  { x: 900, y: 180, label: 'Executive view', sub: 'breaches surface' },
];
const PATH = 'M60 250 C 140 250, 170 120, 250 120 S 390 210, 470 210 S 610 90, 690 90 S 840 180, 900 180';

/** Faint contour lines: the cartographic ground for the chapter. */
export function Contours({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      {Array.from({ length: 14 }, (_, i) => {
        const r = 60 + i * 46;
        return <ellipse key={i} cx={860 + i * 4} cy={300 - i * 3} rx={r * 1.35} ry={r} fill="none" stroke="currentColor" strokeWidth={1} opacity={0.5 - i * 0.03} transform={`rotate(${-12 + i} 860 300)`} />;
      })}
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={`b${i}`} cx={180} cy={640} rx={50 + i * 40} ry={36 + i * 30} fill="none" stroke="currentColor" strokeWidth={1} opacity={0.35 - i * 0.03} />
      ))}
    </svg>
  );
}

function Stop({ s, i, progress }: { s: (typeof STOPS)[number]; i: number; progress: MotionValue<number> }) {
  const at = i / (STOPS.length - 1);
  const on = useTransform(progress, [Math.max(0, at - 0.06), at + 0.02], [0, 1]);
  const r = useTransform(on, [0, 1], [3, 7]);
  return (
    <g>
      <motion.circle cx={s.x} cy={s.y} r={r} fill="var(--color-nv-signal)" style={{ opacity: useTransform(on, [0, 1], [0.25, 1]) }} />
      <motion.circle cx={s.x} cy={s.y} r={16} fill="none" stroke="var(--color-nv-signal)" style={{ opacity: useTransform(on, [0, 1], [0, 0.5]) }} />
      <motion.g style={{ opacity: useTransform(on, [0, 1], [0.35, 1]) }}>
        <text x={s.x} y={s.y + (s.y > 160 ? 40 : -30)} textAnchor="middle" className="fill-current" style={{ font: '500 15px var(--font-sans)' }}>
          {s.label}
        </text>
        <text x={s.x} y={s.y + (s.y > 160 ? 60 : -12)} textAnchor="middle" className="fill-current" style={{ font: '400 10.5px var(--font-mono)', letterSpacing: '0.08em', opacity: 0.55, textTransform: 'uppercase' }}>
          {s.sub}
        </text>
      </motion.g>
    </g>
  );
}

export function NagarvaaniChapter() {
  const traceRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: traceRef, offset: ['start 80%', 'end 40%'] });

  return (
    <ThemeZone theme="nagarvaani" aria-labelledby="ch-nagarvaani" className="relative overflow-hidden py-[14vh]">
      <Contours className="pointer-events-none absolute inset-0 h-full w-full text-[var(--color-nv-line)]" />
      {/* ward grid ticks */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.35]" style={{ backgroundImage: 'linear-gradient(var(--color-nv-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-nv-line) 1px, transparent 1px)', backgroundSize: '120px 120px', maskImage: 'radial-gradient(ellipse at 70% 30%, black, transparent 70%)' }} />

      <div className="px-gutter relative grid grid-cols-12 gap-x-4 gap-y-10">
        <div className="col-span-12 lg:col-span-8">
          <div className="t-label mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[var(--color-nv-signal)]">{p.index}</span>
            <span className="opacity-70">{p.domain}</span>
            <span className="rounded-full border border-current/25 px-2.5 py-0.5 opacity-70">Team build · Code-Scavengers, IIIT Nagpur</span>
          </div>
          <RevealText id="ch-nagarvaani" as="h3" className="text-[clamp(2.9rem,7.2vw,8rem)] leading-[0.9] font-medium tracking-[-0.05em]" text="A grievance, traced / from *ward to office.*" emClassName="t-serif italic text-[var(--color-nv-cyan)]" />
        </div>
        <FadeIn className="col-span-12 self-end md:col-span-6 lg:col-span-4" delay={0.2}>
          <p className="t-body opacity-75">
            Complaints reach a city through many doors and then disappear into desks. NagarVaani gives each one an owner, a clock and a trail, and gives each level of administration the view it needs: a district queue, a department inbox, an executive picture of where things are stuck.
          </p>
        </FadeIn>
      </div>

      {/* The trace */}
      <div ref={traceRef} className="px-gutter relative mt-[8vh]">
        <div className="overflow-x-auto pb-2 [scrollbar-width:none]">
          <svg viewBox="0 0 960 320" className="min-w-[760px] w-full" role="img" aria-label="A grievance moves from citizen, to ward, to the district queue where the SLA clock starts, to a department officer, and breaches surface on the executive view.">
            <path d={PATH} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={1.5} strokeDasharray="3 6" />
            <motion.path d={PATH} fill="none" stroke="var(--color-nv-signal)" strokeWidth={2} style={{ pathLength: scrollYProgress }} />
            {STOPS.map((s, i) => (
              <Stop key={s.label} s={s} i={i} progress={scrollYProgress} />
            ))}
          </svg>
        </div>
      </div>

      <div className="px-gutter relative mt-[8vh] grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 lg:col-span-8">
          <ClipReveal from="left">
            <BrowserFrame url="nagarvaani · demo · Grievance overview" tone="dark">
              <Shot name="nagarvaani/nv-overview" alt="NagarVaani executive dashboard: grievance volume, pending triage, escalations and SLA breach rate, on sample data" sizes="(min-width: 1024px) 62vw, 100vw" />
            </BrowserFrame>
          </ClipReveal>
        </div>
        <div className="col-span-12 flex flex-col justify-between gap-8 lg:col-span-4">
          <ClipReveal from="bottom" delay={0.2}>
            <BrowserFrame url="Knowledge graph" tone="dark">
              <Shot name="nagarvaani/nv-graph" alt="Force-directed knowledge graph linking office, districts, wards, officers and complaints" sizes="(min-width: 1024px) 30vw, 100vw" />
            </BrowserFrame>
          </ClipReveal>
          <FadeIn className="space-y-5">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
              {p.facts.map((f) => (
                <div key={f.k} className="border-t hairline pt-3">
                  <dt className="t-label mb-1 opacity-55">{f.k}</dt>
                  <dd className="text-[0.98rem] leading-snug">{f.v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
              <TLink href="/work/nagarvaani/" transition={{ label: p.name, ...THEME_COLOR.nagarvaani }} className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-nv-signal)] py-3 pr-4 pl-5 text-[0.95rem] font-medium text-[#1b0d05]">
                Read the case study <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
              </TLink>
              <a href={p.links[0].url} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5 py-3 text-[0.95rem]">
                Open the demo <Arrow dir="up-right" className="opacity-60" />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </ThemeZone>
  );
}
