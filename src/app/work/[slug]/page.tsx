import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects, getProject } from '@/content/projects';
import { CaseStudy } from '@/components/case/CaseStudy';

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: `${p.name}: ${p.domain}`,
    description: `${p.oneLiner} ${p.summary}`,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: { title: `${p.name}: ${p.oneLiner}`, description: p.summary, url: `/work/${p.slug}/`, images: [{ url: `/og-${p.slug}.png`, width: 1200, height: 630, alt: `${p.name}: ${p.oneLiner}` }] },
    twitter: { card: 'summary_large_image', images: [`/og-${p.slug}.png`] },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  return <CaseStudy slug={p.slug} />;
}
