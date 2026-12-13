import { ArrowRight, CheckCircle2, RotateCcw, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { MathText } from '@/components/math/MathText';
import { Button } from '@/components/ui/Button';
import { HudCard } from '@/components/ui/HudCard';
import { DIAGNOSTIC_ITEMS } from '@/data/diagnostic-items';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

interface DiagnosticRunnerProps {
  onExit: () => void;
}

export function DiagnosticRunner({ onExit }: DiagnosticRunnerProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  const isComplete = index >= DIAGNOSTIC_ITEMS.length;
  const current = DIAGNOSTIC_ITEMS[index];

  const handleConfirm = () => {
    if (selected === null) return;
    setAnswers((prev) => [...prev, selected]);
    setSelected(null);
    setIndex((prev) => prev + 1);
  };

  const handleRestart = () => {
    setIndex(0);
    setAnswers([]);
    setSelected(null);
  };

  if (isComplete) {
    const score = answers.reduce(
      (acc, ans, i) => acc + (ans === DIAGNOSTIC_ITEMS[i]?.previewAnswerIndex ? 1 : 0),
      0,
    );
    // Provisional starting Elo clamped to 900–1100 per SRS 4.2
    const provisionalElo = 940 + score * 32;

    return (
      <div className="w-full max-w-xl">
        <HudCard grid reticles accentBorder="primary">
          <div className="flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 border border-accent/60 bg-surface-2 px-3 py-1 font-hud text-xs font-semibold uppercase tracking-[0.1em] text-accent-text">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Provisional · Based on 5 items
            </span>

            <p className="mt-5 font-hud text-xs font-semibold uppercase tracking-[0.12em] text-muted">
              Starting Course Elo
            </p>
            <div className="tabular-nums mt-1 font-mono text-5xl font-bold text-text">
              {provisionalElo}
            </div>

            <p className="mt-2 font-mono text-sm text-muted">
              Diagnostic Score:{' '}
              <span className="font-bold text-success">
                {score} / {DIAGNOSTIC_ITEMS.length}
              </span>
            </p>

            <p className="mt-4 max-w-md text-sm text-muted">
              Claim your Elo to lock in your progress, unlock ranked leaderboards, and begin your
              CELE progression.
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                to="/auth"
                variant="primary"
                size="lg"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Claim Your Elo
              </Button>
              <Button to="/quests/ce" variant="secondary" size="lg">
                Continue as Guest
              </Button>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-5 inline-flex cursor-pointer items-center gap-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-dim transition-colors hover:text-text"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Retake Preview
            </button>
          </div>
        </HudCard>
      </div>
    );
  }

  if (!current) return null;

  return (
    <div className="w-full max-w-xl space-y-4 text-left">
      {/* Top progress strip */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="clip-chamfer-sm bg-accent/20 px-2.5 py-1 font-hud text-xs font-semibold uppercase tracking-[0.1em] text-accent-text">
            {current.subject}
          </span>
          <span className="font-hud text-xs font-semibold uppercase tracking-wider text-muted">
            {current.topic}
          </span>
        </div>
        <span className="tabular-nums font-mono text-xs font-medium text-dim">
          ITEM {index + 1} / {DIAGNOSTIC_ITEMS.length}
        </span>
      </div>

      {/* 5 chamfered progress segments */}
      <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
        {DIAGNOSTIC_ITEMS.map((item, i) => (
          <span
            key={item.id}
            className={[
              'clip-chamfer-sm h-1.5 transition-colors',
              i < index ? 'bg-primary' : i === index ? 'bg-accent' : 'bg-line',
            ].join(' ')}
          />
        ))}
      </div>

      {/* Question card */}
      <HudCard reticles>
        <p className="text-[17px] leading-[1.6] font-medium text-text">{current.prompt}</p>
        {current.formula && (
          <div className="mt-4 border border-line bg-surface-2 px-4 py-3 text-center">
            <MathText latex={current.formula} displayMode />
          </div>
        )}
      </HudCard>

      {/* 4 chamfered choice blades */}
      <div className="grid gap-2.5" role="radiogroup" aria-label="Answer choices">
        {current.choices.map((choice, choiceIdx) => {
          const isSelected = selected === choiceIdx;
          return (
            <button
              key={choice}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelected(choiceIdx)}
              className={[
                'clip-chamfer-sm group flex w-full cursor-pointer p-px text-left transition-colors',
                isSelected ? 'bg-accent' : 'bg-line hover:bg-accent/70',
              ].join(' ')}
            >
              <span
                className={[
                  'clip-chamfer-sm flex min-h-12 w-full items-center gap-3 px-3.5 py-2.5 transition-colors',
                  isSelected ? 'bg-surface-2 text-text' : 'bg-surface text-text',
                ].join(' ')}
              >
                <span
                  className={[
                    'clip-chamfer-sm flex h-7 w-8 shrink-0 items-center justify-center font-mono text-xs font-bold',
                    isSelected
                      ? 'bg-accent text-on-accent'
                      : 'bg-surface-2 text-muted group-hover:text-accent-text',
                  ].join(' ')}
                >
                  {CHOICE_LETTERS[choiceIdx]}
                </span>
                <span className="flex-1 text-sm sm:text-base">{choice}</span>
                {isSelected && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {/* Action bar */}
      <div className="flex items-center justify-between gap-3 pt-1">
        <Button variant="ghost" size="sm" onClick={onExit}>
          Back
        </Button>
        <Button
          variant="primary"
          size="md"
          disabled={selected === null}
          onClick={handleConfirm}
          icon={<ArrowRight className="h-4 w-4" />}
        >
          {index + 1 === DIAGNOSTIC_ITEMS.length ? 'Finish Diagnostic' : 'Next Item'}
        </Button>
      </div>
    </div>
  );
}
