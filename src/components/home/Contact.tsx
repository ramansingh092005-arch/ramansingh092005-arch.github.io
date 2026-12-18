'use client';

import { useState } from 'react';
import { site, socials } from '@/content/site';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { ThemeZone, Arrow } from '@/components/ui/Interactive';
import { useLenis } from '@/components/providers/SmoothScroll';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const lenis = useLenis();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <ThemeZone theme="default" id="contact" aria-labelledby="contact-title" className="px-gutter relative scroll-mt-[var(--nav-h)] overflow-hidden pt-[16vh] pb-10">
      <div className="grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline pt-4">
        <p className="t-label col-span-12 opacity-55 md:col-span-3"><span className="bracket">05</span>Contact</p>
        <div className="col-span-12 md:col-span-9">
          <RevealText id="contact-title" as="h2" className="t-h2 max-w-[24ch]" text="Internships, research collaborations, or a workflow you think deserves a real system. *I read every message.*" />
        </div>
      </div>

      {/* The address is the call to action: set at headline size, underlined in ballpoint on hover. */}
      <FadeIn className="mt-[9vh]" delay={0.1}>
        <a
          href={`mailto:${site.email}`}
          data-cursor="view"
          data-cursor-label="Write"
          className="group block w-fit max-w-full text-[clamp(1.55rem,6.6vw,7.6rem)] leading-[1] font-[560] tracking-[-0.045em] break-all [font-stretch:72%] sm:break-normal"
        >
          <span className="bg-[linear-gradient(var(--color-accent),var(--color-accent))] bg-[length:0%_3px] bg-[position:0_100%] bg-no-repeat pb-1 transition-[background-size] duration-700 ease-[var(--ease-out-expo)] group-hover:bg-[length:100%_3px] group-focus-visible:bg-[length:100%_3px]">
            {site.email}
          </span>
        </a>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={copy} className="t-label border hairline px-4 py-2.5 transition-colors hover:border-current" aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy address'}
          </button>
          <span className="t-label opacity-50">or</span>
          <a href={`mailto:${site.email}`} className="link-draw inline-flex items-center gap-2 text-[0.95rem]">
            Open in your mail app <Arrow />
          </a>
        </div>
      </FadeIn>

      <FadeIn className="mt-[10vh] grid grid-cols-12 gap-x-4" delay={0.1}>
        <ul className="col-span-12 border-t hairline md:col-span-9 md:col-start-4">
          <li className="border-b hairline">
            <a href={site.phone.href} className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-4">
              <span className="text-[1.25rem] tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1">Phone</span>
              <span className="t-label flex items-center gap-2 tabular-nums opacity-60 transition-opacity group-hover:opacity-100">
                {site.phone.display} <Arrow dir="up-right" />
              </span>
            </a>
          </li>
          {socials.filter((s) => s.url).map((s) => (
            <li key={s.label} className="border-b hairline">
              <a href={s.url!} target="_blank" rel="noreferrer" className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-4">
                <span className="text-[1.25rem] tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-1">{s.label}</span>
                <span className="t-label flex items-center gap-2 opacity-60 transition-opacity group-hover:opacity-100">
                  {s.handle} <Arrow dir="up-right" />
                </span>
              </a>
            </li>
          ))}
          <li className="t-label flex justify-between py-4 opacity-55">
            <span>{site.location}</span>
            <span>Replies from IST, UTC+5:30</span>
          </li>
        </ul>
      </FadeIn>

      <footer className="t-label mt-[14vh] flex flex-col gap-4 border-t hairline pt-6 opacity-60 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name} · {site.location}</span>
        <span className="normal-case tracking-[0.02em]">Set in Instrument Sans on its width axis, with JetBrains Mono for notes. Built with Next.js, Motion and Lenis.</span>
        <button type="button" onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))} className="link-draw self-start md:self-auto">
          Back to top ↑
        </button>
      </footer>
    </ThemeZone>
  );
}
