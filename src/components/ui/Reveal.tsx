'use client';

import { motion, useInView, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Fragment, useRef, type ElementType, type ReactNode } from 'react';
import { cx } from '@/lib/hooks';

/** Splits "plain *emphasis* plain" into segments; emphasis renders in the italic serif. */
function segments(text: string) {
  return text.split(/(\*[^*]+\*)/g).filter(Boolean).map((s) => (s.startsWith('*') ? { em: true, s: s.slice(1, -1) } : { em: false, s }));
}

type RevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
  emClassName?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  /** Render a <br> where the text contains "/" surrounded by spaces. */
  breaks?: boolean;
  id?: string;
};

/**
 * Word-by-word masked reveal: each word rises out of its own clipping box when the heading enters view.
 * Screen readers get the plain sentence once (aria-label); the animated copy is hidden from them.
 */
export function RevealText({ text, as: Tag = 'h2', className, emClassName = 't-serif italic', delay = 0, stagger = 0.045, once = true, breaks = true, id }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once, margin: '0px 0px -12% 0px' });
  const plain = text.replace(/\*/g, '').replace(/ \/ /g, ' ');
  let i = 0;
  const lines = breaks ? text.split(' / ') : [text];
  return (
    <Tag ref={ref} id={id} className={className} aria-label={plain}>
      {lines.map((line, li) => (
        <Fragment key={li}>
          <span aria-hidden className="block">
            {segments(line).flatMap((seg, si) =>
              seg.s.split(/(\s+)/).map((w, wi) => {
                if (!w) return null;
                if (/^\s+$/.test(w)) return <Fragment key={`${si}-${wi}`}> </Fragment>;
                const d = delay + i++ * stagger;
                return (
                  <span key={`${si}-${wi}`} className="inline-block overflow-hidden pb-[0.08em] align-top -mb-[0.08em]">
                    <motion.span
                      className={cx('word inline-block will-change-transform', seg.em && emClassName)}
                      initial={{ y: '108%' }}
                      animate={inView ? { y: '0%' } : { y: '108%' }}
                      transition={{ duration: 1.05, delay: d, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {w}
                    </motion.span>
                  </span>
                );
              }),
            )}
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}

/** Fade + rise on enter. */
export function FadeIn({ children, className, delay = 0, y = 24, as = 'div' }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: 'div' | 'li' | 'section' | 'p' }) {
  const M = motion[as] as typeof motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </M>
  );
}

/** A paragraph whose words brighten one by one as it scrolls through the viewport. */
export function ScrubText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = segments(text).flatMap((seg) => seg.s.split(/\s+/).filter(Boolean).map((w) => ({ w, em: seg.em })));
  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, '')}>
      {words.map((x, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} em={x.em}>
          {x.w}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range, em }: { children: string; progress: MotionValue<number>; range: [number, number]; em: boolean }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span aria-hidden style={{ opacity }} className={cx(em && 't-serif italic')}>
        {children}
      </motion.span>{' '}
    </>
  );
}
