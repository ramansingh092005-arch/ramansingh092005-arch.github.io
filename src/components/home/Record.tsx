import { experience, recognition, positions, education, toolkit, type RecordRow } from '@/content/record';
import { otherWork } from '@/content/projects';
import { ratings } from '@/content/site';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, ClipReveal } from '@/components/ui/Media';
import images from '@/content/images.json';

const ratioOf = (name: string) => (images as Record<string, { ratio: number }>)[name]?.ratio ?? 1;
import { ThemeZone, Arrow } from '@/components/ui/Interactive';

function Group({ title, rows }: { title: string; rows: RecordRow[] }) {
  return (
    <div className="grid grid-cols-12 gap-x-4 border-t hairline">
      <h3 className="t-label col-span-12 pt-5 pb-2 opacity-55 md:col-span-2 md:py-5">{title}</h3>
      <ul className="col-span-12 md:col-span-10">
        {rows.map((r, i) => (
          <FadeIn as="li" key={r.what + r.where} delay={i * 0.05} className="group grid grid-cols-12 gap-x-4 border-b hairline py-5 last:border-b-0 md:py-6">
            <span className="t-label col-span-3 pt-1.5 tabular-nums opacity-55 md:col-span-2">{r.when}</span>
            <div className="col-span-9 md:col-span-4">
              <p className="text-[1.2rem] leading-tight font-medium tracking-[-0.015em] transition-transform duration-500 group-hover:translate-x-1">{r.what}</p>
              <p className="mt-1 text-[0.95rem] opacity-60">{r.where}</p>
            </div>
            {r.detail && <p className="t-body col-span-9 col-start-4 mt-2 opacity-70 md:col-span-6 md:col-start-auto md:mt-0">{r.detail}</p>}
          </FadeIn>
        ))}
      </ul>
    </div>
  );
}

type Photo = { name: string; alt: string };

/** A row of photos at one shared height (each takes width in proportion to its aspect ratio). On phones the first photo gets its own line. */
function PhotoRow({ photos, caption }: { photos: Photo[]; caption: string }) {
  return (
    <figure className="grid grid-cols-12 gap-x-4 pt-2 pb-10">
      <div className="col-span-12 flex flex-wrap gap-3 md:col-span-8 md:col-start-3 md:flex-nowrap">
        {photos.map((ph, i) => (
          <ClipReveal key={ph.name} delay={i * 0.1} className={i === 0 ? 'basis-full md:basis-0' : 'basis-0'} style={{ flexGrow: ratioOf(ph.name) }}>
            <div className="overflow-hidden rounded-[10px]" style={{ aspectRatio: ratioOf(ph.name) }}>
              <Shot name={ph.name} alt={ph.alt} sizes="(min-width: 768px) 30vw, 60vw" className="h-full object-cover" />
            </div>
          </ClipReveal>
        ))}
      </div>
      <figcaption className="t-label col-span-12 mt-4 opacity-55 md:col-span-8 md:col-start-3">{caption}</figcaption>
    </figure>
  );
}

export function Record() {
  return (
    <ThemeZone theme="default" id="record" aria-labelledby="record-title" className="px-gutter relative scroll-mt-[var(--nav-h)] py-[16vh]">
      <div className="grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 md:col-span-3">
          <p className="t-label opacity-55"><span className="bracket">04</span> Record</p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <RevealText id="record-title" as="h2" className="t-h1" text="The record, / *in brief.*" />
        </div>
      </div>

      <div className="mt-16 space-y-0">
        <Group title="Experience" rows={experience} />
        <PhotoRow
          caption="WorldQuant BRAIN · Gold Level certificate, welcome kit and selection as Quant Researcher"
          photos={[
            { name: 'worldquant/wq-gold-certificate', alt: 'WorldQuant BRAIN certificate of accomplishment awarded to Utkarsh Singh for reaching Gold Level in the WorldQuant Challenge' },
            { name: 'worldquant/wq-kit', alt: 'WorldQuant BRAIN welcome kit: backpack, notebook, umbrella, flask and a welcome card' },
            { name: 'worldquant/wq-selection-email', alt: 'Email from WorldQuant BRAIN informing Utkarsh Singh of selection as a Quant Researcher' },
          ]}
        />
        <Group title="Recognition" rows={recognition} />
        <figure className="grid grid-cols-12 gap-x-4 pt-2 pb-10">
          <div className="col-span-12 grid grid-cols-3 gap-3 md:col-span-8 md:col-start-3">
            <ClipReveal className="col-span-2">
              <div className="aspect-[4/3] overflow-hidden rounded-[10px]">
                <Shot name="recognition/team-banner" alt="Six members of team Code-Scavengers holding a banner that reads: Code-Scavengers, Digital Democracy, IIIT Nagpur" sizes="(min-width: 768px) 44vw, 66vw" className="h-full object-cover object-[42%_50%]" />
              </div>
            </ClipReveal>
            <ClipReveal className="relative col-span-1" delay={0.12}>
              <div className="absolute inset-0 overflow-hidden rounded-[10px]">
                <Shot name="recognition/team-venue" alt="The same team of six outside the venue" sizes="(min-width: 768px) 22vw, 33vw" className="h-full object-cover object-[50%_72%]" />
              </div>
            </ClipReveal>
          </div>
          <figcaption className="t-label col-span-12 mt-4 opacity-55 md:col-span-8 md:col-start-3">Team Code-Scavengers, IIIT Nagpur · Digital Democracy track</figcaption>
        </figure>
        <Group title="Positions" rows={positions} />
      </div>

      {/* Also built */}
      <div className="mt-[10vh] grid grid-cols-12 gap-x-4 border-t hairline">
        <h3 className="t-label col-span-12 pt-5 pb-2 opacity-55 md:col-span-2 md:py-5">Also built</h3>
        <ul className="col-span-12 grid gap-x-8 md:col-span-10 md:grid-cols-2">
          {otherWork.map((w, i) => {
            const body = (
              <>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[1.45rem] leading-none font-medium tracking-[-0.03em]">{w.name}</span>
                  <span className="t-label opacity-45">{w.year}</span>
                </div>
                <p className="t-label mt-3 opacity-55">{w.tag}</p>
                <p className="t-body mt-3 opacity-70">{w.line}</p>
                {w.url && (
                  <span className="t-label mt-4 inline-flex items-center gap-1.5 opacity-80">
                    Source <Arrow dir="up-right" />
                  </span>
                )}
              </>
            );
            return (
              <FadeIn as="li" key={w.name} delay={(i % 2) * 0.08} className="border-b hairline py-6">
                {w.url ? (
                  <a href={w.url} target="_blank" rel="noreferrer" className="group block">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </FadeIn>
            );
          })}
        </ul>
      </div>

      {/* Education · CP · toolkit */}
      <div className="mt-[10vh] grid grid-cols-12 gap-x-4 gap-y-12 border-t hairline pt-8">
        <FadeIn className="col-span-12 md:col-span-5">
          <h3 className="t-label mb-6 opacity-55">Education</h3>
          <p className="t-h3">{education.institute}</p>
          <p className="mt-2 opacity-70">{education.degree} · {education.years}</p>
          <div className="mt-8 flex items-end gap-8">
            <div>
              <p className="t-label mb-1 opacity-50">CGPA</p>
              <p className="text-[3.2rem] leading-none font-medium tracking-[-0.05em] tabular-nums">{education.cgpa}</p>
            </div>
            <p className="max-w-[18ch] pb-1 text-[0.95rem] opacity-65">{education.note}</p>
          </div>
          <p className="t-label mt-8 leading-relaxed opacity-50 normal-case tracking-[0.02em]">{education.courses.join(' · ')}</p>
        </FadeIn>
        <FadeIn className="col-span-12 sm:col-span-6 md:col-span-3" delay={0.1}>
          <h3 className="t-label mb-6 opacity-55">Competitive programming</h3>
          <ul className="space-y-4">
            {ratings.map((r) => {
              const inner = (
                <>
                  <span className="opacity-70">{r.platform}</span>
                  <span className="text-right">
                    <span className="text-[1.35rem] font-medium tracking-[-0.03em] tabular-nums">{r.value}</span>
                    <span className="t-label ml-2 opacity-50">{r.detail}</span>
                  </span>
                </>
              );
              return (
                <li key={r.platform} className="border-b hairline pb-3">
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noreferrer" className="flex items-baseline justify-between">{inner}</a>
                  ) : (
                    <div className="flex items-baseline justify-between">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeIn>
        <FadeIn className="col-span-12 sm:col-span-6 md:col-span-4" delay={0.2}>
          <h3 className="t-label mb-6 opacity-55">Toolkit</h3>
          <dl className="space-y-4">
            {toolkit.map((t) => (
              <div key={t.group} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b hairline pb-3">
                <dt className="t-label pt-1 opacity-50">{t.group}</dt>
                <dd className="text-[0.98rem] leading-relaxed">{t.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </div>
    </ThemeZone>
  );
}
