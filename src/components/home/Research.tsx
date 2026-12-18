import { publications, researchThreads, type Publication } from '@/content/publications';
import { site } from '@/content/site';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { ThemeZone, Arrow } from '@/components/ui/Interactive';

const STATUS: Record<Publication['status'], string> = {
  published: 'Published',
  accepted: 'Accepted',
  'under-review': 'Under review',
  preprint: 'Preprint',
};

function Paper({ p, n }: { p: Publication; n: number }) {
  const links = [...(p.doi ? [{ label: `DOI ${p.doi}`, url: `https://doi.org/${p.doi}` }] : []), ...(p.links ?? [])];
  return (
    <article className="relative grid grid-cols-12 gap-x-4 gap-y-6 border-t hairline py-10" aria-labelledby={`pub-${p.id}`}>
      <div className="col-span-12 flex items-start justify-between md:col-span-2 md:flex-col md:gap-6">
        <span className="t-label opacity-45">P.{String(n).padStart(2, '0')}</span>
        <span className="t-label inline-block -rotate-3 border border-current px-2.5 py-1 text-[var(--page-accent)]">{STATUS[p.status]}</span>
      </div>
      <div className="col-span-12 md:col-span-7">
        <p className="t-label mb-4 opacity-55">{[p.venue, p.year].filter(Boolean).join(' · ')}</p>
        <h3 id={`pub-${p.id}`} className="text-[clamp(1.6rem,2.6vw,2.6rem)] leading-[1.04] font-[540] tracking-[-0.03em] [font-stretch:84%]">{p.title}</h3>
        <p className="mt-4 text-[0.95rem] opacity-70">
          {p.authors.map((a, i) => (
            <span key={a}>
              {a === site.name ? <span className="underline decoration-[var(--page-accent)] decoration-1 underline-offset-4">{a}</span> : a}
              {i < p.authors.length - 1 ? (p.authors[i + 1] === 'et al.' ? ' ' : ', ') : ''}
            </span>
          ))}
        </p>
        {p.abstract && <p className="t-body mt-6 max-w-[62ch] opacity-80">{p.abstract}</p>}
        {p.note && <p className="t-label mt-6 opacity-50 normal-case tracking-[0.02em]">{p.note}</p>}
      </div>
      <div className="col-span-12 md:col-span-3">
        {p.highlights && (
          <ul className="space-y-3">
            {p.highlights.map((h) => (
              <li key={h} className="border-b hairline pb-3 text-[1.05rem] leading-snug">{h}</li>
            ))}
          </ul>
        )}
        <div className="mt-5 flex flex-wrap gap-2">
          {p.topics.map((t) => (
            <span key={t} className="t-label border hairline px-2.5 py-1 opacity-70">{t}</span>
          ))}
        </div>
        {links.length > 0 && (
          <ul className="mt-6 space-y-2">
            {links.map((l) => (
              <li key={l.url}>
                <a href={l.url} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5">
                  {l.label} <Arrow dir="up-right" className="opacity-60" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function Research() {
  return (
    <ThemeZone theme="default" id="research" aria-labelledby="research-title" className="px-gutter relative scroll-mt-[var(--nav-h)] py-[16vh]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <p className="t-label opacity-55"><span className="bracket">03</span>Research &amp; publications</p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <RevealText id="research-title" as="h2" className="t-h1 max-w-[15ch]" text="Applied research, / *measured honestly.*" />
          <FadeIn delay={0.15} className="t-lede mt-8 max-w-[48ch] opacity-75">
            <p>The product work raises questions the products can’t answer by themselves: when to trust a model, how to ground one in real data, how to tell signal from noise. This is where those questions go.</p>
          </FadeIn>
        </div>
      </div>

      <div className="mt-16">
        {publications.map((p, i) => (
          <Paper key={p.id} p={p} n={i + 1} />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-12 gap-x-4 gap-y-10 border-t hairline pt-10">
        <p className="t-label col-span-12 opacity-55 md:col-span-2">Threads</p>
        {researchThreads.map((t, i) => (
          <FadeIn key={t.title} delay={i * 0.1} className="col-span-12 sm:col-span-6 md:col-span-3">
            <h3 className="t-h3 mb-2">{t.title}</h3>
            <p className="t-label mb-4 opacity-50">{t.where}</p>
            <p className="t-body opacity-70">{t.body}</p>
          </FadeIn>
        ))}
      </div>
    </ThemeZone>
  );
}
