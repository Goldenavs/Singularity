import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, CheckCircle2, Lightbulb, XCircle } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { BossBar } from '@/components/game/BossBar';
import { HorizonSentinel, type SentinelReaction } from '@/components/game/HorizonSentinel';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { MathText } from '@/components/math/MathText';
import { HudCard } from '@/components/ui/HudCard';
import { DIAGNOSTIC_ITEMS } from '@/data/diagnostic-items';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;
const BOSS_MAX_HP = 900;
const BASE_DAMAGE = 300;
const TOTAL_STRIKES_NEEDED = 3;
const INTRO_DELAY_MS = 4500;
const INVASION_DURATION_MS = 2200;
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
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<StoryPhase>(initialPhase);
  const [itemIndex, setItemIndex] = useState(0);
  const [bossHp, setBossHp] = useState(BOSS_MAX_HP);
  const [streak, setStreak] = useState(0);
  const [reaction, setReaction] = useState<SentinelReaction>('idle');
  const [lockedChoice, setLockedChoice] = useState<number | null>(null);
  const [showAnswerHint, setShowAnswerHint] = useState(false);
  const [damageFloat, setDamageFloat] = useState<DamageFloat | null>(null);
  const [warping, setWarping] = useState(false);

  const strikeTimerRef = useRef<number | null>(null);
  const floatIdRef = useRef(0);

  // Automatic story sequence: calm hero -> glitch anomaly alert -> combat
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

  // Delayed subtle shine hint on the right answer
  useEffect(() => {
    if (phase !== 'combat') {
      setShowAnswerHint(false);
      return undefined;
    }
    setShowAnswerHint(false);
    const id = window.setTimeout(() => {
      setShowAnswerHint(true);
    }, ANSWER_HINT_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [phase, itemIndex]);

  useEffect(() => {
    return () => {
      if (strikeTimerRef.current !== null) window.clearTimeout(strikeTimerRef.current);
    };
  }, []);

  const currentItem = DIAGNOSTIC_ITEMS[itemIndex % DIAGNOSTIC_ITEMS.length];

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
          setDamageFloat(null);
          setPhase('portal');
        }, 520);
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
      setShowAnswerHint(true);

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

  const isPortal = phase === 'portal';

  return (
    <>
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
                transition={{ duration: 0.45 }}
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

            {/* BEAT 2: LARGE GLITCH ANOMALY DETECTED TRANSITION */}
            {phase === 'invading' && (
              <motion.div
                key="invading"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.06 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-center text-center"
              >
                <h1 className="font-display text-4xl font-extrabold uppercase tracking-[0.14em] text-danger sm:text-6xl lg:text-7xl">
                  <span className="glitch-word" data-text="ANOMALY DETECTED">
                    ANOMALY DETECTED
                  </span>
                </h1>
              </motion.div>
            )}

            {/* BEAT 3 & 4: UNIFIED COMBAT -> IN-PLACE PORTAL MORPH STAGE */}
            {(phase === 'combat' || isPortal) && currentItem && (
              <motion.div
                key="encounter"
                layout
                className={[
                  'w-full items-center',
                  isPortal
                    ? 'flex flex-col justify-center'
                    : 'grid gap-6 lg:grid-cols-12 lg:gap-10',
                ].join(' ')}
              >
                {/* LEFT (7 cols): Question + Clue + 4 Strike Choices (enters AFTER enemy, exits on portal) */}
                <AnimatePresence>
                  {!isPortal && (
                    <motion.div
                      key="combat-panel"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: prefersReducedMotion ? 0.15 : 0.62,
                          delay: prefersReducedMotion ? 0 : 0.62,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : {
                              opacity: 0,
                              y: 16,
                              scale: 0.97,
                              transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                            }
                      }
                      className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-7"
                    >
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
                          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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

                            {/* Quiet 1-line clue without loud label */}
                            <div className="mt-4 flex items-start gap-2 border-t border-line/70 pt-3 text-left text-xs text-muted sm:text-sm">
                              <Lightbulb
                                className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                                aria-hidden="true"
                              />
                              <span>{currentItem.clue}</span>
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
                              const isHinted = showAnswerHint && isRight && lockedChoice === null;

                              const borderClass = showRight
                                ? 'bg-success'
                                : showWrong
                                  ? 'bg-danger'
                                  : 'bg-line hover:bg-accent';

                              return (
                                <button
                                  key={choice}
                                  type="button"
                                  disabled={lockedChoice !== null}
                                  onClick={() => handleStrike(choiceIdx)}
                                  className={[
                                    'group clip-chamfer-sm flex w-full cursor-pointer p-px text-left transition-colors duration-300 disabled:cursor-default',
                                    borderClass,
                                  ].join(' ')}
                                >
                                  <span className="clip-chamfer-sm relative flex min-h-13 w-full items-center gap-3 overflow-hidden bg-surface-2 px-4 py-3 transition-colors duration-200 group-hover:bg-surface">
                                    {/* Subtle left-to-right sheen on the right answer (or on hover) */}
                                    <span
                                      aria-hidden="true"
                                      className={[
                                        'pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent to-transparent',
                                        isHinted
                                          ? 'animate-hint-shine via-primary/25'
                                          : 'via-text/10 opacity-0 group-hover:animate-shine-once',
                                      ].join(' ')}
                                    />
                                    <span
                                      className={[
                                        'clip-chamfer-sm relative z-10 flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-bold transition-colors',
                                        showRight
                                          ? 'bg-success text-on-primary'
                                          : showWrong
                                            ? 'bg-danger text-text'
                                            : 'bg-surface text-muted group-hover:text-accent-text',
                                      ].join(' ')}
                                    >
                                      {CHOICE_LETTERS[choiceIdx]}
                                    </span>
                                    <span className="hover-glitch-once relative z-10 flex-1 text-sm font-medium text-text sm:text-base">
                                      {choice}
                                    </span>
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
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* RIGHT (5 cols) -> CENTERS ON PORTAL: Horizon Sentinel morphs into clickable Portal */}
                <motion.div
                  layout
                  initial={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.72, y: 18 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.15 : 0.62,
                    ease: [0.22, 1, 0.36, 1],
                    layout: {
                      duration: prefersReducedMotion ? 0.15 : 0.72,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  }}
                  className={[
                    'flex flex-col items-center justify-center gap-6',
                    isPortal ? 'w-full' : 'order-1 lg:order-2 lg:col-span-5',
                  ].join(' ')}
                >
                  {/* Boss HP bar fades away when the Sentinel becomes the Portal */}
                  <AnimatePresence>
                    {!isPortal && (
                      <motion.div
                        key="boss-bar"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full max-w-sm"
                      >
                        <BossBar name="Horizon Sentinel" hp={bossHp} maxHp={BOSS_MAX_HP} />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative flex items-center justify-center py-2">
                    <HorizonSentinel
                      hpRatio={bossHp / BOSS_MAX_HP}
                      reaction={reaction}
                      isPortal={isPortal}
                      onEnterPortal={handleEnterPortal}
                    />

                    <AnimatePresence>
                      {damageFloat && !isPortal && (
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

                  {/* Clean non-clickable label under the centered portal */}
                  <AnimatePresence>
                    {isPortal && (
                      <motion.p
                        key="portal-label"
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0.15 : 0.55,
                          delay: prefersReducedMotion ? 0 : 0.28,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="pointer-events-none select-none font-display text-lg font-extrabold uppercase tracking-[0.18em] text-text sm:text-xl"
                      >
                        Enter the Singularity
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Quiet bottom-right scroll cue only */}
        <div className="flex w-full items-center justify-end pt-4 text-xs">
          <a
            href="#mission"
            className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-[0.12em] text-dim transition-colors hover:text-accent-text"
          >
            <span>Explore Singularity</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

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
