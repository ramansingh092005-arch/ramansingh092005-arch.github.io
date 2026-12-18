import { RevealText, FadeIn } from '@/components/ui/Reveal';
import { ThemeZone } from '@/components/ui/Interactive';
import { NyayikaChapter } from './chapters/NyayikaChapter';
import { AaspaasChapter } from './chapters/AaspaasChapter';
import { NagarvaaniChapter } from './chapters/NagarvaaniChapter';

/** Three products, three art directions. Each chapter switches the page palette as it takes the screen. */
export function Work() {
  return (
    <div id="work" className="scroll-mt-[var(--nav-h)]">
      <ThemeZone theme="default" aria-labelledby="work-title" className="px-gutter pb-[10vh]">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline pt-8">
          <div className="col-span-12 md:col-span-3">
            <p className="t-label opacity-55"><span className="bracket">01</span>Selected work</p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <RevealText id="work-title" as="h2" className="t-h1 max-w-[14ch]" text="Three products, / each replacing *something on paper.*" />
            <FadeIn delay={0.15} className="t-lede mt-8 max-w-[46ch] opacity-75">
              <p>A law office, a corner shop and a grievance desk share almost nothing, so each gets its own design language here, the way each got its own architecture.</p>
            </FadeIn>
          </div>
        </div>
      </ThemeZone>
      <NyayikaChapter />
      <AaspaasChapter />
      <NagarvaaniChapter />
    </div>
  );
}
