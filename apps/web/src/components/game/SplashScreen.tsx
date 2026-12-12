import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import { SingularityEmblem } from './SingularityEmblem';

const TAGLINE = 'REACH YOUR SINGULARITY.';
const SCRAMBLE_CHARS = '0123456789ABCDEF/\\-_';
const SPLASH_DURATION_MS = 1650;
const REDUCED_DURATION_MS = 450;

interface SplashScreenProps {
  onComplete?: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [decodedText, setDecodedText] = useState(() => (prefersReducedMotion ? TAGLINE : ''));

  const dismiss = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(
      dismiss,
      prefersReducedMotion ? REDUCED_DURATION_MS : SPLASH_DURATION_MS,
    );

    const handleKeyDown = () => dismiss();
    window.addEventListener('keydown', handleKeyDown, { once: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [dismiss, prefersReducedMotion, visible]);

  useEffect(() => {
    if (!visible || prefersReducedMotion) {
      setDecodedText(TAGLINE);
      return;
    }

    let frame = 0;
    const totalFrames = 18;
    const interval = window.setInterval(() => {
      frame += 1;
      const revealCount = Math.floor((frame / totalFrames) * TAGLINE.length);
      const next = TAGLINE.split('')
        .map((ch, idx) => {
          if (ch === ' ' || idx < revealCount) return ch;
          return SCRAMBLE_CHARS[(idx * 7 + frame * 3) % SCRAMBLE_CHARS.length];
        })
        .join('');
      setDecodedText(next);
      if (frame >= totalFrames) {
        window.clearInterval(interval);
        setDecodedText(TAGLINE);
      }
    }, 45);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion, visible]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          data-theme="dark"
          role="dialog"
          aria-label="Singularity splash screen"
          onClick={dismiss}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.03 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.32, ease: 'easeOut' }}
          className="splash-starfield fixed inset-0 z-50 flex cursor-pointer select-none flex-col items-center justify-center overflow-hidden bg-bg px-6 text-text"
        >
          {/* Concentric orbital reticle rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute h-[min(92vw,560px)] w-[min(92vw,560px)] text-line/70"
            fill="none"
          >
            <g className="animate-orbit-slow origin-center">
              <circle
                cx="300"
                cy="300"
                r="260"
                stroke="currentColor"
                strokeWidth="1"
                strokeDasharray="4 10"
              />
              <circle cx="300" cy="40" r="3" fill="var(--primary)" />
            </g>
            <g className="animate-orbit-reverse origin-center">
              <circle
                cx="300"
                cy="300"
                r="190"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="18 8 2 8"
              />
              <circle cx="490" cy="300" r="2.5" fill="var(--accent)" />
            </g>
            <circle cx="300" cy="300" r="120" stroke="currentColor" strokeWidth="0.75" />
            <line x1="300" y1="20" x2="300" y2="52" stroke="var(--line)" strokeWidth="1" />
            <line x1="300" y1="548" x2="300" y2="580" stroke="var(--line)" strokeWidth="1" />
            <line x1="20" y1="300" x2="52" y2="300" stroke="var(--line)" strokeWidth="1" />
            <line x1="548" y1="300" x2="580" y2="300" stroke="var(--line)" strokeWidth="1" />
          </svg>

          {/* Emblem + glitch wordmark */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.72, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <SingularityEmblem size="xl" showTicks />
            </motion.div>

            <motion.h1
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-8 font-display text-3xl font-extrabold uppercase tracking-[0.14em] text-text sm:text-5xl"
            >
              <span className="glitch-word" data-text={APP_NAME.toUpperCase()}>
                {APP_NAME.toUpperCase()}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="tabular-nums mt-3 min-h-5 font-mono text-xs tracking-[0.2em] text-muted sm:text-sm"
            >
              {decodedText}
            </motion.p>
          </div>

          <span className="absolute bottom-8 font-hud text-[11px] font-semibold uppercase tracking-[0.18em] text-dim">
            Tap anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
