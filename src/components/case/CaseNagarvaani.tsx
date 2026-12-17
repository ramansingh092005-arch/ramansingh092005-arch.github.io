import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, ClipReveal, BrowserFrame } from '@/components/ui/Media';
import { Contours } from '@/components/home/chapters/NagarvaaniChapter';
import { SectionHead, MetaTable, PinnedGallery, Decisions, CaseArchitecture, ScreenshotNote, NextProject, Prose, type GalleryItem } from './Shared';

const p = getProject('nagarvaani')!;

const ROLES = [
  { tier: 'State', who: 'Chief Minister’s office', views: ['Overview', 'Knowledge graph', 'District rankings', 'Analytics', 'Policy suggestions', 'Monthly report'] },
  { tier: 'District', who: 'District collector', views: ['District view', 'Scorecard', 'Pendency monitor', 'Sub-division load', 'Officer assignment', 'Direct messages'] },
  { tier: 'Department', who: 'Nodal officer', views: ['Complaint queue', 'SLA countdown', 'Interim reply', 'Batch resolution', 'Cross-department ticket', 'Escalation'] },
  { tier: 'Citizen', who: 'Resident', views: ['File a complaint', 'Track status', 'Document locker', 'Video call with an officer', 'Rate the resolution', 'Appeal a poor rating'] },
];

const GALLERY: GalleryItem[] = [
  { name: 'nagarvaani/nv-overview', title: 'State overview', caption: 'Complaint volume, pendency and resolution across districts at a glance.', kind: 'desktop', url: 'Overview' },
  { name: 'nagarvaani/nv-graph', title: 'Knowledge graph', caption: 'Complaints linked by place, department and cause, to show what one fix would resolve.', kind: 'desktop', url: 'Knowledge Graph' },
  { name: 'nagarvaani/nv-rankings', title: 'District rankings', caption: 'Districts compared on resolution time and citizen ratings.', kind: 'desktop', url: 'Rankings' },
  { name: 'nagarvaani/nv-analytics', title: 'Analytics', caption: 'Trends by category and department over time.', kind: 'desktop', url: 'Analytics' },
  { name: 'nagarvaani/nv-suggestions', title: 'Suggestions', caption: 'Rule-based recommendations from recurring complaint clusters.', kind: 'desktop', url: 'Suggestions' },
  { name: 'nagarvaani/nv-dm', title: 'District view', caption: 'A collector’s workload: what is pending, with whom, and for how long.', kind: 'desktop', url: 'District' },
  { name: 'nagarvaani/nv-dept', title: 'Department desk', caption: 'A nodal officer’s queue with SLA timers and escalation.', kind: 'desktop', url: 'Department' },
  { name: 'nagarvaani/nv-complaints', title: 'Complaints', caption: 'Each complaint with its category, location, owner and history.', kind: 'desktop', url: 'Complaints' },
];

const DECISIONS = [
  {
    title: 'Video calls go peer to peer.',
    why: 'Citizen–officer calls use WebRTC directly between browsers; the server only relays the handshake over Socket.IO, so no call media passes through or is stored on it.',
    cost: 'Calls through strict networks need a TURN relay, which the prototype does not configure.',
  },
  {
    title: 'One managed database for the citizen side.',
    why: 'The Express server keeps complaints, users and documents in Supabase (Postgres), so auth, storage and SQL come from one service a student team can run.',
    cost: 'The schema lives in the hosted project, not in the repository, so a fresh deployment needs it exported first.',
  },
  {
    title: 'A WhatsApp bot that degrades gracefully.',
    why: 'Complaints can arrive by WhatsApp through a FastAPI service that classifies intent with a transformer model and falls back to keyword rules when the model is unavailable.',
    cost: 'Two classification paths to keep in agreement.',
  },
  {
    title: 'Suggestions are rules, not a model.',
    why: 'Policy suggestions come from explicit rules over complaint clusters, so an officer can see exactly why each one appears.',
    cost: 'Less clever, by design.',
  },
];

const REAL = [
  { what: 'CM, district and department dashboards', state: 'In the demo', note: 'Running on a bundled sample-data layer' },
  { what: 'Citizen portal, complaints, documents', state: 'Needs the backend', note: 'Express + Supabase; not deployed' },
  { what: 'Officer video calls', state: 'Needs the backend', note: 'Socket.IO signalling server; off in the demo' },
  { what: 'WhatsApp intake bot', state: 'Needs the backend', note: 'FastAPI service; not deployed' },
  { what: 'Use by any government office', state: 'None', note: 'A hackathon prototype, not a government service' },
];

const tone: Record<string, string> = {
  'In the demo': 'bg-[var(--color-nv-signal)] text-[#0b1220]',
  'Needs the backend': 'border border-current opacity-80',
  None: 'opacity-55 line-through decoration-1',
};

export function CaseNagarvaani() {
  const demo = p.links.find((l) => l.url.includes('github.io'));
  const repo = p.links.find((l) => l.url.includes('github.com'));
  return (
    <article aria-labelledby="case-title">
      <header className="relative overflow-hidden pt-[calc(var(--nav-h)+6vh)]">
        <Contours className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]" />
        <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--page-line)_1px,transparent_1px),linear-gradient(90deg,var(--page-line)_1px,transparent_1px)] [background-size:calc(100%/12)_8rem] opacity-60" />
        <div className="px-gutter relative">
          <div className="t-label flex flex-wrap justify-between gap-3">
            <span>{p.index} · {p.domain}</span>
            <span className="opacity-70">21.1458° N · 79.0882° E · Nagpur</span>
          </div>
          <div className="mt-[9vh] grid grid-cols-12 gap-x-4 gap-y-8">
            <div className="col-span-12">
              <p className="t-serif mb-3 text-[clamp(1.4rem,2.4vw,2.2rem)] italic text-[var(--color-nv-signal)]">{p.devanagari}</p>
              <RevealText id="case-title" as="h1" className="text-[clamp(2.4rem,13.2vw,14rem)] leading-[0.84] font-medium tracking-[-0.06em] uppercase" text={p.name} breaks={false} />
            </div>
            <FadeIn className="col-span-12 md:col-span-6" delay={0.3}>
              <p className="t-lede">{p.oneLiner}</p>
            </FadeIn>
            <FadeIn className="col-span-12 md:col-span-4 md:col-start-9" delay={0.4}>
              <p className="border-l-2 border-[var(--color-nv-signal)] pl-4 text-[0.95rem] opacity-80">Built by team Code-Scavengers at IIIT Nagpur. The public demo is a front-end prototype on sample data. It is not a government service.</p>
            </FadeIn>
          </div>
          <FadeIn className="mt-[7vh] pb-[6vh]" delay={0.45}><MetaTable p={p} /></FadeIn>
        </div>
      </header>

      <div className="px-gutter">
        <ClipReveal from="bottom">
          <BrowserFrame url="NagarVaani · CM dashboard · sample data" tone="dark">
            <Shot name="nagarvaani/nv-overview" alt="NagarVaani state overview dashboard showing sample complaint data" sizes="100vw" priority />
          </BrowserFrame>
        </ClipReveal>
      </div>
      <ScreenshotNote text={p.screenshotNote} />

      <section className="px-gutter py-[16vh]" aria-labelledby="nv-problem">
        <SectionHead id="nv-problem" label="A · The problem" title="Complaints go in. *Nobody can see where they went.*" />
        <div className="mt-14 grid grid-cols-12 gap-x-4">
          <Prose className="col-span-12 md:col-span-6 md:col-start-4">
            <p>A grievance passes from a citizen to a department, a district office and sometimes the state, and at each step it gets harder to tell who holds it, how long it has waited, and whether it is one of a hundred with the same cause.</p>
            <p>NagarVaani models that chain explicitly: one record per complaint, owned at every moment by a named office, with a clock running, and a view for each level of government that answers the question that level is accountable for.</p>
          </Prose>
        </div>
      </section>

      <section className="px-gutter pb-[16vh]" aria-labelledby="nv-roles">
        <SectionHead id="nv-roles" label="B · Information architecture" title="Four levels. *Four questions.*" lede="Each role sees the same complaints, cut to what it is accountable for. The labels are the prototype’s own views." />
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-left">
            <caption className="sr-only">Views available to each role in the NagarVaani prototype</caption>
            <thead>
              <tr className="t-label border-b hairline">
                {ROLES.map((r) => (
                  <th key={r.tier} scope="col" className="w-1/4 py-4 pr-4 align-bottom font-normal">
                    <span className="text-[var(--color-nv-signal)]">{r.tier}</span>
                    <span className="mt-1 block normal-case tracking-[0.02em] opacity-70">{r.who}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROLES[0].views.map((_, row) => (
                <tr key={row} className="border-b hairline">
                  {ROLES.map((r) => (
                    <td key={r.tier} className="py-3 pr-4 text-[0.98rem]">{r.views[row]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="nv-views" className="pb-[10vh]">
        <div className="px-gutter mb-10"><SectionHead id="nv-views" label="C · The views" title="From the state *down to a desk.*" /></div>
        <PinnedGallery items={GALLERY} tone="dark" label="NagarVaani dashboards" />
      </section>

      <section className="px-gutter py-[14vh]" aria-labelledby="nv-decisions">
        <SectionHead id="nv-decisions" label="D · Engineering" title="Choices a small team *could run.*" />
        <div className="mt-14"><Decisions items={DECISIONS} /></div>
      </section>

      <CaseArchitecture slug="nagarvaani" label="E · Architecture" />

      <section className="px-gutter py-[14vh]" aria-labelledby="nv-real">
        <SectionHead id="nv-real" label="F · What is real" title="Prototype, *labelled as one.*" />
        <ul className="mt-14 border-t hairline">
          {REAL.map((r, i) => (
            <FadeIn as="li" key={r.what} delay={i * 0.05} className="grid grid-cols-12 items-baseline gap-x-4 gap-y-2 border-b hairline py-5">
              <span className="col-span-12 text-[1.15rem] md:col-span-5">{r.what}</span>
              <span className="col-span-12 md:col-span-3"><span className={`t-label inline-block rounded-sm px-2 py-1 ${tone[r.state]}`}>{r.state}</span></span>
              <span className="col-span-12 text-[0.95rem] opacity-70 md:col-span-4">{r.note}</span>
            </FadeIn>
          ))}
        </ul>
        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-8">
          <Prose className="col-span-12 md:col-span-6">
            <p>For the public demo, the CM dashboard was built from a branch of my fork with a few changes: a CSS build fix, a base path for GitHub Pages, the live-sync socket turned off without a server, and every official emblem, name and claim removed or replaced by a “Prototype · sample data” label.</p>
          </Prose>
          <div className="col-span-12 flex flex-col gap-3 md:col-span-5 md:col-start-8">
            {demo && (
              <a href={demo.url} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="Open" className="group flex items-center justify-between border-b hairline py-4 text-[1.2rem]">
                Open the prototype <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            )}
            {repo && (
              <a href={repo.url} target="_blank" rel="noreferrer" data-cursor="link" className="group flex items-center justify-between border-b hairline py-4 text-[1.2rem]">
                Team repository <span className="transition-transform group-hover:translate-x-1">↗</span>
              </a>
            )}
            <a href="https://github.com/ramansingh092005-arch/NagarVaani_Web/blob/prototype-demo/DEPLOY_DEMO.md" target="_blank" rel="noreferrer" data-cursor="link" className="group flex items-center justify-between border-b hairline py-4 text-[1.2rem]">
              What was changed for the demo <span className="transition-transform group-hover:translate-x-1">↗</span>
            </a>
          </div>
        </div>
      </section>

      <NextProject slug="nagarvaani" />
    </article>
  );
}
