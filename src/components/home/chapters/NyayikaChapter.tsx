import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, ClipReveal, BrowserFrame, PhoneFrame } from '@/components/ui/Media';
import { ThemeZone, Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { THEME_COLOR } from '../Hero';

const p = getProject('nyayika')!;

const CLAUSES = [
  { n: '1.1', h: 'The problem', b: 'In the pilot office, the lawyer’s memory and personal phone were the system of record: pending work, client context, which file went where. Calls interrupted everything.' },
  { n: '1.2', h: 'The product', b: 'An advocate app for the firm and a separate client app, both on one API: cases and hearings, a document vault, tasks, invoices, messages, drafting templates and circle-rate valuation.' },
  { n: '1.3', h: 'The engineering', b: 'Session-bound tokens, firm and advocate data scoping, AES-256-GCM sealed documents, live updates by long-poll, and payments that apply exactly once.' },
];

export function NyayikaChapter() {
  return (
    <ThemeZone theme="nyayika" aria-labelledby="ch-nyayika" className="relative py-[14vh]">
      {/* Docket header */}
      <div className="px-gutter">
        <div className="t-label grid grid-cols-2 gap-y-2 border-y hairline py-3 md:grid-cols-4">
          <span>Matter {p.index} / {p.year}</span>
          <span className="text-right md:text-left">In re: the paper register</span>
          <span className="hidden md:block">{p.domain}</span>
          <span className="hidden items-center justify-end gap-2 md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" aria-hidden /> Live on Render
          </span>
        </div>
      </div>

      <div className="px-gutter mt-[8vh] grid grid-cols-12 gap-x-4">
        <div className="col-span-12 lg:col-span-9">
          <p className="t-serif mb-4 text-[1.4rem] italic text-[var(--color-ny-gold)]">{p.devanagari} · Nyayika</p>
          <RevealText id="ch-nyayika" as="h3" className="t-serif text-[clamp(2.9rem,7.6vw,8.5rem)] leading-[0.9] tracking-[-0.03em]" text="A practice, finally / *on the record.*" />
        </div>
      </div>

      <div className="px-gutter mt-[9vh] grid grid-cols-12 gap-x-4 gap-y-14">
        {/* Clauses */}
        <ol className="col-span-12 space-y-9 md:col-span-5 lg:col-span-4" aria-label="Nyayika in three clauses">
          {CLAUSES.map((c, i) => (
            <FadeIn as="li" key={c.n} delay={i * 0.1} className="grid grid-cols-[3.2rem_1fr] border-t hairline pt-4">
              <span className="t-label pt-1 text-[var(--color-ny-gold)]">§ {c.n}</span>
              <div>
                <h4 className="mb-2 text-[1.05rem] font-semibold tracking-[-0.01em]">{c.h}</h4>
                <p className="t-body opacity-75">{c.b}</p>
              </div>
            </FadeIn>
          ))}
          <FadeIn className="flex flex-wrap gap-x-6 gap-y-3 pt-4">
            <TLink href="/work/nyayika/" transition={{ label: p.name, ...THEME_COLOR.nyayika }} className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-ny-ink)] py-3 pr-4 pl-5 text-[0.95rem] text-[var(--color-ny-bg)]">
              Read the case study <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
            </TLink>
            {p.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5 py-3 text-[0.95rem]">
                {l.label} <Arrow dir="up-right" className="opacity-60" />
              </a>
            ))}
          </FadeIn>
        </ol>

        {/* Exhibits */}
        <div className="relative col-span-12 md:col-span-7 lg:col-span-8">
          <ClipReveal from="center" className="rounded-[10px]">
            <BrowserFrame url="nyayika-advocate · Dashboard">
              <Shot name="nyayika/ny-home" alt="Nyayika advocate dashboard: today’s schedule, items needing attention, money received and recent documents" sizes="(min-width: 768px) 60vw, 100vw" />
            </BrowserFrame>
          </ClipReveal>
          <div className="relative z-10 -mt-[22%] mr-[-2%] ml-auto w-[30%] max-w-[14rem] md:mr-[-3%]">
            <ClipReveal from="bottom" delay={0.25} parallax={4}>
              <PhoneFrame>
                <Shot name="nyayika/nyc-home" alt="Nyayika Client home on a phone: the client’s advocate, the next hearing and their cases" sizes="15rem" />
              </PhoneFrame>
            </ClipReveal>
          </div>
          <div className="t-label mt-5 flex justify-between gap-6 opacity-55">
            <span>Exhibit A: advocate dashboard · Exhibit B: client home</span>
            <span className="hidden sm:inline">Synthetic demo firm</span>
          </div>
        </div>
      </div>

      {/* Fact table */}
      <div className="px-gutter mt-[10vh]">
        <dl className="grid grid-cols-2 border-t hairline md:grid-cols-4">
          {p.facts.map((f) => (
            <div key={f.k} className="border-b hairline py-5 pr-4 md:border-r md:last:border-r-0 md:pl-4 md:first:pl-0">
              <dt className="t-label mb-2 opacity-55">{f.k}</dt>
              <dd className="text-[1.05rem] leading-snug">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </ThemeZone>
  );
}
