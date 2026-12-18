'use client';

import { useState } from 'react';
import { site, socials } from '@/content/site';
import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { ThemeZone, Magnetic, Arrow } from '@/components/ui/Interactive';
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
      <p className="t-label mb-10 opacity-55"><span className="bracket">05</span> Contact</p>
      <RevealText id="contact-title" as="h2" className="t-display" text="Let’s build / something *real.*" emClassName="t-serif italic text-[var(--page-accent)]" />

      <div className="mt-[8vh] grid grid-cols-12 gap-x-4 gap-y-10">
        <FadeIn className="col-span-12 md:col-span-6">
          <p className="t-lede max-w-[34ch] opacity-80">
            Internships, research collaborations, or a workflow you think deserves a real system. I read every message.
          </p>
        </FadeIn>
        <FadeIn className="col-span-12 md:col-span-6" delay={0.1}>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href={`mailto:${site.email}`} className="group flex items-center gap-4 rounded-full bg-[var(--page-fg)] py-4 pr-4 pl-6 text-[clamp(1rem,1.6vw,1.25rem)] font-medium text-[var(--page-bg)]">
                {site.email}
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--page-accent)] text-[var(--color-ink)] transition-transform duration-500 group-hover:-rotate-45">
                  <Arrow />
                </span>
              </a>
            </Magnetic>
            <button type="button" onClick={copy} className="t-label rounded-full border hairline px-4 py-3 transition-colors hover:border-current" aria-live="polite">
              {copied ? 'Copied ✓' : 'Copy address'}
            </button>
          </div>
          <ul className="mt-10 border-t hairline">
            <li className="border-b hairline">
              <a href={site.phone.href} className="group flex items-baseline justify-between py-4">
                <span className="text-[1.35rem] tracking-[-0.02em]">Phone</span>
                <span className="t-label flex items-center gap-2 tabular-nums opacity-55 transition-opacity group-hover:opacity-100">
                  {site.phone.display} <Arrow dir="up-right" />
                </span>
              </a>
            </li>
            {socials.filter((s) => s.url).map((s) => (
              <li key={s.label} className="border-b hairline">
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="group flex items-baseline justify-between py-4">
                    <span className="text-[1.35rem] tracking-[-0.02em]">{s.label}</span>
                    <span className="t-label flex items-center gap-2 opacity-55 transition-opacity group-hover:opacity-100">
                      {s.handle} <Arrow dir="up-right" />
                    </span>
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      <footer className="t-label mt-[14vh] flex flex-col gap-4 border-t hairline pt-6 opacity-60 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} {site.name} · {site.location}</span>
        <span className="normal-case tracking-[0.02em]">Set in Instrument Sans, Instrument Serif &amp; JetBrains Mono. Built with Next.js, Motion and Lenis.</span>
        <button type="button" onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: 'smooth' }))} className="link-draw self-start md:self-auto">
          Back to top ↑
        </button>
      </footer>
    </ThemeZone>
  );
}
