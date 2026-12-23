import { motion } from 'framer-motion';
import { ArrowRight, Bell, BellRing, Calendar, Lock, Shield, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { RankBadge } from '@/components/game/RankBadge';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PLAYER_DOSSIER, RAID_BOSSES } from '@/data/cele-mock';

const LOCKED_TRACKS = [
  {
    id: 'ree',
    code: 'REE',
    title: 'Registered Electrical Engineer',
    subtitle: 'Math, ESAS & Professional Electrical Engineering',
    eta: 'Coming Q2 2027',
  },
  {
    id: 'me',
    code: 'ME',
    title: 'Mechanical Engineering',
    subtitle: 'Power Plant, Machine Design & Mathematics',
    eta: 'Coming Q2 2027',
  },
  {
    id: 'ece',
    code: 'ECE',
    title: 'Electronics Engineering',
    subtitle: 'GEAS, Electronics, Communications & Math',
    eta: 'Coming Q2 2027',
  },
] as const;

export function QuestsPage() {
  const [notified, setNotified] = useState<Record<string, boolean>>({});

  const totalBossHp = RAID_BOSSES.reduce((sum, b) => sum + b.maxHp, 0);
  const remainingBossHp = RAID_BOSSES.reduce((sum, b) => sum + b.hp, 0);
  const raidProgressPct = Math.round(((totalBossHp - remainingBossHp) / totalBossHp) * 100);

  return (
    <div className="space-y-8">
      <header>
        <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
          Licensure Tracks · Philippines
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
          <GlitchText as="span" variant="heading" text="Quest Selection" />
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Choose your active PRC board exam track. Each Quest maintains its own Course Elo, Raid
          Bosses, Formula Vault, and Readiness Telemetry.
        </p>
      </header>

      {/* Active Track: CELE */}
      <motion.section
        aria-label="Active Civil Engineering Quest"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <HudCard reticles grid accentBorder="primary">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="clip-chamfer-sm bg-primary px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-on-primary">
                  Active Quest
                </span>
                <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-0.5 font-mono text-xs font-semibold text-muted">
                  PRC CELE · March 2027
                </span>
                <RankBadge tier={PLAYER_DOSSIER.rankTier} size="sm" />
              </div>

              <div>
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-3xl">
                  Civil Engineering Licensure Exam
                </h2>
                <p className="mt-1 text-sm text-muted">
                  PSAD (35%) · AMSTHC (35%) · HGE (30%) · Adaptive Elo + CalcTech Mastery
                </p>
              </div>

              <div className="grid max-w-2xl grid-cols-3 gap-3 pt-1">
                <div className="clip-chamfer-sm border border-line/70 bg-surface-2/80 p-3">
                  <p className="font-hud text-[10px] font-semibold uppercase tracking-wider text-dim">
                    Course Elo
                  </p>
                  <p className="tabular-nums mt-1 font-mono text-lg font-extrabold text-primary-text">
                    {PLAYER_DOSSIER.courseElo}
                  </p>
                </div>
                <div className="clip-chamfer-sm border border-line/70 bg-surface-2/80 p-3">
                  <p className="flex items-center gap-1 font-hud text-[10px] font-semibold uppercase tracking-wider text-dim">
                    <TrendingUp className="h-3 w-3 text-success" aria-hidden="true" />
                    Projected
                  </p>
                  <p className="tabular-nums mt-1 font-mono text-lg font-extrabold text-text">
                    {PLAYER_DOSSIER.projectedRating.toFixed(1)}%
                  </p>
                </div>
                <div className="clip-chamfer-sm border border-line/70 bg-surface-2/80 p-3">
                  <p className="flex items-center gap-1 font-hud text-[10px] font-semibold uppercase tracking-wider text-dim">
                    <Calendar className="h-3 w-3 text-accent-text" aria-hidden="true" />
                    Target Board
                  </p>
                  <p className="mt-1 font-mono text-lg font-extrabold text-text">Mar 2027</p>
                </div>
              </div>

              <div className="max-w-xl space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-hud font-semibold uppercase tracking-wider text-muted">
                    <Shield className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                    Raid Boss Campaign Progress
                  </span>
                  <span className="tabular-nums font-mono font-bold text-text">
                    {raidProgressPct}%
                  </span>
                </div>
                <ProgressBar
                  value={raidProgressPct}
                  max={100}
                  tone="primary"
                  ariaLabel="Raid Boss Campaign Progress"
                />
              </div>
            </div>

            <div className="shrink-0">
              <Link to="/quests/ce">
                <Button variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Enter CELE Hub
                </Button>
              </Link>
            </div>
          </div>
        </HudCard>
      </motion.section>

      {/* Locked Engineering Tracks */}
      <section aria-label="Upcoming engineering quests" className="space-y-4">
        <h2 className="font-hud text-xs font-bold uppercase tracking-[0.16em] text-dim">
          Locked Disciplines · Expansion Roadmap
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {LOCKED_TRACKS.map((track, idx) => {
            const isNotified = Boolean(notified[track.id]);
            return (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.07 }}
              >
                <HudCard elevated className="h-full opacity-90">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface px-2.5 py-1 font-mono text-xs font-bold text-muted">
                          <Lock className="h-3 w-3 text-dim" aria-hidden="true" />
                          {track.code}
                        </span>
                        <span className="clip-chamfer-sm bg-accent/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-text">
                          {track.eta}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-extrabold uppercase tracking-[0.06em] text-text">
                        {track.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">{track.subtitle}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setNotified((prev) => ({ ...prev, [track.id]: !isNotified }))}
                      aria-pressed={isNotified}
                      className={[
                        'clip-chamfer-sm flex min-h-10 w-full cursor-pointer items-center justify-center gap-2 border px-3 py-2 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                        isNotified
                          ? 'border-accent bg-accent/15 text-accent-text'
                          : 'border-line bg-surface text-muted hover:border-accent hover:text-text',
                      ].join(' ')}
                    >
                      {isNotified ? (
                        <>
                          <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Alert Armed</span>
                        </>
                      ) : (
                        <>
                          <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Notify Me</span>
                        </>
                      )}
                    </button>
                  </div>
                </HudCard>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
