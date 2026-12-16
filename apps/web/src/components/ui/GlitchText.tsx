import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../game/cn';

interface GlitchTextProps {
  text: string;
  as?: 'h2' | 'h3' | 'p' | 'span';
  className?: string;
}

export function GlitchText({ text, as = 'h2', className }: GlitchTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();

  const Tag = as;

  return (
    <div ref={ref} className="inline-block">
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -6 }}
        animate={inView ? { opacity: 1, x: 0 } : undefined}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <Tag
          data-text={text}
          data-active={inView && !prefersReducedMotion ? 'true' : 'false'}
          className={cn('glitch-reveal', className)}
        >
          {text}
        </Tag>
      </motion.div>
    </div>
  );
}
