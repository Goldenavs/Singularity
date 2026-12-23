import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Coins, RotateCcw, Shield, Target } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { MathText } from '@/components/math/MathText';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DAILY_QUESTS, MISTAKE_ITEMS, PLAYER_DOSSIER } from '@/data/cele-mock';

const LEITNER_BOXES = [
  { box: 1 as const, label: 'Box 1', interval: '+1d' },
  { box: 2 as const, label: 'Box 2', interval: '+3d' },
  { box: 3 as const, label: 'Box 3', interval: '+7d' },
] as const;

export function MissionsPage() {
  const [claimed, setClaimed] = useState<Record<string, boolean>>({});
  const [activeBox, setActiveBox] = useState<1 | 2 | 3>(1);

  const visibleMistakes = MISTAKE_ITEMS.filter((item) => item.box === activeBox);

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            Daily Operations &amp; Spaced Repetition
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Missions & Mistakes" />
          </h1>
        </div>
        <span className="font-mono text-xs text-dim">Resets daily at 00:00 PHT</span>
      </header>

      {/* Daily Quests */}
      <section aria-label="Daily quests" className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-primary-text" aria-hidden="true" />
          <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-text">
            <GlitchText as="span" variant="subheading" text="Daily Quests" />
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {DAILY_QUESTS.map((quest, idx) => {
            const isComplete = quest.progress >= quest.target;
            const isClaimed = Boolean(claimed[quest.id]);
            return (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <HudCard interactive reticles className="h-full">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-accent-text">
                          {quest.tag}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-primary-text">
                          <Coins className="h-3.5 w-3.5" aria-hidden="true" />+{quest.rewardCoins}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-extrabold uppercase tracking-[0.06em] text-text">
                        {quest.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-muted">{quest.description}</p>
                    </div>

                    <div className="space-y-3 pt-2">
                      <div className="space-y-1.5">
                        <div className="flex justify-between font-mono text-[11px] text-dim">
                          <span>Progress</span>
                          <span className="tabular-nums text-text">
                            {quest.progress}/{quest.target}
                          </span>
                        </div>
                        <ProgressBar
                          value={quest.progress}
                          max={quest.target}
                          tone={isComplete ? 'success' : 'primary'}
                          ariaLabel={`${quest.title} progress`}
                        />
                      </div>

                      {isComplete ? (
                        <Button
                          variant={isClaimed ? 'secondary' : 'primary'}
                          size="sm"
                          disabled={isClaimed}
                          onClick={() => setClaimed((prev) => ({ ...prev, [quest.id]: true }))}
                          className="w-full"
                          icon={<CheckCircle2 className="h-4 w-4" />}
                        >
                          {isClaimed ? 'Reward Claimed' : `Claim +${quest.rewardCoins} Coins`}
                        </Button>
                      ) : (
                        <Link to="/play/sprint-demo" className="block">
                          <Button variant="secondary" size="sm" className="w-full">
                            Launch Mission
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </HudCard>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Stability Shield Mastery Tracker */}
      <section aria-label="Stability shield tracker">
        <HudCard elevated reticles>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="clip-chamfer-sm flex h-10 w-10 shrink-0 items-center justify-center bg-success/15 text-success">
                <Shield className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.1em] text-text">
                  Stability Shield Forge
                </h2>
                <p className="mt-1 text-xs text-muted">
                  Clear 10 Mistakes Inbox items without hints to forge +1 Stability Shield (protects
                  streak &amp; integrity in Arena).
                </p>
              </div>
            </div>
            <div className="w-full space-y-1.5 sm:w-64">
              <div className="flex justify-between font-mono text-xs">
                <span className="text-muted">Owned: {PLAYER_DOSSIER.stabilityShields}</span>
                <span className="tabular-nums font-bold text-success">
                  {PLAYER_DOSSIER.stabilityProgress}/{PLAYER_DOSSIER.stabilityTarget}
                </span>
              </div>
              <ProgressBar
                value={PLAYER_DOSSIER.stabilityProgress}
                max={PLAYER_DOSSIER.stabilityTarget}
                tone="success"
                ariaLabel="Stability Shield progress"
              />
            </div>
          </div>
        </HudCard>
      </section>

      {/* Mistakes Inbox (Leitner Boxes 1 / 2 / 3) */}
      <section aria-label="Leitner mistakes inbox" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <RotateCcw className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-text">
              <GlitchText as="span" variant="subheading" text="Mistakes Inbox" />
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Leitner boxes"
            className="clip-chamfer-sm flex items-center gap-1 bg-surface/85 p-1 backdrop-blur-xl"
          >
            {LEITNER_BOXES.map((b) => {
              const count = MISTAKE_ITEMS.filter((m) => m.box === b.box).length;
              return (
                <button
                  key={b.box}
                  type="button"
                  role="tab"
                  aria-selected={activeBox === b.box}
                  onClick={() => setActiveBox(b.box)}
                  className={[
                    'clip-chamfer-sm cursor-pointer px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                    activeBox === b.box
                      ? 'bg-accent text-on-accent'
                      : 'text-muted hover:bg-surface-2 hover:text-text',
                  ].join(' ')}
                >
                  {b.label} <span className="font-mono opacity-80">({b.interval})</span> · {count}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {visibleMistakes.map((item) => (
            <HudCard key={item.id} interactive>
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="clip-chamfer-sm bg-danger/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-danger">
                      {item.subject}
                    </span>
                    <span className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                      {item.topic}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-warning">{item.dueLabel}</span>
                </div>

                <p className="text-sm leading-relaxed text-muted">{item.promptPreview}</p>

                {item.formula && (
                  <div className="border border-line/70 bg-surface-2 px-3 py-2 text-center">
                    <MathText latex={item.formula} displayMode />
                  </div>
                )}

                <div className="flex items-center justify-between border-t border-line/60 pt-3">
                  <span className="font-mono text-xs text-dim">
                    Logged misses: <strong className="text-text">{item.misses}</strong>
                  </span>
                  <Link to="/play/deep-mistake">
                    <Button
                      variant="accent"
                      size="sm"
                      icon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      Review Now
                    </Button>
                  </Link>
                </div>
              </div>
            </HudCard>
          ))}
        </div>
      </section>
    </div>
  );
}
