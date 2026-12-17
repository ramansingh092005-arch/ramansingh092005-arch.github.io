'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const commands = [
  { label: 'Home', detail: 'Back to the introduction', href: '#top', keys: 'home' },
  { label: 'Selected work', detail: 'Nyayika, AasPaas and NagarVaani', href: '#work', keys: 'projects products' },
  { label: 'Systems', detail: 'Explore architecture and data flows', href: '#systems', keys: 'architecture backend' },
  { label: 'GitHub activity', detail: 'Repositories and contribution history', href: '#github', keys: 'code open source' },
  { label: 'Research', detail: 'Papers and research directions', href: '#research', keys: 'ieee paper worldquant' },
  { label: 'Experience', detail: 'Recognition, education and skills', href: '#record', keys: 'resume awards' },
  { label: 'Contact', detail: 'Start a conversation', href: '#contact', keys: 'email hire' },
  { label: 'GitHub profile', detail: 'Open source repositories', href: 'https://github.com/ramansingh092005-arch', keys: 'external code' },
  { label: 'LinkedIn', detail: 'Professional profile', href: 'https://www.linkedin.com/in/utkarsh-singh-a07966274/', keys: 'external network' },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const filtered = useMemo(() => commands.filter((item) => `${item.label} ${item.detail} ${item.keys}`.toLowerCase().includes(query.toLowerCase())), [query]);

  const openPalette = () => {
    setQuery('');
    setOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((value) => {
          if (value) return false;
          setQuery('');
          return true;
        });
      }
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    if (href === '#top') window.scrollTo({ top: 0, behavior: 'smooth' });
    else document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <button type="button" onClick={openPalette} aria-label="Open command menu" className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 rounded-full border hairline bg-[var(--page-bg)]/90 px-4 py-3 text-xs shadow-xl backdrop-blur-xl transition-transform hover:-translate-y-1 md:flex">
        <span className="t-label opacity-70">Quick jump</span>
        <kbd className="rounded border hairline px-1.5 py-0.5 font-mono opacity-60">⌘ K</kbd>
      </button>
      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center bg-black/65 px-4 pt-[15vh] backdrop-blur-sm" onMouseDown={(event) => event.target === event.currentTarget && setOpen(false)}>
          <section role="dialog" aria-modal="true" aria-label="Command menu" className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-[#111114] text-[#f0eee9] shadow-2xl">
            <div className="border-b border-white/10 p-4">
              <label htmlFor="command-search" className="sr-only">Search sections and links</label>
              <input id="command-search" ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, sections, links…" className="w-full bg-transparent py-2 text-lg outline-none placeholder:text-white/35" />
              <p className="t-label mt-2 opacity-40">Navigate anywhere · Esc to close</p>
            </div>
            <div className="max-h-[52vh] overflow-y-auto p-2">
              {filtered.length ? filtered.map((item) => (
                <button key={item.label} type="button" onClick={() => go(item.href)} className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-3 text-left transition-colors hover:bg-white/8 focus-visible:bg-white/8">
                  <span><span className="block text-sm">{item.label}</span><span className="mt-1 block text-xs text-white/45">{item.detail}</span></span>
                  <span aria-hidden className="text-white/35">↗</span>
                </button>
              )) : <p className="px-4 py-8 text-sm text-white/45">No matching destination.</p>}
            </div>
            <div className="flex items-center justify-between border-t border-white/10 px-4 py-3">
              <span className="t-label opacity-40">Utkarsh Singh</span>
              <span className="t-label opacity-40">Type to filter · Esc close</span>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
