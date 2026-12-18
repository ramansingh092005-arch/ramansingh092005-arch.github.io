'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { getProject } from '@/content/projects';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { Shot, PhoneFrame } from '@/components/ui/Media';
import { ThemeZone, Arrow } from '@/components/ui/Interactive';
import { TLink } from '@/components/providers/PageTransition';
import { THEME_COLOR } from '../Hero';

const p = getProject('aaspaas')!;

const STAPLES = ['आटा · Atta', 'दाल · Dal', 'चावल · Rice', 'तेल · Oil', 'दूध · Milk', 'चीनी · Sugar', 'मसाले · Masale', 'बिस्किट · Biscuits', 'चाय · Chai', 'साबुन · Soap'];

export const PARCHI = [
  { l: 'Customer app', r: 'find · order · pickup' },
  { l: 'Shopkeeper app', r: 'orders · stock · khata' },
  { l: 'Counter QR', r: 'UPI via Razorpay' },
  { l: 'Stock', r: 'reserved on order' },
  { l: 'Sign-in', r: 'phone + code' },
];

/** The kirana "parchi": a receipt that prints itself line by line. */
export function Parchi({ title = 'AasPaas · counter slip', lines = PARCHI, total = 'one shelf, two apps' }: { title?: string; lines?: { l: string; r: string }[]; total?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] text-[#2b2417]" style={{ filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.35))' }}>
      <div className="bg-[var(--color-aa-kraft)] px-6 pt-7 pb-8 font-mono text-[0.8rem] leading-relaxed">
        <div className="mb-1 text-center text-[0.72rem] tracking-[0.2em] uppercase">{title}</div>
        <div className="mb-4 text-center text-[0.68rem] opacity-60">आपकी दुकान, आपके आसपास</div>
        <div className="mb-3 border-t border-dashed border-current/40" />
        <ul>
          {lines.map((x, i) => (
            <motion.li
              key={x.l}
              className="flex justify-between gap-4 py-1"
              initial={{ opacity: 0, y: -6, clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.22, ease: 'easeOut' }}
            >
              <span>{x.l}</span>
              <span className="text-right opacity-70">{x.r}</span>
            </motion.li>
          ))}
        </ul>
        <div className="my-3 border-t border-dashed border-current/40" />
        <motion.div className="flex justify-between font-semibold" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + lines.length * 0.22 }}>
          <span>TOTAL</span>
          <span>{total}</span>
        </motion.div>
      </div>
      {/* torn edge */}
      <svg viewBox="0 0 352 12" preserveAspectRatio="none" className="block h-3 w-full" aria-hidden>
        <path d="M0 0h352v4l-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8-8 8-8-8z" fill="var(--color-aa-kraft)" />
      </svg>
    </div>
  );
}

const SHELF = [
  { name: 'aaspaas/dashboard-overview', alt: 'Shopkeeper app, Dukaan Mode: QR code, today’s business tracker and store operations' },
  { name: 'aaspaas/inventory-catalog', alt: 'Shopkeeper app, stock and prices: product grid with category filters and quantity steppers' },
  { name: 'aaspaas/digital-khata-ledger', alt: 'Shopkeeper app, digital udhar khata: what each customer owes, with reminders' },
  { name: 'aaspaas/07-nearby-kiranas-explore', alt: 'Customer view: nearby kirana stores with distance and items in stock' },
];

export function AaspaasChapter() {
  const shelfRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: shelfRef, offset: ['start end', 'end start'] });
  const yA = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const yB = useTransform(scrollYProgress, [0, 1], ['22%', '-22%']);

  return (
    <ThemeZone theme="aaspaas" aria-labelledby="ch-aaspaas" className="relative overflow-hidden py-[14vh]">
      {/* Shelf ticker */}
      <div className="relative -rotate-[1.2deg] border-y border-[var(--color-aa-marigold)]/40 bg-[var(--color-aa-marigold)] py-3 text-[#2a1a05]" aria-hidden>
        <div className="flex w-max animate-[marquee_38s_linear_infinite]">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {STAPLES.map((s) => (
                <span key={s + k} className="flex items-center gap-6 px-6 text-[1.05rem] font-semibold tracking-[-0.01em] whitespace-nowrap">
                  {s} <span className="opacity-40">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="px-gutter mt-[10vh] grid grid-cols-12 gap-x-4 gap-y-12">
        <div className="col-span-12 lg:col-span-7">
          <div className="t-label mb-6 flex items-center gap-4">
            <span className="text-[var(--color-aa-marigold)]">{p.index}</span>
            <span className="opacity-70">{p.domain}</span>
          </div>
          <RevealText id="ch-aaspaas" as="h3" className="text-[clamp(2.9rem,7.4vw,8.2rem)] leading-[0.88] font-semibold tracking-[-0.055em]" text="The corner dukaan, / with an *operating system.*" emClassName="t-serif italic font-normal text-[var(--color-aa-marigold)]" />
          <FadeIn className="mt-10 grid gap-8 sm:grid-cols-2" delay={0.2}>
            <p className="t-lede opacity-85">Neighbourhood shops lose orders to apps they can’t match, while their real advantage (being right there) stays invisible.</p>
            <p className="t-body opacity-70">
              AasPaas makes a dukaan’s live shelf visible to people nearby and gives the shopkeeper a counter that keeps itself: orders for pickup, barcode stock-in, a QR that takes UPI, and the khata, the credit ledger every kirana already runs on paper.
            </p>
          </FadeIn>
          <FadeIn className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" delay={0.3}>
            <TLink href="/work/aaspaas/" transition={{ label: p.name, ...THEME_COLOR.aaspaas }} className="group inline-flex items-center gap-3 rounded-full bg-[var(--color-aa-marigold)] py-3 pr-4 pl-5 text-[0.95rem] font-medium text-[#2a1a05]">
              Read the case study <Arrow className="transition-transform duration-500 group-hover:translate-x-1" />
            </TLink>
            <a href={p.links[0].url} target="_blank" rel="noreferrer" className="link-draw inline-flex items-center gap-1.5 py-3 text-[0.95rem]">
              Get the Android apps <Arrow dir="up-right" className="opacity-60" />
            </a>
          </FadeIn>
        </div>
        <div className="col-span-12 flex items-start justify-center lg:col-span-4 lg:col-start-9 lg:pt-10">
          <Parchi />
        </div>
      </div>

      {/* Shelves: four screens, two speeds */}
      <div ref={shelfRef} className="px-gutter mt-[12vh]">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {SHELF.map((s, i) => (
            <motion.div key={s.name} style={{ y: i % 2 ? yB : yA }} className={i % 2 ? 'md:mt-24' : ''}>
              <PhoneFrame>
                <Shot name={s.name} alt={s.alt} sizes="(min-width: 768px) 22vw, 45vw" />
              </PhoneFrame>
            </motion.div>
          ))}
        </div>
        <p className="t-label mt-16 opacity-55 md:mt-28">Android captures from the project repository · shop names, prices and totals are demo data</p>
      </div>
    </ThemeZone>
  );
}
