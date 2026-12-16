import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/Button';

interface SingularityPortalProps {
  onReplay: () => void;
}

export function SingularityPortal({ onReplay }: SingularityPortalProps) {
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const [warping, setWarping] = useState(false);

  const handleEnterPortal = () => {
    if (prefersReducedMotion) {
      navigate('/quests/ce');
      return;
    }
    setWarping(true);
    window.setTimeout(() => {
      navigate('/quests/ce');
    }, 560);
  };

  return (
    <>
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
        className="flex w-full flex-col items-center py-4 text-center"
      >
        <span className="clip-chamfer-sm bg-success/15 px-3.5 py-1 font-hud text-xs font-semibold uppercase tracking-[0.16em] text-success">
          Horizon Breached · Portal Open
        </span>

        {/* Swirling Black-Hole Event Horizon Portal */}
        <button
          type="button"
          onClick={handleEnterPortal}
          aria-label="Enter the Singularity portal"
          className="group relative my-8 flex h-52 w-52 cursor-pointer items-center justify-center sm:h-60 sm:w-60"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 220 220"
            className="animate-orbit-slow pointer-events-none absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)] text-line"
            fill="none"
          >
            <circle
              cx="110"
              cy="110"
              r="102"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="5 9"
            />
            <circle cx="110" cy="8" r="3" fill="var(--primary)" />
            <circle cx="110" cy="212" r="3" fill="var(--accent)" />
          </svg>

          <span
            className="accretion-ring animate-orbit-reverse flex h-full w-full items-center justify-center rounded-full p-2 transition-transform duration-300 group-hover:scale-105"
            style={{ boxShadow: 'var(--glow-primary), var(--glow-accent)' }}
          >
            <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-text/90 bg-bg">
              <span className="flex h-[68%] w-[68%] flex-col items-center justify-center rounded-full border border-accent/40 bg-bg">
                <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-primary-text">
                  ENTER
                </span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-widest text-dim">
                  SINGULARITY
                </span>
              </span>
            </span>
          </span>
        </button>

        <h2 className="font-display text-xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-2xl">
          The portal is open.
        </h2>
        <p className="mt-2 max-w-md text-sm text-muted">
          Step through to enter Singularity immediately — no login required.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button
            variant="primary"
            size="lg"
            onClick={handleEnterPortal}
            icon={<ArrowRight className="h-4 w-4" />}
          >
            Enter the Singularity
          </Button>
        </div>

        <button
          type="button"
          onClick={onReplay}
          className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-dim transition-colors hover:text-text"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Replay Encounter
        </button>
      </motion.div>

      {/* 0.55s Gravitational Warp-Zoom Transition Overlay */}
      <AnimatePresence>
        {warping && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-bg"
          >
            <motion.div
              initial={{ scale: 0.25, opacity: 0.9, rotate: 0 }}
              animate={{ scale: 14, opacity: 0, rotate: 180 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="accretion-ring h-40 w-40 rounded-full p-2"
            >
              <div className="h-full w-full rounded-full bg-bg" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
