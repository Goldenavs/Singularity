import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, CheckCircle2, Compass, Flame, RotateCcw, XCircle, Zap } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { BossBar } from '@/components/game/BossBar';
import { HorizonSentinel, type SentinelReaction } from '@/components/game/HorizonSentinel';
import { HpHearts } from '@/components/game/HpHearts';
import { SingularityPortal } from '@/components/game/SingularityPortal';
import { MathText } from '@/components/math/MathText';
import { Button } from '@/components/ui/Button';
import { HudCard } from '@/components/ui/HudCard';
import { DIAGNOSTIC_ITEMS } from '@/data/diagnostic-items';
import { ExamCountdown } from './ExamCountdown';

const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;
const BOSS_MAX_HP = 900;
const BASE_DAMAGE = 300;
const PLAYER_MAX_HP = 3;

interface DamageFloat {
  id: number;
  label: string;
  isCrit: boolean;
  isMiss?: boolean;
}

type EncounterPhase = 'combat' | 'portal' | 'failed';

export function HeroCombatDemo() {
  const prefersReducedMotion = useReducedMotion();

  const [itemIndex, setItemIndex] = useState(0);
  const [bossHp, setBossHp] = useState(BOSS_MAX_HP);
  const [playerHp, setPlayerHp] = useState(PLAYER_MAX_HP);
  const [streak, setStreak] = useState(0);
  const [hitsLanded, setHitsLanded] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [provisionalElo, setProvisionalElo] = useState(1000);

  const [phase, setPhase] = useState<EncounterPhase>('combat');
  const [reaction, setReaction] = useState<SentinelReaction>('idle');
  const [lockedChoice, setLockedChoice] = useState<number | null>(null);
  const [justDamagedPlayer, setJustDamagedPlayer] = useState(false);
  const [damageFloat, setDamageFloat] = useState<DamageFloat | null>(null);

  const timerRef = useRef<number | null>(null);
  const floatIdRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const currentItem = DIAGNOSTIC_ITEMS[itemIndex];

  const handleReset = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setItemIndex(0);
    setBossHp(BOSS_MAX_HP);
    setPlayerHp(PLAYER_MAX_HP);
    setStreak(0);
    setHitsLanded(0);
    setAttempts(0);
    setProvisionalElo(1000);
    setPhase('combat');
    setReaction('idle');
    setLockedChoice(null);
    setJustDamagedPlayer(false);
    setDamageFloat(null);
  };

  const handleStrike = (choiceIdx: number) => {
    if (!currentItem || lockedChoice !== null || phase !== 'combat') return;

    setLockedChoice(choiceIdx);
    const isCorrect = choiceIdx === currentItem.previewAnswerIndex;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    floatIdRef.current += 1;

    if (isCorrect) {
      const nextStreak = streak + 1;
      const multiplier = 1 + (nextStreak - 1) * 0.2;
      const damage = Math.round(BASE_DAMAGE * multiplier);
      const nextBossHp = Math.max(0, bossHp - damage);

      setStreak(nextStreak);
      setHitsLanded((h) => h + 1);
      setBossHp(nextBossHp);
      setProvisionalElo((e) => Math.min(1100, e + 32));
      setJustDamagedPlayer(false);
      setDamageFloat({
        id: floatIdRef.current,
        label: nextStreak >= 2 ? `-${damage} CRIT!` : `-${damage}`,
        isCrit: nextStreak >= 2,
      });

      if (nextBossHp <= 0) {
        setReaction('defeated');
        timerRef.current = window.setTimeout(() => {
          setPhase('portal');
        }, 560);
        return;
      }

      setReaction('hit');
      timerRef.current = window.setTimeout(() => {
        setReaction('idle');
        setLockedChoice(null);
        if (itemIndex + 1 >= DIAGNOSTIC_ITEMS.length) {
          setPhase('failed');
        } else {
          setItemIndex((i) => i + 1);
        }
      }, 680);
    } else {
      const nextPlayerHp = Math.max(0, playerHp - 1);
      setStreak(0);
      setPlayerHp(nextPlayerHp);
      setProvisionalElo((e) => Math.max(900, e - 18));
      setJustDamagedPlayer(true);
      setReaction('miss');
      setDamageFloat({
        id: floatIdRef.current,
        label: 'DEFLECTED · -1 HP',
        isCrit: false,
        isMiss: true,
      });

      timerRef.current = window.setTimeout(() => {
        setReaction('idle');
        setLockedChoice(null);
        setJustDamagedPlayer(false);
        if (nextPlayerHp <= 0 || itemIndex + 1 >= DIAGNOSTIC_ITEMS.length) {
          setPhase('failed');
        } else {
          setItemIndex((i) => i + 1);
        }
      }, 760);
    }
  };

  return (
    <div className="flex w-full flex-col items-center">
      {/* Compact Hero Title + Target Countdown */}
      <div className="mb-6 flex w-full flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <h1 className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-3xl lg:text-4xl">
            {APP_NAME}
          </h1>
          <p className="mt-1 text-sm text-muted sm:text-base">
            Reach your singularity. Defeat the Horizon Sentinel with 3 strikes to open the portal —
            no login required.
          </p>
        </div>
        <div className="shrink-0">
          <ExamCountdown compact />
        </div>
      </div>

      {/* Main Encounter Stage */}
      <AnimatePresence mode="wait">
        {phase === 'portal' ? (
          <motion.div
            key="portal"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex w-full justify-center py-2"
          >
            <SingularityPortal
              provisionalElo={provisionalElo}
              score={hitsLanded}
              totalAttempts={attempts}
              onReplay={handleReset}
            />
          </motion.div>
        ) : phase === 'failed' ? (
          <motion.div
            key="failed"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full max-w-xl"
          >
            <HudCard grid reticles accentBorder="danger">
              <div className="flex flex-col items-center py-2 text-center">
                <span className="clip-chamfer-sm bg-danger/15 px-3 py-1 font-hud text-xs font-semibold uppercase tracking-[0.14em] text-danger">
                  Breach Incomplete · Sentinel Held ({bossHp} HP Left)
                </span>
                <h2 className="mt-4 font-display text-xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-2xl">
                  The horizon resisted your strike.
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted">
                  You landed{' '}
                  <strong className="font-mono text-text">
                    {hitsLanded}/{attempts}
                  </strong>{' '}
                  strikes (Provisional Elo{' '}
                  <strong className="font-mono text-text">{provisionalElo}</strong>). Retry the
                  breach or jump straight into the CELE Hub as a guest.
                </p>
                <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row sm:justify-center">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleReset}
                    icon={<RotateCcw className="h-4 w-4" />}
                  >
                    Retry Breach
                  </Button>
                  <Button
                    to="/quests/ce"
                    variant="secondary"
                    size="lg"
                    icon={<Compass className="h-4 w-4" />}
                  >
                    Enter Hub as Guest
                  </Button>
                </div>
              </div>
            </HudCard>
          </motion.div>
        ) : (
          <motion.div
            key="combat"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid w-full items-stretch gap-5 lg:grid-cols-12"
          >
            {/* LEFT (5 cols): Boss Stage */}
            <div className="lg:col-span-5">
              <HudCard
                grid
                reticles
                accentBorder={
                  reaction === 'hit' ? 'primary' : reaction === 'miss' ? 'danger' : 'default'
                }
                className="h-full"
                innerClassName="flex h-full flex-col justify-between gap-4"
              >
                <BossBar
                  name="Horizon Sentinel"
                  subtitle="Gatekeeper Anomaly"
                  hp={bossHp}
                  maxHp={BOSS_MAX_HP}
                />

                {/* Sentinel Arena + Floating Damage Popups */}
                <div className="relative flex flex-1 items-center justify-center py-2">
                  <HorizonSentinel hpRatio={bossHp / BOSS_MAX_HP} reaction={reaction} />

                  <AnimatePresence>
                    {damageFloat && (
                      <motion.div
                        key={damageFloat.id}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1, y: 0 }
                            : { opacity: 0, y: 14, scale: 0.85 }
                        }
                        animate={{ opacity: 1, y: -34, scale: 1 }}
                        exit={{ opacity: 0, y: -56 }}
                        transition={{ duration: 0.62, ease: 'easeOut' }}
                        className={[
                          'tabular-nums pointer-events-none absolute top-4 font-mono text-lg font-extrabold tracking-wider sm:text-xl',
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

                {/* Bottom Player Telemetry Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                  <HpHearts hp={playerHp} maxHp={PLAYER_MAX_HP} justDamaged={justDamagedPlayer} />

                  <div className="flex items-center gap-3">
                    {streak >= 2 && (
                      <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-primary-text">
                        <Flame className="h-3.5 w-3.5" aria-hidden="true" />x
                        {(1 + (streak - 1) * 0.2).toFixed(1)}
                      </span>
                    )}
                    <span className="tabular-nums font-mono text-xs font-semibold text-muted">
                      ELO <strong className="text-text">{provisionalElo}</strong>
                    </span>
                  </div>
                </div>
              </HudCard>
            </div>

            {/* RIGHT (7 cols): Instant 1-Tap Question Console */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              {currentItem && (
                <>
                  {/* Progress Header */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="clip-chamfer-sm bg-accent/20 px-2.5 py-1 font-hud text-xs font-semibold uppercase tracking-[0.1em] text-accent-text">
                          {currentItem.subject}
                        </span>
                        <span className="font-hud text-xs font-semibold uppercase tracking-wider text-muted">
                          {currentItem.topic}
                        </span>
                      </div>
                      <span className="tabular-nums inline-flex items-center gap-1 font-mono text-xs text-dim">
                        <Zap className="h-3.5 w-3.5 text-primary-text" aria-hidden="true" />
                        STRIKE {itemIndex + 1} / {DIAGNOSTIC_ITEMS.length}
                      </span>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5" aria-hidden="true">
                      {DIAGNOSTIC_ITEMS.map((item, i) => (
                        <span
                          key={item.id}
                          className={[
                            'clip-chamfer-sm h-1.5 transition-colors duration-300',
                            i < itemIndex
                              ? 'bg-primary'
                              : i === itemIndex
                                ? 'bg-accent'
                                : 'bg-line',
                          ].join(' ')}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Animated Question + 1-Tap Strike Blades */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentItem.id}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, x: -14 }}
                      transition={{ duration: 0.2 }}
                      className="flex flex-1 flex-col justify-between gap-4"
                    >
                      <HudCard reticles>
                        <p className="text-left text-base font-medium leading-[1.6] text-text sm:text-[17px]">
                          {currentItem.prompt}
                        </p>
                        {currentItem.formula && (
                          <div className="mt-3.5 border border-line bg-surface-2 px-4 py-2.5 text-center">
                            <MathText latex={currentItem.formula} displayMode />
                          </div>
                        )}
                      </HudCard>

                      <div
                        className="grid gap-2.5 sm:grid-cols-2"
                        role="group"
                        aria-label="Choose an answer to strike the Sentinel"
                      >
                        {currentItem.choices.map((choice, choiceIdx) => {
                          const isPicked = lockedChoice === choiceIdx;
                          const isRight = choiceIdx === currentItem.previewAnswerIndex;
                          const showRight = lockedChoice !== null && isRight;
                          const showWrong = isPicked && !isRight;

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
                                'group clip-chamfer-sm flex w-full cursor-pointer p-px text-left transition-colors duration-200 disabled:cursor-default',
                                borderClass,
                              ].join(' ')}
                            >
                              <span className="clip-chamfer-sm relative flex min-h-12 w-full items-center gap-3 overflow-hidden bg-surface-2 px-3.5 py-2.5 transition-colors duration-200 group-hover:bg-surface">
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
                                  {CHOICE_LETTERS[choiceIdx]}
                                </span>
                                <span className="hover-glitch-once relative z-10 flex-1 text-sm font-medium text-text">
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
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet Escape Hatch + Scroll Cue */}
      <div className="mt-7 flex w-full flex-wrap items-center justify-between gap-3 border-t border-line/50 pt-4 text-xs">
        <Link
          to="/quests/ce"
          className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-primary-text"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Skip Demo → Enter CE Hub</span>
        </Link>

        <a
          href="#mission"
          className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-[0.12em] text-dim transition-colors hover:text-accent-text"
        >
          <span>Explore the system</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
