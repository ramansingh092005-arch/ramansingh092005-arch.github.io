'use client';

import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { systems, type ArchNode, type NodeKind } from '@/content/architecture';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { ThemeZone } from '@/components/ui/Interactive';
import { useMedia, usePrefersReducedMotion, cx } from '@/lib/hooks';

// One ink for every system on the home page: the diagram is an explanation in the site's own voice.
const ACCENT: Record<string, string> = { nyayika: 'var(--color-accent)', aaspaas: 'var(--color-accent)', nagarvaani: 'var(--color-accent)' };
const KIND_LABEL: Record<NodeKind, string> = { client: 'Client', service: 'Service', data: 'Data', external: 'External', off: 'Built · not live' };

/** Desktop uses the authored 1000×560 layout; phones rotate it into a tall 520×1000 layout so labels stay legible. */
function place(n: ArchNode, vertical: boolean) {
  if (!vertical) return { x: n.x, y: n.y };
  return { x: n.v[0], y: n.v[1] };
}

export function ArchExplorer({ only }: { only?: string }) {
  const list = only ? systems.filter((x) => x.slug === only) : systems;
  const [sysIdx, setSysIdx] = useState(0);
  const [flowIdx, setFlowIdx] = useState(0);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const vertical = useMedia('(max-width: 767px)');
  const reduced = usePrefersReducedMotion();

  const sys = list[sysIdx];
  const flow = sys.flows[flowIdx];
  const accent = only ? 'var(--page-accent)' : ACCENT[sys.slug];
  const W = vertical ? 520 : 1000;
  const H = vertical ? 890 : 560;

  const nodes = Object.fromEntries(sys.nodes.map((n) => [n.id, { ...n, ...place(n, vertical) }]));
  const seen = new Map<string, { a: string; b: string }>();
  for (const f of sys.flows) for (const s of f.steps) {
    if (s.from === s.to) continue;
    const k = [s.from, s.to].sort().join('|');
    if (!seen.has(k)) seen.set(k, { a: s.from, b: s.to });
  }
  const edges = [...seen.values()];

  // Autoplay through the steps.
  useEffect(() => {
    if (!playing) return;
    if (step >= flow.steps.length - 1) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- stop at the final step
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), step < 0 ? 200 : 2600);
    return () => clearTimeout(t);
  }, [playing, step, flow.steps.length]);

  const choose = (i: number) => {
    setSysIdx(i);
    setFlowIdx(0);
    setStep(-1);
    setPlaying(false);
    setSelected(null);
  };
  const chooseFlow = (i: number) => {
    setFlowIdx(i);
    setStep(-1);
    setSelected(null);
    setPlaying(true);
  };

  const cur = step >= 0 ? flow.steps[step] : null;
  const panelNode = selected ? nodes[selected] : null;
  const curve = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y;
    return `M${a.x} ${a.y} Q ${mx - dy * 0.12} ${my + dx * 0.12} ${b.x} ${b.y}`;
  };

  return (
    <div>
      {/* Controls */}
      <div className="mt-14 flex flex-col gap-6 border-t hairline pt-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="tablist" aria-label="System" className={cx('flex flex-wrap gap-2', only && 'hidden')}>
          {list.map((s, i) => (
            <button
              key={s.slug}
              role="tab"
              aria-selected={i === sysIdx}
              onClick={() => choose(i)}
              className={cx('relative border px-4 py-2 text-[0.95rem] transition-colors', i === sysIdx ? 'border-transparent text-[var(--page-bg)]' : 'hairline opacity-70 hover:opacity-100')}
            >
              {i === sysIdx && <motion.span layoutId="sys-pill" className="absolute inset-0" style={{ background: 'var(--page-fg)' }} transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className="relative">{s.name}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" aria-label="Flow">
          {sys.flows.map((f, i) => (
            <button key={f.id} onClick={() => chooseFlow(i)} aria-pressed={i === flowIdx} className={cx('t-label border px-3 py-2 transition-colors', i === flowIdx ? 'border-current' : 'hairline opacity-55 hover:opacity-100')}>
              {f.title}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-8 max-w-[44ch] text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.2] tracking-[-0.02em] [font-stretch:86%]"><span className="pen">“</span>{sys.thesis}<span className="pen">”</span></p>

      <div className="mt-8 grid grid-cols-12 gap-x-6 gap-y-8">
        {/* Diagram */}
        <div className="relative col-span-12 border hairline bg-[color-mix(in_oklab,var(--page-fg)_2.5%,transparent)] lg:col-span-8">
          <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(color-mix(in oklab, var(--page-fg) 22%, transparent) 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
          <svg viewBox={`0 0 ${W} ${H}`} className="relative block h-auto w-full" role="group" aria-label={`${sys.name} architecture diagram`}>
            {edges.map((e) => {
              const a = nodes[e.a], b = nodes[e.b];
              const active = cur && ((cur.from === e.a && cur.to === e.b) || (cur.from === e.b && cur.to === e.a));
              return (
                <path key={`${e.a}-${e.b}`} d={curve(a, b)} fill="none" stroke={active ? accent : 'currentColor'} strokeOpacity={active ? 1 : 0.18} strokeWidth={active ? 2 : 1} strokeDasharray={active ? undefined : '3 5'} style={{ transition: 'stroke-opacity .4s, stroke .4s' }} />
              );
            })}
            {/* travelling packet for the current step */}
            {cur && cur.from !== cur.to && !reduced && (
              <motion.circle key={`${sysIdx}-${flowIdx}-${step}`} r={5} fill={accent} initial={{ offsetDistance: '0%' }} animate={{ offsetDistance: '100%' }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }} style={{ offsetPath: `path('${curve(nodes[cur.from], nodes[cur.to])}')` }} />
            )}
            {Object.values(nodes).map((n) => {
              const involved = cur && (cur.from === n.id || cur.to === n.id);
              const isSel = selected === n.id;
              const w = vertical ? 228 : 182, h = 62;
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x - w / 2} ${n.y - h / 2})`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${n.label}: ${n.sub}`}
                  aria-pressed={isSel}
                  onClick={() => setSelected(isSel ? null : n.id)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setSelected(isSel ? null : n.id))}
                  className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--page-accent)]"
                >
                  <rect width={w} height={h} rx={n.kind === 'data' ? 31 : 8} fill="var(--page-bg)" stroke={involved || isSel ? accent : 'currentColor'} strokeOpacity={involved || isSel ? 1 : 0.28} strokeWidth={involved || isSel ? 1.6 : 1} strokeDasharray={n.kind === 'off' || n.kind === 'external' ? '4 4' : undefined} style={{ transition: 'stroke .3s, stroke-opacity .3s' }} />
                  {involved && <rect width={w} height={h} rx={n.kind === 'data' ? 31 : 8} fill={accent} opacity={0.1} />}
                  <text x={16} y={27} className="fill-current" style={{ font: `500 ${vertical ? 17 : 15.5}px var(--font-sans)`, letterSpacing: '-0.01em' }}>{n.label}</text>
                  <text x={16} y={46} className="fill-current" style={{ font: `400 ${vertical ? 11.5 : 10.5}px var(--font-mono)`, opacity: 0.55, letterSpacing: '0.04em' }}>{n.sub}</text>
                </g>
              );
            })}
          </svg>
          <div className="t-label flex flex-wrap gap-x-5 gap-y-1 border-t hairline px-4 py-3 opacity-55">
            <span>▭ service / client</span>
            <span>◯ data</span>
            <span>┄ external or not yet live</span>
          </div>
        </div>

        {/* Narration panel */}
        <div className="col-span-12 flex flex-col lg:col-span-4">
          <div className="flex items-center justify-between border-b hairline pb-3">
            <span className="t-label opacity-55">{panelNode ? KIND_LABEL[panelNode.kind] : flow.title}</span>
            <span className="t-label tabular-nums opacity-55">{panelNode ? '' : `${Math.max(step + 1, 0)} / ${flow.steps.length}`}</span>
          </div>
          <div className="min-h-[13rem] flex-1 py-6" aria-live="polite">
            <AnimatePresence mode="wait">
              {panelNode ? (
                <motion.div key={`n-${panelNode.id}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                  <h3 className="t-h3 mb-1">{panelNode.label}</h3>
                  <p className="t-label mb-5 opacity-55">{panelNode.sub}</p>
                  <p className="t-body opacity-80">{panelNode.detail}</p>
                  <button onClick={() => setSelected(null)} className="t-label link-draw mt-6 opacity-70">Back to the flow</button>
                </motion.div>
              ) : cur ? (
                <motion.div key={`s-${step}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
                  <p className="t-label mb-4" style={{ color: accent }}>
                    {nodes[cur.from].label} → {nodes[cur.to].label}
                  </p>
                  <p className="t-lede">{cur.text}</p>
                </motion.div>
              ) : (
                <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="t-lede opacity-70">Press play to follow “{flow.title.toLowerCase()}” through the system.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="flex items-center gap-2 border-t hairline pt-4">
            <button onClick={() => { setSelected(null); setStep((s) => Math.max(s - 1, 0)); setPlaying(false); }} disabled={step <= 0} className="grid h-11 w-11 place-items-center border hairline transition-opacity disabled:opacity-30" aria-label="Previous step">←</button>
            <button
              onClick={() => {
                setSelected(null);
                if (playing) setPlaying(false);
                else {
                  if (step >= flow.steps.length - 1) setStep(-1);
                  setPlaying(true);
                }
              }}
              className="flex h-11 flex-1 items-center justify-center gap-2 text-[0.95rem] font-medium text-[var(--page-bg)]"
              style={{ background: accent }}
            >
              {playing ? 'Pause' : step >= flow.steps.length - 1 ? 'Replay' : step >= 0 ? 'Resume' : 'Play flow'}
            </button>
            <button onClick={() => { setSelected(null); setStep((s) => Math.min(s + 1, flow.steps.length - 1)); setPlaying(false); }} disabled={step >= flow.steps.length - 1} className="grid h-11 w-11 place-items-center border hairline transition-opacity disabled:opacity-30" aria-label="Next step">→</button>
          </div>
          <ol className="mt-6 space-y-1" aria-label="Steps">
            {flow.steps.map((s, i) => (
              <li key={i}>
                <button onClick={() => { setSelected(null); setStep(i); setPlaying(false); }} aria-current={i === step ? 'step' : undefined} className={cx('grid w-full grid-cols-[1.6rem_1fr] gap-2 py-1.5 text-left text-[0.86rem] transition-opacity', i === step ? 'opacity-100' : 'opacity-45 hover:opacity-80')}>
                  <span className="t-label pt-0.5 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span>{nodes[s.from].label} → {nodes[s.to].label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

export function Systems() {
  return (
    <ThemeZone theme="default" id="systems" aria-labelledby="systems-title" className="px-gutter relative scroll-mt-[var(--nav-h)] py-[16vh]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <p className="t-label opacity-55"><span className="bracket">02</span>Systems</p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <RevealText id="systems-title" as="h2" className="t-h1 max-w-[16ch]" text="How they’re *built*, / one request at a time." />
          <FadeIn delay={0.15} className="t-lede mt-8 max-w-[44ch] opacity-75">
            <p>Pick a system and a flow, then press play or step through it. Click any box for what it does and why.</p>
          </FadeIn>
        </div>
      </div>

      <ArchExplorer />
    </ThemeZone>
  );
}
