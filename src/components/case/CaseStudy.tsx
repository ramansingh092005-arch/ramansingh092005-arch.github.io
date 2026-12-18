import type { Project } from '@/content/projects';
import { ThemeReset } from '@/components/site/ThemeReset';
import { CaseNyayika } from './CaseNyayika';
import { CaseAaspaas } from './CaseAaspaas';
import { CaseNagarvaani } from './CaseNagarvaani';
import { ChapterRail } from './ChapterRail';

const CASES = { nyayika: CaseNyayika, aaspaas: CaseAaspaas, nagarvaani: CaseNagarvaani } as const;

export function CaseStudy({ slug }: { slug: Project['slug'] }) {
  const Case = CASES[slug];
  return (
    <>
      <ThemeReset theme={slug} />
      <Case />
      <ChapterRail key={slug} />
    </>
  );
}
