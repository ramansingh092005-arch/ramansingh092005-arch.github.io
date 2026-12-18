'use client';

import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { site } from '@/content/site';
import { getProject } from '@/content/projects';
import { useClock, cx } from '@/lib/hooks';
import { TLink } from '@/components/providers/PageTransition';
import { useLenis, useScrollTo } from '@/components/providers/SmoothScroll';
import { Magnetic, Arrow } from '@/components/ui/Interactive';

export const SECTIONS = [
  { id: 'work', label: 'Work', n: '01' },
  { id: 'systems', label: 'Systems', n: '02' },
  { id: 'research', label: 'Research', n: '03' },
  { id: 'record', label: 'Record', n: '04' },
  { id: 'contact', label: 'Contact', n: '05' },
];

function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    const top = () => window.scrollY < window.innerHeight * 0.5 && setActive(null);
    window.addEventListener('scroll', top, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', top);
    };
  }, [enabled]);
  return active;
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const slug = pathname.startsWith('/work/') ? pathname.split('/')[2] : null;
  const project = slug ? getProject(slug) : undefined;
  const active = useActiveSection(isHome);
  const time = useClock(site.timezone);
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.body.style.overflow = open ? 'hidden' : '';
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [open, lenis]);

  const goSection = (id: string) => {
    setOpen(false);
    if (isHome) scrollTo(id);
  };

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500',
          scrolled && !open ? 'border-b hairline bg-[var(--page-bg)]' : 'border-b border-transparent',
        )}
      >
        <div className="px-gutter flex h-[var(--nav-h)] items-center justify-between gap-6">
          <TLink href="/" className="group flex items-center gap-3" aria-label={`${site.name}, home`} transition={{ label: site.name, color: 'var(--color-paper)', ink: 'var(--color-ink)' }}>
            <span className="text-[1.35rem] font-semibold tracking-[-0.06em]">{site.monogram}</span>
            <span className="t-label hidden items-center gap-2 opacity-70 transition-opacity group-hover:opacity-100 sm:flex">
              {project ? 'Index' : site.name}
              {isHome && (
                <AnimatePresence mode="wait" initial={false}>
                  {active && (
                    <motion.span key={active} className="flex items-center gap-2" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.35 }}>
                      <span className="opacity-40">/</span>
                      {SECTIONS.find((s) => s.id === active)?.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              )}
            </span>
          </TLink>

          {isHome && (
            <nav aria-label="Sections" className="hidden lg:block">
              <ul className="flex items-center">
                {SECTIONS.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        goSection(s.id);
                      }}
                      aria-current={active === s.id ? 'true' : undefined}
                      className="relative flex items-center px-3 py-2 text-[0.92rem]"
                    >
                      {active === s.id && <motion.span layoutId="nav-pill" className="absolute inset-x-3 bottom-1 h-[2px] bg-[var(--color-accent)]" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
                      <span className={cx('relative transition-opacity', active && active !== s.id ? 'opacity-50' : 'opacity-100')}>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {project && (
            <div className="t-label hidden items-center gap-3 md:flex">
              <span className="opacity-45">{project.index}</span>
              <span>{project.name}</span>
              <span className="hidden opacity-45 xl:inline">— {project.domain}</span>
            </div>
          )}

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('index:open'))}
              aria-label="Open site index"
              aria-keyshortcuts="Meta+K Control+K /"
              className="t-label group hidden items-center gap-2 opacity-60 transition-opacity hover:opacity-100 md:flex"
            >
              Index <kbd className="transition-colors group-hover:border-current">⌘K</kbd>
            </button>
            <span className="t-label hidden tabular-nums opacity-60 xl:inline" suppressHydrationWarning>
              {time ? `IST ${time}` : 'IST'}
            </span>
            <Magnetic className="hidden md:block">
              {isHome ? (
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    goSection('contact');
                  }}
                  className="group flex items-center gap-2 whitespace-nowrap border border-current/30 px-4 py-2 text-[0.88rem] transition-colors hover:bg-[var(--page-fg)] hover:text-[var(--page-bg)]"
                >
                  Let’s talk <Arrow className="transition-transform group-hover:translate-x-0.5" />
                </a>
              ) : (
                <TLink href="/#contact" className="group flex items-center gap-2 whitespace-nowrap border border-current/30 px-4 py-2 text-[0.88rem] transition-colors hover:bg-[var(--page-fg)] hover:text-[var(--page-bg)]" transition={{ label: 'Contact', color: 'var(--color-paper)', ink: 'var(--color-ink)' }}>
                  Let’s talk <Arrow />
                </TLink>
              )}
            </Magnetic>
            <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" className="t-label flex h-10 items-center gap-2 lg:hidden">
              <span>{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-[9px] w-5" aria-hidden>
                <span className={cx('absolute left-0 h-px w-full bg-current transition-transform duration-500', open ? 'top-1 rotate-45' : 'top-0')} />
                <span className={cx('absolute left-0 h-px w-full bg-current transition-transform duration-500', open ? 'top-1 -rotate-45' : 'top-2')} />
              </span>
            </button>
          </div>
        </div>
        {!isHome && <motion.div aria-hidden className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-[var(--page-accent)]" style={{ scaleX: progress }} />}
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-[var(--page-bg)] text-[var(--page-fg)] lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Menu" className="px-gutter mt-[calc(var(--nav-h)+4vh)] flex-1">
              <ul>
                {[{ id: 'top', label: 'Index', n: '00' }, ...SECTIONS].map((s, i) => (
                  <motion.li key={s.id} className="overflow-hidden border-b hairline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 + i * 0.05 }}>
                    {isHome ? (
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          if (s.id === 'top') {
                            setOpen(false);
                            if (lenis) lenis.scrollTo(0);
                            else window.scrollTo({ top: 0, behavior: 'smooth' });
                          } else goSection(s.id);
                        }}
                        className="flex items-baseline justify-between py-3.5"
                      >
                        <span className="text-[clamp(2.4rem,11vw,4.5rem)] leading-none font-medium tracking-[-0.045em]">{s.label}</span>
                        <span className="t-label opacity-45">{s.n}</span>
                      </a>
                    ) : (
                      <TLink href={s.id === 'top' ? '/' : `/#${s.id}`} onClick={() => setOpen(false)} className="flex items-baseline justify-between py-3.5" transition={{ label: s.label, color: 'var(--color-paper)', ink: 'var(--color-ink)' }}>
                        <span className="text-[clamp(2.4rem,11vw,4.5rem)] leading-none font-medium tracking-[-0.045em]">{s.label}</span>
                        <span className="t-label opacity-45">{s.n}</span>
                      </TLink>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="px-gutter t-label flex items-center justify-between pb-8 opacity-60">
              <span suppressHydrationWarning>{time ? `IST ${time}` : 'IST'}</span>
              <button type="button" onClick={() => { setOpen(false); setTimeout(() => window.dispatchEvent(new Event('index:open')), 450); }}>Search</button>
              <a href={`mailto:${site.email}`}>Email</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
