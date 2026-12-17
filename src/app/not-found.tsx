import { TLink } from '@/components/providers/PageTransition';

export default function NotFound() {
  return (
    <section className="px-gutter flex min-h-[100svh] flex-col justify-end pb-[12vh]">
      <p className="t-label mb-6 opacity-55">404 · Not on the record</p>
      <h1 className="t-display">This page <span className="t-serif italic text-[var(--page-accent)]">doesn’t</span> exist.</h1>
      <TLink href="/" className="link-draw mt-10 self-start text-[1.1rem]">Back to the index →</TLink>
    </section>
  );
}
