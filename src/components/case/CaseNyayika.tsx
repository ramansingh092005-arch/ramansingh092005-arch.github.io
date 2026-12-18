import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, ClipReveal, BrowserFrame, PhoneFrame } from '@/components/ui/Media';
import { SectionHead, MetaTable, PinnedGallery, Decisions, CaseArchitecture, ScreenshotNote, NextProject, Prose, type GalleryItem } from './Shared';

const p = getProject('nyayika')!;

const MODULES: GalleryItem[] = [
  { name: 'nyayika/ny-clients', title: 'Clients', caption: 'Search by name, phone, client code, case or FIR number; next hearing and app-login status on every card.', kind: 'desktop', url: 'Clients' },
  { name: 'nyayika/ny-cases', title: 'Cases', caption: 'Filter by stage, from draft to closed, or by what is assigned to you. The next hearing date sits on each matter.', kind: 'desktop', url: 'Cases' },
  { name: 'nyayika/ny-case', title: 'Case details', caption: 'Overview, timeline, hearings and results, documents, tasks, and what has been shared with the client.', kind: 'desktop', url: 'Case Details' },
  { name: 'nyayika/ny-calendar', title: 'Calendar', caption: 'Hearings, appointments and task deadlines on one calendar, each with its own colour and filter.', kind: 'desktop', url: 'Calendar' },
  { name: 'nyayika/ny-documents', title: 'Documents', caption: 'Every file versioned, categorised from its contents and filed against the client; a review queue for what clients send.', kind: 'desktop', url: 'Documents' },
  { name: 'nyayika/ny-drafting', title: 'Legal drafting', caption: 'Templates for affidavits, notices, agreements and deeds. Blanks stay in [brackets]; nothing is filled in for you.', kind: 'desktop', url: 'Legal AI & Drafting' },
  { name: 'nyayika/ny-registry', title: 'Property & registry', caption: 'Valuation from the circle-rate books a firm uploads. If a rate or band is missing, it stops and says why.', kind: 'desktop', url: 'Property & Registry' },
  { name: 'nyayika/ny-payments', title: 'Payments', caption: 'Invoices, partial and offline payments, gateway confirmations and each advocate’s earnings.', kind: 'desktop', url: 'Payments' },
];

const DECISIONS = [
  {
    title: 'Documents live in PostgreSQL, sealed.',
    why: 'Every version is encrypted with AES-256-GCM and stored with the record it belongs to, so there is one thing to back up and access control is the database’s, not a bucket policy’s. Downloads fail closed if a file has been tampered with.',
    cost: 'A larger database, and an encryption key that must be backed up separately: without it, sealed files cannot be read even from a backup.',
  },
  {
    title: 'Live updates by long-poll, not WebSockets.',
    why: 'Events are rows in the notification table read with a (createdAt, id) cursor, so a reconnect never misses or repeats one, and it works the same across several API instances and on free hosting.',
    cost: 'A held-open request per open app. In a local test an advocate’s update appeared on the client’s open screen in about 0.3 s.',
  },
  {
    title: 'Sessions are checked on every request.',
    why: 'Access tokens last 15 minutes and are bound to a login session that is re-checked in the database, so sign-out, deactivation, a role change or a password change take effect at once.',
    cost: 'One extra lookup per request, which the load tests absorbed.',
  },
  {
    title: 'The valuation engine refuses to guess.',
    why: 'Property valuation uses only the circle-rate books a firm uploads and publishes. A missing road width, an ambiguous band, an unverified rate or a date outside the book’s period returns a blocked result with the reason.',
    cost: 'More “cannot calculate” answers. That is the point: a wrong valuation is worse than none.',
  },
  {
    title: 'A payment is applied exactly once.',
    why: 'Success is accepted only from a signed webhook (de-duplicated by event id, amount cross-checked) or a server-side status check, under row locks on the invoice.',
    cost: 'The gateway integration is built and tested against a mock; live keys are not configured yet, so offline payments are recorded by hand for now.',
  },
];

export function CaseNyayika() {
  return (
    <article aria-labelledby="case-title">
      {/* Hero */}
      <header className="px-gutter pt-[calc(var(--nav-h)+6vh)]">
        <div className="t-label grid grid-cols-2 gap-y-2 border-y hairline py-3 md:grid-cols-4">
          <span>Matter {p.index} / {p.year}</span>
          <span className="text-right md:text-left">In re: the paper register</span>
          <span className="hidden md:block">{p.domain}</span>
          <span className="hidden items-center justify-end gap-2 md:flex"><span className="mark" data-tone="live" aria-hidden />Live</span>
        </div>
        {/* The brief cover: how a matter actually travels through an Indian court, ruled and tied with red tape. */}
        <div className="relative mt-[6vh] border hairline">
          <span aria-hidden className="absolute -top-6 -bottom-6 right-[6%] w-2.5 bg-[var(--color-ny-gold)] md:right-[37%] md:w-3" />
          <div className="grid grid-cols-12 gap-x-4">
            <div className="col-span-12 px-5 pt-6 pb-10 md:col-span-9 md:px-8 md:pt-8 md:pb-14">
              <p className="t-serif text-[1.15rem] italic opacity-70">In the matter of</p>
              <div className="mt-[4vh] flex flex-wrap items-baseline gap-x-6 gap-y-2">
                <RevealText id="case-title" as="h1" className="t-serif text-[clamp(3.6rem,10vw,10.5rem)] leading-[0.86] tracking-[-0.035em]" text={p.name} breaks={false} />
                <span className="t-serif text-[clamp(1.4rem,2.4vw,2.2rem)] opacity-60" lang="hi">{p.devanagari}</span>
              </div>
              <FadeIn delay={0.3}>
                <p className="t-serif mt-[4vh] max-w-[26ch] text-[clamp(1.35rem,2vw,1.9rem)] leading-[1.15]">{p.oneLiner}</p>
              </FadeIn>
            </div>
          </div>
          <div className="t-label grid grid-cols-2 border-t hairline md:grid-cols-4">
            {['Advocate app', 'Client app', 'One API', 'English · हिंदी'].map((x, i) => (
              <span key={x} className={['hairline px-5 py-3 md:px-8', i % 2 && 'border-l', i === 2 && 'md:border-l', i > 1 && 'border-t md:border-t-0'].filter(Boolean).join(' ')}>{x}</span>
            ))}
          </div>
        </div>
        <FadeIn className="mt-[6vh]" delay={0.4}>
          <MetaTable p={p} />
        </FadeIn>
      </header>

      <div className="px-gutter mt-[8vh]">
        <ClipReveal from="center">
          <BrowserFrame url="nyayika-advocate.onrender.com · Dashboard">
            <Shot name="nyayika/ny-home" alt="Nyayika advocate dashboard with today’s schedule, items needing attention and money received" sizes="100vw" priority />
          </BrowserFrame>
        </ClipReveal>
      </div>
      <ScreenshotNote text={p.screenshotNote} />

      {/* §1 */}
      <section className="px-gutter py-[16vh]" aria-labelledby="ny-office">
        <SectionHead id="ny-office" label="§ 1 · The office" title="The system of record was *one person’s memory.*" />
        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10">
          <Prose className="col-span-12 md:col-span-5 md:col-start-4">
            <p>Nyayika started with a pilot law office, observed before anything was built. The lawyer carried most of the pending work and client context in their head. Calls came all day (reported at 50 to 100, though nobody had measured them) and interrupted everything. The munshi handled printing, pickups and visitors. Physical files went missing.</p>
            <p>None of that needs artificial intelligence. It needs <strong>one shared record</strong>: who the client is, what stage the matter is at, when the next hearing is, which document is where, who owes what, and what the client has been told.</p>
          </Prose>
          <FadeIn className="col-span-12 md:col-span-4" delay={0.15}>
            <blockquote className="border-l-2 border-[var(--color-ny-gold)] pl-6">
              <p className="t-serif text-[clamp(1.6rem,2.4vw,2.3rem)] leading-[1.1] italic">“The lawyer’s memory and personal phone are an operational bottleneck.”</p>
              <footer className="t-label mt-4 opacity-55">Pilot office discovery notes</footer>
            </blockquote>
          </FadeIn>
        </div>
      </section>

      {/* §2 */}
      <section className="px-gutter pb-[16vh]" aria-labelledby="ny-two">
        <SectionHead id="ny-two" label="§ 2 · Two apps, one record" title="The firm and its clients, *each on their own side.*" lede="Nyayika is for advocates and their staff. Nyayika Client is for the people they represent. Both run on one API, and the API, not the app, decides what each side may see." />
        <div className="mt-16 grid grid-cols-12 items-end gap-x-6 gap-y-12">
          <div className="col-span-12 lg:col-span-8">
            <ClipReveal from="left">
              <BrowserFrame url="Nyayika · advocate · Cases">
                <Shot name="nyayika/ny-cases" alt="Advocate view of all cases with stage filters and next hearing dates" sizes="(min-width: 1024px) 64vw, 100vw" />
              </BrowserFrame>
            </ClipReveal>
            <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {['Clients, cases, hearings and outcomes', 'Document vault with versions and review queue', 'Tasks, work queues and a shared calendar', 'Invoices, payments and advocate earnings', 'Messages with each client, with attachments', 'Drafting templates and property valuation'].map((x) => (
                <li key={x} className="border-b hairline pb-3 text-[0.98rem]">{x}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4">
            <div className="mx-auto grid max-w-[24rem] grid-cols-2 gap-4">
              <ClipReveal from="bottom" parallax={3}>
                <PhoneFrame><Shot name="nyayika/nyc-home" alt="Client app home: advocate, upcoming hearing and cases" sizes="12rem" /></PhoneFrame>
              </ClipReveal>
              <ClipReveal from="bottom" delay={0.15} parallax={6} className="mt-14">
                <PhoneFrame><Shot name="nyayika/nyc-docs" alt="Client app documents: requests from the advocate and the client’s vault" sizes="12rem" /></PhoneFrame>
              </ClipReveal>
            </div>
            <ul className="mt-8 space-y-3">
              {['Case status and the next hearing', 'Upload what the advocate asks for', 'Invoices, receipts and payment history', 'Messages and appointment requests'].map((x) => (
                <li key={x} className="border-b hairline pb-3 text-[0.98rem]">{x}</li>
              ))}
            </ul>
          </div>
        </div>
        <FadeIn className="mt-16 grid grid-cols-12 gap-x-4 border-t hairline pt-8">
          <p className="t-label col-span-12 mb-4 opacity-55 md:col-span-3 md:mb-0">The separation rule</p>
          <p className="t-lede col-span-12 md:col-span-8">A firm account is refused in the client app and a client account in the advocate app. Case remarks and hearing notes are stripped from every response a client receives, and a client can only ever reach their own records, checked on the server for every request.</p>
        </FadeIn>
      </section>

      {/* §3 gallery */}
      <section aria-labelledby="ny-modules" className="pb-[10vh]">
        <div className="px-gutter mb-10">
          <SectionHead id="ny-modules" label="§ 3 · The practice, module by module" title="Everything a matter *touches.*" />
        </div>
        <PinnedGallery items={MODULES} label="Nyayika · advocate modules" />
      </section>

      {/* §4 decisions */}
      <section className="px-gutter py-[14vh]" aria-labelledby="ny-decisions">
        <SectionHead id="ny-decisions" label="§ 4 · Engineering decisions" title="Five choices, *and what they cost.*" />
        <div className="mt-14"><Decisions items={DECISIONS} /></div>
      </section>

      <CaseArchitecture slug="nyayika" label="§ 5 · Architecture" />

      {/* §6 evidence */}
      <section className="px-gutter py-[14vh]" aria-labelledby="ny-proof">
        <SectionHead id="ny-proof" label="§ 6 · Tested like it matters" title="Verified, *and honest about the rest.*" />
        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10">
          <FadeIn className="col-span-12 md:col-span-4">
            <h3 className="t-label mb-5 opacity-55">From the project log</h3>
            <ul className="space-y-4">
              {[
                'Backend API tests, including a second API instance and a mock payment gateway',
                'Flutter widget tests across phone, tablet and desktop sizes at normal and large text',
                'Playwright end-to-end runs against the built web apps',
                'Authorisation audit: cross-client reads, forged and unsigned tokens, refresh-token reuse, all refused',
              ].map((x) => (
                <li key={x} className="border-b hairline pb-4 text-[1rem] leading-snug">{x}</li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn className="col-span-12 md:col-span-4" delay={0.1}>
            <h3 className="t-label mb-5 opacity-55">Load</h3>
            <p className="t-serif text-[clamp(3rem,5vw,4.6rem)] leading-none">≈ 500</p>
            <p className="mt-4 text-[1rem] opacity-80">concurrent users sustained per API process on a development laptop, after fixing the bottlenecks the test found (one failing insert per notification read, a JWT key rebuilt on every request).</p>
            <p className="t-label mt-4 opacity-55 normal-case tracking-[0.02em]">Higher figures have not been verified.</p>
          </FadeIn>
          <FadeIn className="col-span-12 md:col-span-4" delay={0.2}>
            <h3 className="t-label mb-5 opacity-55">Not yet</h3>
            <ul className="space-y-4">
              {['Live payments: gateway keys not configured', 'OCR: scanned PDFs are classified by file name only', 'Native iOS build and Play Store release', 'AI assistant: built, provider-agnostic, off in the public deployment'].map((x) => (
                <li key={x} className="border-b hairline pb-4 text-[1rem] leading-snug opacity-80">{x}</li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="px-gutter pb-[14vh]" aria-label="Open Nyayika">
        <div className="grid gap-4 md:grid-cols-2">
          {p.links.map((l, i) => (
            <a key={l.url} href={l.url} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="Open" className="group relative block overflow-hidden rounded-[12px] border hairline p-8">
              <span className="t-label opacity-55">{i === 0 ? 'For advocates' : 'For clients'}</span>
              <span className="t-h2 mt-10 block">{l.label}</span>
              <span className="t-label mt-3 block opacity-55 normal-case tracking-[0.02em]">{l.url.replace('https://', '')}</span>
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[var(--color-ny-ink)]/5 transition-transform duration-700 group-hover:scale-y-100" aria-hidden />
            </a>
          ))}
        </div>
        <p className="t-label mt-4 opacity-55 normal-case tracking-[0.02em]">Hosted on Render’s free plan: the first load after a quiet period can take up to a minute.</p>
      </section>

      <NextProject slug="nyayika" />
    </article>
  );
}
