import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpenCheck, Calculator, X } from 'lucide-react';
import { useState } from 'react';
import { MathText } from '@/components/math/MathText';
import type { ArenaQuestion } from '@/data/cele-mock';

interface SolutionDrawerProps {
  open: boolean;
  onClose: () => void;
  question: ArenaQuestion;
}

export function SolutionDrawer({ open, onClose, question }: SolutionDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [tab, setTab] = useState<'analytical' | 'calctech'>('analytical');

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Solution Drawer"
          className="fixed inset-0 z-50 flex items-end justify-end lg:items-stretch"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close solution drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-bg/70 backdrop-blur-sm"
          />

          {/* Slide-up mobile sheet / right-side desktop drawer */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: 40, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[85dvh] w-full flex-col border-t border-line bg-surface/95 backdrop-blur-2xl lg:max-h-dvh lg:w-[460px] lg:border-l lg:border-t-0"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line/70 px-5 py-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
                  {question.subject} · {question.topic}
                </p>
                <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                  Solution Dossier
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close solution drawer"
                className="clip-chamfer-sm flex h-9 w-9 cursor-pointer items-center justify-center bg-surface-2 text-muted transition-colors hover:text-primary-text"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="grid grid-cols-2 gap-2 border-b border-line/70 p-4">
              <button
                type="button"
                onClick={() => setTab('analytical')}
                className={[
                  'clip-chamfer-sm flex min-h-10 cursor-pointer items-center justify-center gap-2 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                  tab === 'analytical'
                    ? 'bg-accent text-on-accent'
                    : 'bg-surface-2 text-muted hover:text-text',
                ].join(' ')}
              >
                <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Analytical
              </button>
              <button
                type="button"
                onClick={() => setTab('calctech')}
                className={[
                  'clip-chamfer-sm flex min-h-10 cursor-pointer items-center justify-center gap-2 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                  tab === 'calctech'
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-2 text-muted hover:text-text',
                ].join(' ')}
              >
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                CalcTech
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              {tab === 'analytical'
                ? question.derivationSteps.map((step) => (
                    <div
                      key={step.title}
                      className="clip-chamfer-sm border border-line/70 bg-surface-2/80 p-4"
                    >
                      <h3 className="font-hud text-xs font-bold uppercase tracking-wider text-accent-text">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.text}</p>
                      {step.latex && (
                        <div className="mt-3 border border-line/60 bg-bg/70 px-3 py-2 text-center">
                          <MathText latex={step.latex} displayMode />
                        </div>
                      )}
                    </div>
                  ))
                : question.calcTech.map((guide) => (
                    <div
                      key={guide.model}
                      className="clip-chamfer-sm border border-line/70 bg-surface-2/80 p-4"
                    >
                      <span className="clip-chamfer-sm bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-primary-text">
                        Casio {guide.model}
                      </span>
                      <p className="mt-2 text-sm text-muted">{guide.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {guide.keys.map((keycap, idx) => (
                          <kbd
                            key={`${guide.model}-${idx}`}
                            className="clip-chamfer-sm border border-line bg-bg px-2.5 py-1 font-mono text-xs font-bold text-text"
                          >
                            {keycap}
                          </kbd>
                        ))}
                      </div>
                    </div>
                  ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
