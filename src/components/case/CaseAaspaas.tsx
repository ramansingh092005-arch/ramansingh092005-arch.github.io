'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, PhoneFrame, ClipReveal, BrowserFrame } from '@/components/ui/Media';
import { Parchi } from '@/components/home/chapters/AaspaasChapter';
import { SectionHead, MetaTable, Decisions, CaseArchitecture, ScreenshotNote, NextProject, Prose } from './Shared';

const p = getProject('aaspaas')!;

const LIFECYCLE = [
  { s: 'Requested', d: 'Customer orders from the live shelf' },
  { s: 'Accepted', d: 'Shop confirms, with a pickup slot' },
  { s: 'Preparing', d: 'Items packed; any can be marked out of stock or replaced' },
  { s: 'Ready', d: 'Customer is told to come' },
  { s: 'Collected', d: 'Pickup code checked at the counter' },
];

const COUNTER = [
  { name: 'aaspaas/dashboard-overview', tag: 'Dukaan Mode', line: 'Today’s sales with the cash and UPI split, orders to pack, low-stock alerts.' },
  { name: 'aaspaas/inventory-catalog', tag: 'Stock & prices', line: 'Category and A–Z filters, steppers for quick counts, counter sale in one tap.' },
  { name: 'aaspaas/barcode-scanner', tag: 'Barcode stock-in', line: 'Scan a carton with the camera to log incoming stock.' },
  { name: 'aaspaas/digital-khata-ledger', tag: 'Udhar khata', line: 'What each regular owes, with a one-tap reminder.' },
  { name: 'aaspaas/qr-payments-soundbox', tag: 'Counter QR', line: 'The shop’s UPI QR to print for the counter or share.' },
  { name: 'aaspaas/dukaan-live-orders', tag: 'Store operations', line: 'Live stock, orders, earnings and stock-in, one tap away.' },
];

const DECISIONS = [
  {
    title: 'Stock is reserved when an order is placed.',
    why: 'A kirana’s shelf is small, so the last unit matters. Reserving at order time, and settling at pickup, means two customers can never both be promised the same packet.',
    cost: 'Reservations have to be released on rejection or cancellation, which the order transitions handle.',
  },
  {
    title: 'Order states are a server-enforced machine.',
    why: 'Only legal transitions are accepted (a collected order cannot be cancelled, a rejected one cannot be prepared) and each change bumps a version, so two devices at the counter cannot overwrite each other.',
    cost: 'Clients must handle “this order has moved on” and refresh instead of forcing a state.',
  },
  {
    title: 'Money is stored in paise.',
    why: 'Order totals and item prices are integers in minor units, so rupee arithmetic never drifts through floating point.',
    cost: 'Formatting happens at the edges, in both apps.',
  },
  {
    title: 'Payment webhooks are logged before they are trusted.',
    why: 'Every gateway event is written to an event log, then verified, then applied, so a replayed or out-of-order callback cannot double-credit a sale.',
    cost: 'An extra collection and a reconciliation path to maintain.',
  },
];

export function CaseAaspaas() {
  const fanRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: fanRef, offset: ['start end', 'end start'] });
  const r1 = useTransform(scrollYProgress, [0, 0.5], [-2, -9]);
  const r3 = useTransform(scrollYProgress, [0, 0.5], [2, 9]);
  const x1 = useTransform(scrollYProgress, [0, 0.5], ['8%', '-6%']);
  const x3 = useTransform(scrollYProgress, [0, 0.5], ['-8%', '6%']);

  return (
    <article aria-labelledby="case-title" className="overflow-x-clip">
      <header className="pt-[calc(var(--nav-h)+5vh)]">
        <div className="px-gutter grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="col-span-12">
            <p className="t-label mb-6 flex flex-wrap gap-x-4 gap-y-2">
              <span className="text-[var(--color-aa-marigold)]">{p.index}</span>
              <span className="opacity-70">{p.domain}</span>
              <span className="opacity-70">· {p.status.label}</span>
            </p>
            <h1 id="case-title" className="relative">
              <RevealText as="span" className="block text-[clamp(4.4rem,19vw,19rem)] leading-[0.8] font-semibold tracking-[-0.07em]" text={p.name} breaks={false} />
              <span lang="hi" className="absolute right-0 bottom-[8%] hidden text-[clamp(2rem,5vw,5rem)] font-semibold text-[var(--color-aa-marigold)] md:block">{p.devanagari}</span>
            </h1>
          </div>
          <FadeIn className="col-span-12 md:col-span-6" delay={0.3}>
            <p className="text-[clamp(1.7rem,3vw,2.8rem)] leading-[1.02] font-[560] tracking-[-0.035em] [font-stretch:78%]">{p.oneLiner}</p>
          </FadeIn>
          <FadeIn className="col-span-12 md:col-span-5 md:col-start-8" delay={0.4}>
            <p className="t-lede opacity-80">{p.summary}</p>
          </FadeIn>
        </div>

        {/* fanned phones */}
        <div ref={fanRef} className="px-gutter mt-[8vh] flex items-end justify-center gap-3 sm:gap-6">
          <motion.div style={{ rotate: r1, x: x1 }} className="w-[30%] max-w-[16rem] origin-bottom-right">
            <PhoneFrame><Shot name="aaspaas/07-nearby-kiranas-explore" alt="Customer view: kirana stores nearby with distance and items in stock" sizes="16rem" priority /></PhoneFrame>
          </motion.div>
          <div className="z-10 w-[34%] max-w-[18rem]">
            <PhoneFrame><Shot name="aaspaas/dashboard-overview" alt="Shopkeeper Dukaan Mode: today’s business tracker and store operations" sizes="18rem" priority /></PhoneFrame>
          </div>
          <motion.div style={{ rotate: r3, x: x3 }} className="w-[30%] max-w-[16rem] origin-bottom-left">
            <PhoneFrame><Shot name="aaspaas/digital-khata-ledger" alt="Shopkeeper udhar khata listing what customers owe" sizes="16rem" priority /></PhoneFrame>
          </motion.div>
        </div>
        <ScreenshotNote text={p.screenshotNote} />
        <div className="px-gutter mt-[8vh]"><MetaTable p={p} /></div>
      </header>

      {/* Problem */}
      <section className="px-gutter py-[16vh]" aria-labelledby="aa-problem">
        <SectionHead id="aa-problem" label="01 · The problem" title="The kirana is close. *Nobody can see it.*" />
        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10">
          <Prose className="col-span-12 md:col-span-5 md:col-start-4">
            <p>A neighbourhood shop already knows its customers, gives credit, and is two minutes away. But its shelf is invisible from a phone, its credit book is a notebook, and its cash and UPI never add up to the same number at night.</p>
            <p>Quick-commerce apps win on visibility and software, not proximity. AasPaas gives the kirana the software without asking it to become a warehouse: customers see a live shelf and come to collect, and the shopkeeper gets a counter that keeps its own books.</p>
          </Prose>
          <FadeIn className="col-span-12 md:col-span-3 md:col-start-10" delay={0.15}>
            <ul className="space-y-4">
              {['Shelf invisible to people nearby', 'Credit tracked on paper', 'Cash and UPI reconciled by hand', 'Stock counted from memory'].map((x, i) => (
                <li key={x} className="flex gap-4 border-b hairline pb-4">
                  <span className="t-label pt-1 text-[var(--color-aa-marigold)]">0{i + 1}</span>
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      {/* Two sides */}
      <section className="pb-[16vh]" aria-labelledby="aa-sides">
        <div className="px-gutter"><SectionHead id="aa-sides" label="02 · Two-sided" title="Two apps that *share one shelf.*" /></div>
        <div className="mt-14 grid md:grid-cols-2">
          <div className="px-gutter border-t hairline py-12 md:border-r">
            <p className="t-label mb-3 text-[var(--color-aa-marigold)]">Customer app</p>
            <h3 className="t-h2 mb-8">Find it nearby. <span className="em">Pick it up.</span></h3>
            <ul className="mb-10 space-y-3">
              {['Dukaans near you, nearest first, with what is in stock', 'Type a parchi (your list) and it is matched to the shop’s catalogue', 'Order for pickup and get told when it is ready', 'Scan the counter QR and pay; keep receipts'].map((x) => (
                <li key={x} className="border-b hairline pb-3">{x}</li>
              ))}
            </ul>
            <div className="mx-auto grid max-w-[26rem] grid-cols-2 gap-4">
              <ClipReveal from="bottom"><PhoneFrame><Shot name="aaspaas/07-nearby-kiranas-explore" alt="Nearby stores list" sizes="13rem" /></PhoneFrame></ClipReveal>
              <ClipReveal from="bottom" delay={0.15} className="mt-12"><PhoneFrame><Shot name="aaspaas/login-auth" alt="Sign in with phone number and one-time code" sizes="13rem" /></PhoneFrame></ClipReveal>
            </div>
          </div>
          <div className="px-gutter border-t hairline bg-black/10 py-12">
            <p className="t-label mb-3 text-[var(--color-aa-leaf)]">Shopkeeper app</p>
            <h3 className="t-h2 mb-8">Run the counter. <span className="em">Keep the khata.</span></h3>
            <ul className="mb-10 space-y-3">
              {['Register the shop and pin it on the map', 'Accept orders, pack, mark ready, check the pickup code', 'Barcode stock-in, expiry and shortfall alerts', 'Dynamic counter QR, cash entries, daily cash/UPI split, credit ledger'].map((x) => (
                <li key={x} className="border-b hairline pb-3">{x}</li>
              ))}
            </ul>
            <div className="mx-auto grid max-w-[26rem] grid-cols-2 gap-4">
              <ClipReveal from="bottom"><PhoneFrame><Shot name="aaspaas/inventory-catalog" alt="Stock and prices grid" sizes="13rem" /></PhoneFrame></ClipReveal>
              <ClipReveal from="bottom" delay={0.15} className="mt-12"><PhoneFrame><Shot name="aaspaas/qr-payments-soundbox" alt="Counter QR code sheet" sizes="13rem" /></PhoneFrame></ClipReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="px-gutter pb-[16vh]" aria-labelledby="aa-life">
        <SectionHead id="aa-life" label="03 · An order’s life" title="Five states. *No ambiguity.*" lede="The API owns the order’s state. Each step is a legal transition from the one before; anything else is refused." />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-[12px] border hairline bg-[var(--page-line)] sm:grid-cols-5">
          {LIFECYCLE.map((l, i) => (
            <motion.li
              key={l.s}
              className="relative bg-[var(--page-bg)] p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="t-label text-[var(--color-aa-marigold)]">0{i + 1}</span>
              <p className="mt-8 text-[1.35rem] font-semibold tracking-[-0.02em]">{l.s}</p>
              <p className="mt-2 text-[0.92rem] opacity-70">{l.d}</p>
              {i < LIFECYCLE.length - 1 && <span aria-hidden className="absolute top-6 right-5 hidden opacity-40 sm:block">→</span>}
            </motion.li>
          ))}
        </ol>
        <p className="t-label mt-4 opacity-55 normal-case tracking-[0.02em]">Rejected and cancelled are terminal branches. Each order carries a generated pickup code.</p>
      </section>

      {/* Counter shelf */}
      <section className="px-gutter pb-[16vh]" aria-labelledby="aa-counter">
        <SectionHead id="aa-counter" label="04 · The counter" title="Built for a shop, *not an office.*" lede="Big targets, few words, Hindi and English, and every screen one tap from the counter sale." />
        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
          {COUNTER.map((c, i) => (
            <FadeIn as="li" key={c.name} delay={(i % 3) * 0.08}>
              <PhoneFrame><Shot name={c.name} alt={`${c.tag}: ${c.line}`} sizes="(min-width: 1024px) 15vw, 45vw" /></PhoneFrame>
              <div className="mt-4">
                <span className="t-label inline-block rounded-sm bg-[var(--color-aa-marigold)] px-2 py-1 text-[#2a1a05]">{c.tag}</span>
                <p className="mt-2 text-[0.92rem] opacity-75">{c.line}</p>
              </div>
            </FadeIn>
          ))}
        </ul>
      </section>

      <section className="px-gutter pb-[10vh]" aria-labelledby="aa-decisions">
        <SectionHead id="aa-decisions" label="05 · Engineering" title="Small shop. *Serious bookkeeping.*" />
        <div className="mt-14"><Decisions items={DECISIONS} /></div>
      </section>

      <CaseArchitecture slug="aaspaas" label="06 · Architecture" />

      {/* Shipping */}
      <section className="px-gutter pb-[16vh]" aria-labelledby="aa-ship">
        <SectionHead id="aa-ship" label="07 · Shipping it" title="From a commit *to a phone.*" />
        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10">
          <Prose className="col-span-12 md:col-span-4 md:col-start-4">
            <p>Both Android apps are built by a GitHub Actions workflow with plain Gradle, no hosted build service, and committed to a static download site on Render, which redeploys itself. The APKs point at the live API.</p>
            <p>The API has suites for order lifecycle, payment integrity, verified UPI, stock shortfall, OTP behaviour in production mode and a white-box pass, plus a load-test harness with generated shop data.</p>
          </Prose>
          <div className="col-span-12 md:col-span-5">
            <ClipReveal from="center">
              <BrowserFrame url="aaspaas-download.onrender.com" tone="light">
                <Shot name="aaspaas/download-page" alt="AasPaas download page with customer and shopkeeper APKs and install instructions" sizes="(min-width: 768px) 40vw, 100vw" />
              </BrowserFrame>
            </ClipReveal>
          </div>
          <FadeIn className="col-span-12 md:col-span-9 md:col-start-4">
            <h3 className="t-label mb-4 opacity-55">Current status, plainly</h3>
            <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {['Android only: iOS needs the App Store or TestFlight', 'Builds are debug-signed: fine for a link, not for the Play Store', 'Customer sign-in by SMS code isn’t live yet; a demo account is provided', 'Hosted on free tiers: the first request after a quiet spell is slow'].map((x) => (
                <li key={x} className="border-b hairline pb-3 opacity-85">{x}</li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section className="px-gutter flex flex-col items-center pb-[14vh] text-center" aria-label="Get the apps">
        <Parchi title="AasPaas · try it" lines={[{ l: 'Customer app', r: 'Android APK' }, { l: 'Shopkeeper app', r: 'Android APK' }, { l: 'Demo login', r: 'on the download page' }]} total="free" />
        <a href={p.links[0].url} target="_blank" rel="noreferrer" data-cursor="view" data-cursor-label="Open" className="mt-12 inline-flex items-center gap-3 rounded-full bg-[var(--color-aa-marigold)] px-7 py-4 text-[1.05rem] font-semibold text-[#2a1a05]">
          Download the Android apps ↗
        </a>
      </section>

      <NextProject slug="aaspaas" />
    </article>
  );
}
