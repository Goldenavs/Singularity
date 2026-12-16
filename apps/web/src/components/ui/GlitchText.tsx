import { useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '../game/cn';

export type GlitchVariant = 'heading' | 'subheading' | 'body';

interface GlitchTextProps {
  /** Plain text string (required for heading slice-glitch pseudo-layers) or rich children for body. */
  text?: string;
  children?: ReactNode;
  as?: 'h2' | 'h3' | 'p' | 'span' | 'li';
  variant?: GlitchVariant;
  className?: string;
}

const VARIANT_CLASS: Record<GlitchVariant, string> = {
  heading: 'glitch-reveal glitch-reveal-heading',
  subheading: 'glitch-reveal-subheading',
  body: 'glitch-reveal-body',
};

export function GlitchText({
  text,
  children,
  as = 'h2',
  variant = 'heading',
  className,
}: GlitchTextProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();
  const [triggerCount, setTriggerCount] = useState(0);
  const wasInViewRef = useRef(false);

  useEffect(() => {
    if (inView && !wasInViewRef.current) {
      setTriggerCount((n) => n + 1);
    }
    wasInViewRef.current = inView;
  }, [inView]);

  const Tag = as;
  const content = children ?? text;
  const isActive = inView && !prefersReducedMotion;

  return (
    <div ref={ref} className={as === 'span' ? 'inline-block' : 'block'}>
      <Tag
        key={triggerCount}
        data-text={variant === 'heading' ? (text ?? '') : undefined}
        data-active={isActive ? 'true' : 'false'}
        className={cn(
          VARIANT_CLASS[variant],
          !inView && !prefersReducedMotion && 'opacity-0',
          className,
        )}
      >
        {content}
      </Tag>
    </div>
  );
}
