import { ScrubText, FadeIn, RevealText } from '@/components/ui/Reveal';

const PRINCIPLES = [
  {
    n: '01',
    title: 'Start at the counter, not the codebase.',
    body: 'Nyayika’s build order came out of a pilot law office: clients and cases first, then documents, calendar and money. The clever parts (AI drafting, a call desk) wait until the boring parts work.',
  },
  {
    n: '02',
    title: 'Refuse to guess.',
    body: 'When a circle-rate book has no rate for a road width, Nyayika’s valuation stops and says why, instead of estimating. Stamp duty comes only from rules a firm has entered and approved. No statutory figure was invented.',
  },
  {
    n: '03',
    title: 'Make it hold under load.',
    body: 'AasPaas reserves stock so the last packet on the shelf cannot be sold twice. Nyayika applies a payment exactly once under row locks, and was load-tested to about 500 concurrent users on a single API process.',
  },
];

export function Approach() {
  return (
    <section aria-labelledby="approach-title" className="px-gutter relative py-[16vh] md:py-[22vh]">
      <div className="grid grid-cols-12 gap-x-4">
        <div className="col-span-12 mb-10 md:col-span-3 md:mb-0">
          <p id="approach-title" className="t-label opacity-55 md:sticky md:top-28">
            <span className="bracket">00</span>Approach
          </p>
        </div>
        <div className="col-span-12 md:col-span-9">
          <ScrubText
            className="t-h2 max-w-[22ch] !leading-[1.02] md:max-w-none"
            text="I start where the work actually happens: a clerk copying hearing dates into a register, a shopkeeper keeping credit in a notebook, a complaint waiting on someone’s desk. Then I build the system that makes that work *boring*. Recorded, reliable, hard to get wrong."
          />
        </div>
      </div>

      <div className="mt-[12vh] grid grid-cols-12 gap-x-4 gap-y-12 border-t hairline pt-10">
        <div className="col-span-12 lg:col-span-3">
          <RevealText as="h3" className="t-h3 max-w-[12ch]" text="Three rules / I build by" />
        </div>
        {PRINCIPLES.map((p, i) => (
          <FadeIn key={p.n} delay={i * 0.12} className="col-span-12 sm:col-span-6 md:col-span-4 lg:col-span-3">
            <article className="flex h-full flex-col">
              <span className="pen mb-6 text-[2.4rem] leading-none font-[300] tracking-[-0.04em] [font-stretch:70%]">{p.n}</span>
              <h4 className="mb-4 text-[1.6rem] leading-[1.05] font-[560] tracking-[-0.03em] [font-stretch:80%]">{p.title}</h4>
              <p className="t-body max-w-[34ch] opacity-70">{p.body}</p>
            </article>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
