import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, ArrowDown, CheckCircle2, Compass, Lightbulb, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { BossBar } from '@/components/game/BossBar';
import { HorizonSentinel, type SentinelReaction } from '@/components/game/HorizonSentinel';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { SingularityPortal } from '@/components/game/SingularityPortal';
import { MathText } from '@/components/math/MathText';
import { HudCard } from '@/components/ui/HudCard';
import { DIAGNOSTIC_ITEMS } from '@/data/diagnostic-items';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;
const BOSS_MAX_HP = 900;
const BASE_DAMAGE = 300;
const TOTAL_STRIKES_NEEDED = 3;
const INTRO_DELAY_MS = 4500;
const INVASION_DURATION_MS = 2600;
const ANSWER_HINT_DELAY_MS = 2200;

interface DamageFloat {
  id: number;
  label: string;
  isCrit: boolean;
  isMiss?: boolean;
}

type StoryPhase = 'intro' | 'invading' | 'combat' | 'portal';

interface HeroCombatDemoProps {
  /** Optional initial phase override for tests. */
  initialPhase?: StoryPhase;
}

export function HeroCombatDemo({ initialPhase = 'intro' }: HeroCombatDemoProps) {
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<StoryPhase>(initialPhase);
  const [itemIndex, setItemIndex] = useState(0);
  const [bossHp, setBossHp] = useState(BOSS_MAX_HP);
  const [streak, setStreak] = useState(0);
  const [reaction, setReaction] = useState<SentinelReaction>('idle');
  const [lockedChoice, setLockedChoice] = useState<number | null>(null);
  const [showAnswerHighlight, setShowAnswerHighlight] = useState(false);
  const [damageFloat, setDamageFloat] = useState<DamageFloat | null>(null);

  const strikeTimerRef = useRef<number | null>(null);
  const floatIdRef = useRef(0);

  // Automatic story sequence: calm hero -> glitch invasion -> combat
  useEffect(() => {
    if (phase === 'intro') {
      const id = window.setTimeout(
        () => setPhase(prefersReducedMotion ? 'combat' : 'invading'),
        prefersReducedMotion ? 800 : INTRO_DELAY_MS,
      );
      return () => window.clearTimeout(id);
    }
    if (phase === 'invading') {
      const id = window.setTimeout(() => setPhase('combat'), INVASION_DURATION_MS);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [phase, prefersReducedMotion]);

  // Delayed subtle highlight on the correct answer after a few seconds
  useEffect(() => {
    if (phase !== 'combat') {
      setShowAnswerHighlight(false);
      return undefined;
    }
    setShowAnswerHighlight(false);
    const id = window.setTimeout(() => {
      setShowAnswerHighlight(true);
    }, ANSWER_HINT_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [phase, itemIndex]);

  useEffect(() => {
    return () => {
      if (strikeTimerRef.current !== null) window.clearTimeout(strikeTimerRef.current);
    };
  }, []);

  const currentItem = DIAGNOSTIC_ITEMS[itemIndex % DIAGNOSTIC_ITEMS.length];

  const handleReset = () => {
    if (strikeTimerRef.current !== null) window.clearTimeout(strikeTimerRef.current);
    setItemIndex(0);
    setBossHp(BOSS_MAX_HP);
    setStreak(0);
    setReaction('idle');
    setLockedChoice(null);
    setShowAnswerHighlight(false);
    setDamageFloat(null);
    setPhase('combat');
  };

  const handleStrike = (choiceIdx: number) => {
    if (!currentItem || lockedChoice !== null || phase !== 'combat') return;

    setLockedChoice(choiceIdx);
    const isCorrect = choiceIdx === currentItem.previewAnswerIndex;
    floatIdRef.current += 1;

    if (isCorrect) {
      const nextStreak = streak + 1;
      const damage = nextStreak >= 2 ? 360 : BASE_DAMAGE;
      const nextBossHp = Math.max(0, bossHp - damage);

      setStreak(nextStreak);
      setBossHp(nextBossHp);
      setDamageFloat({
        id: floatIdRef.current,
        label: nextStreak >= 2 ? `-${damage} CRIT!` : `-${damage}`,
        isCrit: nextStreak >= 2,
      });

      if (nextBossHp <= 0) {
        setReaction('defeated');
        strikeTimerRef.current = window.setTimeout(() => {
          setPhase('portal');
        }, 560);
        return;
      }

      setReaction('hit');
      strikeTimerRef.current = window.setTimeout(() => {
        setReaction('idle');
        setLockedChoice(null);
        setItemIndex((i) => i + 1);
      }, 640);
    } else {
      setStreak(0);
      setReaction('miss');
      setDamageFloat({
        id: floatIdRef.current,
        label: 'DEFLECTED',
        isCrit: false,
        isMiss: true,
      });
      // Highlight the target immediately after a miss so the demo stays smooth
      setShowAnswerHighlight(true);

      strikeTimerRef.current = window.setTimeout(() => {
        setReaction('idle');
        setLockedChoice(null);
      }, 520);
    }
  };

  const strikesLanded = Math.min(
    TOTAL_STRIKES_NEEDED,
    Math.ceil((BOSS_MAX_HP - bossHp) / BASE_DAMAGE),
  );

  return (
    <div className="flex min-h-[calc(100dvh-4rem)] w-full flex-col justify-between">
      {/* Center stage */}
      <div className="flex flex-1 items-center justify-center py-4">
        <AnimatePresence mode="wait">
          {/* BEAT 1: CALM FULL-SCREEN SINGULARITY HERO */}
          {phase === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.4 }}
              onClick={() => setPhase('invading')}
              className="flex cursor-pointer flex-col items-center text-center"
            >
              <SingularityEmblem size="xl" showTicks />
              <h1 className="mt-8 font-display text-4xl font-extrabold uppercase tracking-[0.12em] text-text sm:text-6xl">
                {APP_NAME}
              </h1>
              <p className="mt-3 text-base text-muted sm:text-lg">Reach your singularity.</p>
            </motion.div>
          )}

          {/* BEAT 2: BOSS INVASION GLITCH INTERRUPTION */}
          {phase === 'invading' && (
            <motion.div
              key="invading"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col items-center text-center"
            >
              <div className="clip-chamfer-sm bg-danger p-px">
                <span className="clip-chamfer-sm inline-flex items-center gap-2 bg-surface px-4 py-1.5 font-hud text-xs font-bold uppercase tracking-[0.18em] text-danger">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Anomaly Detected
                </span>
              </div>

              <h1 className="mt-6 font-display text-3xl font-extrabold uppercase tracking-[0.14em] text-text sm:text-5xl">
                <span className="glitch-word" data-text="HORIZON SENTINEL">
                  HORIZON SENTINEL
                </span>
              </h1>

              <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-accent-text sm:text-sm">
                Breach sequence engaged · Answer to strike
              </p>
            </motion.div>
          )}

          {/* BEAT 3: MINIMAL 2-COLUMN COMBAT (QUESTION LEFT, BOSS RIGHT) */}
          {phase === 'combat' && currentItem && (
            <motion.div
              key="combat"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
              className="grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-10"
            >
              {/* LEFT (7 cols): Question + Clue + 4 Strike Choices */}
              <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-7">
                {/* Minimal 3-strike progress pips */}
                <div className="grid grid-cols-3 gap-2" aria-hidden="true">
                  {Array.from({ length: TOTAL_STRIKES_NEEDED }).map((_, i) => (
                    <span
                      key={i}
                      className={[
                        'clip-chamfer-sm h-1.5 transition-colors duration-300',
                        i < strikesLanded
                          ? 'bg-primary'
                          : i === strikesLanded
                            ? 'bg-accent'
                            : 'bg-line',
                      ].join(' ')}
                    />
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentItem.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: 14 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <HudCard reticles>
                      <p className="text-left text-base font-medium leading-[1.6] text-text sm:text-lg">
                        {currentItem.prompt}
                      </p>

                      {currentItem.formula && (
                        <div className="mt-4 border border-line bg-surface-2 px-4 py-3 text-center">
                          <MathText latex={currentItem.formula} displayMode />
                        </div>
                      )}

                      {/* Concise 1-line Clue */}
                      <div className="mt-4 flex items-start gap-2 border-t border-line/70 pt-3 text-left text-xs text-muted sm:text-sm">
                        <Lightbulb
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>
                          <strong className="font-hud uppercase tracking-wider text-accent-text">
                            Clue:{' '}
                          </strong>
                          {currentItem.clue}
                        </span>
                      </div>
                    </HudCard>

                    {/* 4 Chamfered Strike Blades */}
                    <div
                      className="grid gap-3 sm:grid-cols-2"
                      role="group"
                      aria-label="Choose an answer to strike"
                    >
                      {currentItem.choices.map((choice, choiceIdx) => {
                        const isPicked = lockedChoice === choiceIdx;
                        const isRight = choiceIdx === currentItem.previewAnswerIndex;
                        const showRight = lockedChoice !== null && isRight && isPicked;
                        const showWrong = isPicked && !isRight;
                        const isHinted = showAnswerHighlight && isRight && lockedChoice === null;

                        const borderClass = showRight
                          ? 'bg-success'
                          : showWrong
                            ? 'bg-danger'
                            : isHinted
                              ? 'bg-primary'
                              : 'bg-line hover:bg-accent';

                        return (
                          <button
                            key={choice}
                            type="button"
                            disabled={lockedChoice !== null}
                            onClick={() => handleStrike(choiceIdx)}
                            className={[
                              'group clip-chamfer-sm flex w-full cursor-pointer p-px text-left transition-all duration-300 disabled:cursor-default',
                              borderClass,
                              isHinted && 'drop-shadow-[0_0_12px_rgb(255_106_0/0.35)]',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                          >
                            <span className="clip-chamfer-sm relative flex min-h-13 w-full items-center gap-3 overflow-hidden bg-surface-2 px-4 py-3 transition-colors duration-200 group-hover:bg-surface">
                              <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
                              />
                              <span
                                className={[
                                  'clip-chamfer-sm relative z-10 flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-bold transition-colors',
                                  showRight
                                    ? 'bg-success text-on-primary'
                                    : showWrong
                                      ? 'bg-danger text-text'
                                      : isHinted
                                        ? 'bg-primary text-on-primary'
                                        : 'bg-surface text-muted group-hover:text-accent-text',
                                ].join(' ')}
                              >
                                {CHOICE_LETTERS[choiceIdx]}
                              </span>
                              <span className="hover-glitch-once relative z-10 flex-1 text-sm font-medium text-text sm:text-base">
                                {choice}
                              </span>
                              {isHinted && (
                                <span className="relative z-10 font-hud text-[10px] font-bold uppercase tracking-[0.12em] text-primary-text">
                                  Target
                                </span>
                              )}
                              {showRight && (
                                <CheckCircle2
                                  className="relative z-10 h-4 w-4 shrink-0 text-success"
                                  aria-hidden="true"
                                />
                              )}
                              {showWrong && (
                                <XCircle
                                  className="relative z-10 h-4 w-4 shrink-0 text-danger"
                                  aria-hidden="true"
                                />
                              )}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* RIGHT (5 cols): Horizon Sentinel + Boss HP Bar (open, uncluttered stage) */}
              <div className="order-1 flex flex-col items-center justify-center gap-6 lg:order-2 lg:col-span-5">
                <div className="w-full max-w-sm">
                  <BossBar name="Horizon Sentinel" hp={bossHp} maxHp={BOSS_MAX_HP} />
                </div>

                <div className="relative flex items-center justify-center py-2">
                  <HorizonSentinel hpRatio={bossHp / BOSS_MAX_HP} reaction={reaction} />

                  <AnimatePresence>
                    {damageFloat && (
                      <motion.div
                        key={damageFloat.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 12, scale: 0.85 }
                        }
                        animate={{ opacity: 1, y: -36, scale: 1 }}
                        exit={{ opacity: 0, y: -58 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className={[
                          'tabular-nums pointer-events-none absolute top-2 font-mono text-xl font-extrabold tracking-wider sm:text-2xl',
                          damageFloat.isMiss
                            ? 'text-danger'
                            : damageFloat.isCrit
                              ? 'text-primary-text'
                              : 'text-text',
                        ].join(' ')}
                      >
                        {damageFloat.label}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          )}

          {/* BEAT 4: BLACK-HOLE PORTAL UNLOCKED */}
          {phase === 'portal' && (
            <motion.div
              key="portal"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex w-full justify-center"
            >
              <SingularityPortal onReplay={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quiet bottom bar: Skip to Hub & Scroll to Mission */}
      <div className="flex w-full flex-wrap items-center justify-between gap-3 pt-4 text-xs">
        <Link
          to="/quests/ce"
          className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-primary-text"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Skip → Enter Hub</span>
        </Link>

        <a
          href="#mission"
          className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-[0.12em] text-dim transition-colors hover:text-accent-text"
        >
          <span>Explore Singularity</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
