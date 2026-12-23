import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Coins,
  Flag,
  RotateCcw,
  Scissors,
  ScrollText,
  Shield,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { BossBar } from '@/components/game/BossBar';
import { HorizonSentinel, type SentinelReaction } from '@/components/game/HorizonSentinel';
import { HpHearts } from '@/components/game/HpHearts';
import { MathText } from '@/components/math/MathText';
import { Button } from '@/components/ui/Button';
import { HudCard } from '@/components/ui/HudCard';
import { ARENA_QUESTIONS } from '@/data/cele-mock';
import { SingularityAmbientCanvas } from '@/features/landing/SingularityAmbientCanvas';
import { SolutionDrawer } from './SolutionDrawer';

type ArenaMode = 'sprint' | 'deep' | 'boss' | 'summary';
const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

function inferInitialMode(sessionId?: string): ArenaMode {
  if (!sessionId) return 'sprint';
  if (sessionId.startsWith('boss')) return 'boss';
  if (sessionId.startsWith('deep')) return 'deep';
  return 'sprint';
}

export function ArenaPage() {
  const { sessionId } = useParams();
  const [mode, setMode] = useState<ArenaMode>(() => inferInitialMode(sessionId));
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [hp, setHp] = useState(3);
  const [bossHp, setBossHp] = useState(1200);
  const [bossReaction, setBossReaction] = useState<SentinelReaction>('idle');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [flagged, setFlagged] = useState(false);
  const [cutIndices, setCutIndices] = useState<number[]>([]);
  const [shieldActive, setShieldActive] = useState(false);

  const currentQuestion = ARENA_QUESTIONS[questionIdx % ARENA_QUESTIONS.length]!;

  const handleSelectChoice = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      if (mode === 'boss') {
        setBossHp((prev) => Math.max(0, prev - 350));
        setBossReaction('hit');
        window.setTimeout(() => setBossReaction('idle'), 420);
      }
    } else if (!shieldActive) {
      setHp((prev) => Math.max(0, prev - 1));
      if (mode === 'boss') {
        setBossReaction('miss');
        window.setTimeout(() => setBossReaction('idle'), 420);
      }
    } else {
      setShieldActive(false);
    }
  };

  const handleNext = () => {
    if (questionIdx + 1 >= ARENA_QUESTIONS.length) {
      setMode('summary');
      return;
    }
    setQuestionIdx((i) => i + 1);
    setSelectedChoice(null);
    setCutIndices([]);
    setFlagged(false);
  };

  const handleFiftyFifty = () => {
    if (cutIndices.length > 0 || selectedChoice !== null) return;
    const wrong = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctIndex);
    setCutIndices(wrong.slice(0, 2));
  };

  const handleRestart = () => {
    setQuestionIdx(0);
    setSelectedChoice(null);
    setHp(3);
    setBossHp(1200);
    setCutIndices([]);
    setShieldActive(false);
    setFlagged(false);
    setMode(inferInitialMode(sessionId));
  };

  return (
    <div className="relative min-h-dvh w-full text-text">
      <SingularityAmbientCanvas />

      <div className="relative z-10 flex min-h-dvh flex-col px-4 py-5 sm:px-6 lg:px-10">
        {/* Top Arena HUD */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line/70 pb-4">
          <div className="flex items-center gap-3">
            <Link
              to="/quests/ce"
              className="clip-chamfer-sm inline-flex min-h-10 items-center gap-2 bg-surface/85 px-3 py-2 font-hud text-xs font-bold uppercase tracking-wider text-muted transition-colors hover:text-primary-text"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Exit Hub</span>
            </Link>
            <span className="hidden font-mono text-xs uppercase text-dim sm:inline">
              {currentQuestion.subject} · Item {questionIdx + 1}/{ARENA_QUESTIONS.length}
            </span>
          </div>

          {/* UI Preview Mode Switcher */}
          <div
            role="tablist"
            aria-label="Arena UI preview modes"
            className="clip-chamfer-sm flex flex-wrap items-center gap-1 bg-surface/85 p-1 backdrop-blur-xl"
          >
            {(
              [
                { id: 'sprint', label: 'Sprint' },
                { id: 'deep', label: 'Deep Solving' },
                { id: 'boss', label: 'Boss Battle' },
                { id: 'summary', label: 'Summary' },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={mode === m.id}
                onClick={() => setMode(m.id)}
                className={[
                  'clip-chamfer-sm cursor-pointer px-3 py-1.5 font-hud text-[11px] font-bold uppercase tracking-wider transition-colors',
                  mode === m.id
                    ? 'bg-accent text-on-accent'
                    : 'text-muted hover:bg-surface-2 hover:text-text',
                ].join(' ')}
              >
                {m.label}
              </button>
            ))}
          </div>

          {/* Integrity Hearts & Timer */}
          <div className="flex items-center gap-4">
            <HpHearts hp={hp} maxHp={3} />
            <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface/85 px-3 py-1.5 font-mono text-xs font-bold text-primary-text">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">{mode === 'sprint' ? '00:48' : '02:14'}</span>
            </span>
          </div>
        </header>

        {/* Main Arena Workspace */}
        <main className="flex flex-1 items-center justify-center py-6">
          <AnimatePresence mode="wait">
            {mode === 'summary' ? (
              <motion.div
                key="summary"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="w-full max-w-2xl"
              >
                <HudCard reticles grid>
                  <div className="space-y-6 text-center">
                    <span className="clip-chamfer-sm inline-block bg-success/15 px-3 py-1 font-hud text-xs font-bold uppercase tracking-[0.16em] text-success">
                      Session Telemetry Locked
                    </span>
                    <h1 className="font-display text-3xl font-extrabold uppercase tracking-[0.08em] text-text">
                      Arena Complete
                    </h1>

                    <div className="grid grid-cols-3 gap-3">
                      <div className="clip-chamfer-sm border border-line bg-surface-2 p-4">
                        <TrendingUp className="mx-auto h-5 w-5 text-success" aria-hidden="true" />
                        <p className="tabular-nums mt-2 font-mono text-xl font-extrabold text-success">
                          +24 ELO
                        </p>
                        <p className="font-hud text-[11px] uppercase tracking-wider text-dim">
                          Course Rating
                        </p>
                      </div>
                      <div className="clip-chamfer-sm border border-line bg-surface-2 p-4">
                        <CheckCircle2
                          className="mx-auto h-5 w-5 text-accent-text"
                          aria-hidden="true"
                        />
                        <p className="tabular-nums mt-2 font-mono text-xl font-extrabold text-text">
                          100%
                        </p>
                        <p className="font-hud text-[11px] uppercase tracking-wider text-dim">
                          Accuracy
                        </p>
                      </div>
                      <div className="clip-chamfer-sm border border-line bg-surface-2 p-4">
                        <Coins className="mx-auto h-5 w-5 text-primary-text" aria-hidden="true" />
                        <p className="tabular-nums mt-2 font-mono text-xl font-extrabold text-primary-text">
                          +85
                        </p>
                        <p className="font-hud text-[11px] uppercase tracking-wider text-dim">
                          Study Coins
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <Button
                        variant="primary"
                        onClick={handleRestart}
                        icon={<RotateCcw className="h-4 w-4" />}
                      >
                        Run Again
                      </Button>
                      <Link to="/quests/ce">
                        <Button variant="secondary" icon={<ArrowLeft className="h-4 w-4" />}>
                          Return to Hub
                        </Button>
                      </Link>
                    </div>
                  </div>
                </HudCard>
              </motion.div>
            ) : (
              <motion.div
                key={`arena-${mode}-${currentQuestion.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className={[
                  'grid w-full items-center gap-6',
                  mode === 'boss' ? 'lg:grid-cols-12 lg:gap-10' : 'max-w-4xl',
                ].join(' ')}
              >
                {/* Question & Choices Column */}
                <div
                  className={
                    mode === 'boss' ? 'order-2 space-y-5 lg:order-1 lg:col-span-7' : 'space-y-5'
                  }
                >
                  <HudCard reticles>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/60 pb-3">
                      <div className="flex items-center gap-2">
                        <span className="clip-chamfer-sm bg-accent/15 px-2.5 py-0.5 font-mono text-xs font-bold text-accent-text">
                          {currentQuestion.subject}
                        </span>
                        <span className="font-hud text-xs font-semibold uppercase tracking-wider text-muted">
                          {currentQuestion.topic}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFlagged((f) => !f)}
                        className={[
                          'inline-flex cursor-pointer items-center gap-1.5 font-hud text-xs font-semibold uppercase tracking-wider transition-colors',
                          flagged ? 'text-warning' : 'text-dim hover:text-text',
                        ].join(' ')}
                      >
                        <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{flagged ? 'Flagged' : 'Flag'}</span>
                      </button>
                    </div>

                    <p className="mt-4 text-base font-medium leading-[1.65] text-text sm:text-lg">
                      {currentQuestion.prompt}
                    </p>

                    {currentQuestion.formula && (
                      <div className="mt-4 border border-line bg-surface-2 px-4 py-3 text-center">
                        <MathText latex={currentQuestion.formula} displayMode />
                      </div>
                    )}
                  </HudCard>

                  {/* 4 Chamfered Answer Blades */}
                  <div
                    className="grid gap-3 sm:grid-cols-2"
                    role="group"
                    aria-label="Answer choices"
                  >
                    {currentQuestion.choices.map((choice, idx) => {
                      const isCut = cutIndices.includes(idx);
                      const isSelected = selectedChoice === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const showRight = selectedChoice !== null && isCorrect;
                      const showWrong = isSelected && !isCorrect;

                      const borderClass = showRight
                        ? 'bg-success'
                        : showWrong
                          ? 'bg-danger'
                          : 'bg-line hover:bg-accent';

                      return (
                        <button
                          key={choice}
                          type="button"
                          disabled={selectedChoice !== null || isCut}
                          onClick={() => handleSelectChoice(idx)}
                          className={[
                            'group clip-chamfer-sm flex w-full cursor-pointer p-px text-left transition-all disabled:cursor-default',
                            borderClass,
                            isCut && 'opacity-30',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                        >
                          <span className="clip-chamfer-sm relative flex min-h-14 w-full items-center gap-3 overflow-hidden bg-surface-2 px-4 py-3 transition-colors group-hover:bg-surface">
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
                            />
                            <span
                              className={[
                                'clip-chamfer-sm relative z-10 flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-bold',
                                showRight
                                  ? 'bg-success text-on-primary'
                                  : showWrong
                                    ? 'bg-danger text-text'
                                    : 'bg-surface text-muted group-hover:text-accent-text',
                              ].join(' ')}
                            >
                              {CHOICE_LETTERS[idx]}
                            </span>
                            <span className="hover-glitch-once relative z-10 flex-1 text-sm font-medium text-text sm:text-base">
                              {choice}
                            </span>
                            {showRight && (
                              <CheckCircle2 className="relative z-10 h-4 w-4 text-success" />
                            )}
                            {showWrong && <XCircle className="relative z-10 h-4 w-4 text-danger" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Tactical Power-Up Bar & Action Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(true)}
                        className="clip-chamfer-sm inline-flex min-h-10 cursor-pointer items-center gap-1.5 border border-line bg-surface-2 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:border-accent hover:text-accent-text"
                      >
                        <ScrollText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Formula Scroll</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleFiftyFifty}
                        disabled={cutIndices.length > 0 || selectedChoice !== null}
                        className="clip-chamfer-sm inline-flex min-h-10 cursor-pointer items-center gap-1.5 border border-line bg-surface-2 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:border-primary hover:text-primary-text disabled:opacity-40"
                      >
                        <Scissors className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>50/50 Cut</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setShieldActive((s) => !s)}
                        className={[
                          'clip-chamfer-sm inline-flex min-h-10 cursor-pointer items-center gap-1.5 border px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider transition-colors',
                          shieldActive
                            ? 'border-success bg-success/15 text-success'
                            : 'border-line bg-surface-2 text-muted hover:border-success hover:text-success',
                        ].join(' ')}
                      >
                        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{shieldActive ? 'Shield Armed' : 'Stability Shield'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        variant="accent"
                        size="sm"
                        onClick={() => setDrawerOpen(true)}
                        icon={<BookOpen className="h-4 w-4" />}
                      >
                        Solution
                      </Button>
                      {selectedChoice !== null && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={handleNext}
                          icon={<ArrowRight className="h-4 w-4" />}
                        >
                          {questionIdx + 1 >= ARENA_QUESTIONS.length ? 'Finish' : 'Next Item'}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Boss Column (Boss Battle mode only) */}
                {mode === 'boss' && (
                  <div className="order-1 flex flex-col items-center justify-center gap-6 lg:order-2 lg:col-span-5">
                    <div className="w-full max-w-sm">
                      <BossBar name="PSAD Colossus" hp={bossHp} maxHp={1200} />
                    </div>
                    <HorizonSentinel hpRatio={bossHp / 1200} reaction={bossReaction} />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <SolutionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        question={currentQuestion}
      />
    </div>
  );
}
