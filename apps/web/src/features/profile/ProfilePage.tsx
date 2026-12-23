import {
  AlertTriangle,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Flame,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { RankBadge } from '@/components/game/RankBadge';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { PLAYER_DOSSIER } from '@/data/cele-mock';

type ProfileTab = 'readiness' | 'titles' | 'history';

const UNLOCKED_TITLES = [
  { id: 'structural-vector', label: 'Structural Vector', req: 'Reach Catalyst Tier in PSAD' },
  { id: 'calctech-ace', label: 'CalcTech Ace', req: 'Solve 25 Deep Solving items with shortcuts' },
  { id: 'horizon-breaker', label: 'Horizon Breaker', req: 'Defeat the Landing Horizon Sentinel' },
  { id: 'streak-keeper', label: 'Streak Keeper', req: 'Maintain a 7-day study streak' },
] as const;

const AVATAR_FRAMES = [
  { id: 'accretion', label: 'Accretion', gradient: 'from-primary via-accent to-primary' },
  { id: 'violet', label: 'Lensing', gradient: 'from-accent via-accent-hover to-accent' },
  { id: 'emerald', label: 'Stability', gradient: 'from-success via-accent to-success' },
] as const;

const SESSION_HISTORY = [
  {
    id: 's-1',
    mode: 'Boss Battle · PSAD Colossus',
    accuracy: '90%',
    items: 10,
    eloDelta: 24,
    duration: '08:14',
    when: 'Today, 19:40',
  },
  {
    id: 's-2',
    mode: 'Concept Sprint · Mixed CELE',
    accuracy: '85%',
    items: 10,
    eloDelta: 14,
    duration: '03:02',
    when: 'Today, 14:15',
  },
  {
    id: 's-3',
    mode: 'Deep Solving · HGE Hydraulics',
    accuracy: '60%',
    items: 5,
    eloDelta: -8,
    duration: '12:45',
    when: 'Yesterday',
  },
] as const;

export function ProfilePage() {
  const [tab, setTab] = useState<ProfileTab>('readiness');
  const [equippedTitle, setEquippedTitle] = useState<string>(PLAYER_DOSSIER.title);
  const [equippedFrame, setEquippedFrame] =
    useState<(typeof AVATAR_FRAMES)[number]['id']>('accretion');

  const floorWarningSubject = PLAYER_DOSSIER.subjects.find((s) => s.ratingPct < 55);
  const activeFrame = AVATAR_FRAMES.find((f) => f.id === equippedFrame) ?? AVATAR_FRAMES[0];

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            Examinee Dossier &amp; Telemetry
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Profile & Readiness" />
          </h1>
        </div>
        <Link to="/settings">
          <Button variant="secondary" size="sm">
            Account &amp; Settings
          </Button>
        </Link>
      </header>

      {/* Identity Dossier Card */}
      <HudCard reticles grid accentBorder="accent">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className={`clip-chamfer-md bg-gradient-to-br p-[2px] ${activeFrame.gradient}`}>
              <div className="clip-chamfer-md flex h-20 w-20 items-center justify-center bg-surface-2 text-accent-text">
                <User className="h-9 w-9" aria-hidden="true" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-text">
                  {PLAYER_DOSSIER.handle}
                </h2>
                <RankBadge tier={PLAYER_DOSSIER.rankTier} size="sm" />
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                <span className="clip-chamfer-sm bg-surface-2 px-2.5 py-0.5 font-hud font-semibold uppercase tracking-wider text-accent-text">
                  {equippedTitle}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-3.5 w-3.5 text-dim" aria-hidden="true" />
                  {PLAYER_DOSSIER.university}
                </span>
                <span className="inline-flex items-center gap-1 font-mono font-bold text-warning">
                  <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                  {PLAYER_DOSSIER.streakDays}d streak
                </span>
              </div>

              <div className="w-full max-w-xs space-y-1 pt-1">
                <div className="flex justify-between font-mono text-[11px] text-dim">
                  <span>Level {PLAYER_DOSSIER.accountLevel}</span>
                  <span className="tabular-nums text-muted">
                    {PLAYER_DOSSIER.levelXp} / {PLAYER_DOSSIER.levelXpMax} XP
                  </span>
                </div>
                <ProgressBar
                  value={PLAYER_DOSSIER.levelXp}
                  max={PLAYER_DOSSIER.levelXpMax}
                  tone="accent"
                  ariaLabel="Account level XP"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:w-auto">
            <div className="clip-chamfer-sm border border-line/70 bg-surface-2/85 px-4 py-3 text-center">
              <p className="font-hud text-[10px] font-semibold uppercase tracking-wider text-dim">
                CELE Elo
              </p>
              <p className="tabular-nums mt-1 font-mono text-2xl font-extrabold text-primary-text">
                {PLAYER_DOSSIER.courseElo}
              </p>
            </div>
            <div className="clip-chamfer-sm border border-line/70 bg-surface-2/85 px-4 py-3 text-center">
              <p className="font-hud text-[10px] font-semibold uppercase tracking-wider text-dim">
                Projected
              </p>
              <p className="tabular-nums mt-1 font-mono text-2xl font-extrabold text-success">
                {PLAYER_DOSSIER.projectedRating.toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </HudCard>

      {/* Dossier Section Tabs */}
      <div
        role="tablist"
        aria-label="Profile sections"
        className="clip-chamfer-sm inline-flex flex-wrap items-center gap-1 bg-surface/85 p-1 backdrop-blur-xl"
      >
        {(
          [
            { id: 'readiness', label: 'Readiness Telemetry' },
            { id: 'titles', label: 'Titles & Frames' },
            { id: 'history', label: 'Recent Sessions' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={[
              'clip-chamfer-sm cursor-pointer px-3.5 py-2 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
              tab === t.id
                ? 'bg-primary text-on-primary'
                : 'text-muted hover:bg-surface-2 hover:text-text',
            ].join(' ')}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: CELE Readiness Telemetry */}
      {tab === 'readiness' && (
        <section aria-label="CELE readiness telemetry" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-success" aria-hidden="true" />
              <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-text">
                <GlitchText as="span" variant="subheading" text="CELE Readiness Telemetry" />
              </h2>
            </div>
            <div className="flex items-center gap-2">
              {PLAYER_DOSSIER.isProvisional && (
                <span className="clip-chamfer-sm bg-accent/15 px-2.5 py-0.5 font-hud text-[11px] font-bold uppercase tracking-wider text-accent-text">
                  Provisional Estimate
                </span>
              )}
              <span className="font-mono text-xs text-dim">70.00% Passing · 50.00% Floor</span>
            </div>
          </div>

          {floorWarningSubject && (
            <div className="clip-chamfer-sm border border-warning/60 bg-warning/10 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  className="mt-0.5 h-5 w-5 shrink-0 text-warning"
                  aria-hidden="true"
                />
                <div className="space-y-1 text-xs sm:text-sm">
                  <p className="font-hud font-bold uppercase tracking-wider text-warning">
                    50% Subject Floor Alert — {floorWarningSubject.code} at{' '}
                    {floorWarningSubject.ratingPct.toFixed(1)}%
                  </p>
                  <p className="text-muted">
                    PRC CELE requires at least 70.00% weighted average with no subject below 50.00%.
                    Your {floorWarningSubject.code} score is inside the 50–55% danger buffer—run HGE
                    Deep Solving or the HGE Leviathan Raid to build margin.
                  </p>
                </div>
              </div>
            </div>
          )}

          <HudCard reticles>
            <div className="space-y-6">
              {PLAYER_DOSSIER.subjects.map((subj) => {
                const tone =
                  subj.ratingPct < 50
                    ? 'danger'
                    : subj.ratingPct < 55
                      ? 'warning'
                      : subj.ratingPct >= 70
                        ? 'success'
                        : 'primary';

                return (
                  <div key={subj.code} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="clip-chamfer-sm bg-surface-2 px-2 py-0.5 font-mono text-xs font-bold text-text">
                          {subj.code}
                        </span>
                        <span className="text-sm font-medium text-text">{subj.name}</span>
                        <span className="font-mono text-xs text-dim">
                          ({subj.weightPct}% weight)
                        </span>
                      </div>

                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="text-dim">{subj.itemsSolved} solved</span>
                        <span className="tabular-nums font-bold text-muted">{subj.elo} ELO</span>
                        <span className="tabular-nums text-sm font-extrabold text-text">
                          {subj.ratingPct.toFixed(1)}%
                        </span>
                      </div>
                    </div>

                    <ProgressBar
                      value={subj.ratingPct}
                      max={100}
                      tone={tone}
                      markers={[
                        { percent: 50, label: '50% PRC Subject Floor', tone: 'danger' },
                        { percent: 70, label: '70% PRC Passing Threshold', tone: 'success' },
                      ]}
                      ariaLabel={`${subj.code} readiness rating`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex items-start gap-2 border-t border-line/60 pt-4 text-xs text-dim">
              <ShieldCheck
                className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                aria-hidden="true"
              />
              <p>
                Projected Rating is an internal study estimate derived from your Singularity Elo and
                practice history. Singularity is independent study software and is not affiliated
                with or endorsed by the Professional Regulation Commission (PRC).
              </p>
            </div>
          </HudCard>
        </section>
      )}

      {/* TAB 2: Titles & Avatar Frame Customizer */}
      {tab === 'titles' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <HudCard reticles>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-primary-text" aria-hidden="true" />
                <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                  Earned Titles
                </h2>
              </div>
              <div className="space-y-2.5">
                {UNLOCKED_TITLES.map((item) => {
                  const active = equippedTitle === item.label;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setEquippedTitle(item.label)}
                      aria-pressed={active}
                      className={[
                        'clip-chamfer-sm flex w-full cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-left transition-colors',
                        active
                          ? 'border-primary bg-primary/12'
                          : 'border-line bg-surface-2 hover:border-accent',
                      ].join(' ')}
                    >
                      <div>
                        <p className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                          {item.label}
                        </p>
                        <p className="text-xs text-dim">{item.req}</p>
                      </div>
                      {active && <CheckCircle2 className="h-4 w-4 shrink-0 text-primary-text" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </HudCard>

          <HudCard reticles>
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent-text" aria-hidden="true" />
                <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                  Avatar Chamfer Frame
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {AVATAR_FRAMES.map((frame) => {
                  const active = equippedFrame === frame.id;
                  return (
                    <button
                      key={frame.id}
                      type="button"
                      onClick={() => setEquippedFrame(frame.id)}
                      aria-pressed={active}
                      className={[
                        'clip-chamfer-sm flex cursor-pointer flex-col items-center gap-2 border p-4 transition-colors',
                        active
                          ? 'border-accent bg-accent/12'
                          : 'border-line bg-surface-2 hover:border-accent',
                      ].join(' ')}
                    >
                      <span
                        className={`clip-chamfer-sm h-10 w-10 bg-gradient-to-br p-[2px] ${frame.gradient}`}
                      >
                        <span className="clip-chamfer-sm block h-full w-full bg-surface" />
                      </span>
                      <span className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                        {frame.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </HudCard>
        </div>
      )}

      {/* TAB 3: Recent Sessions */}
      {tab === 'history' && (
        <HudCard innerClassName="p-0 sm:p-0">
          <div className="divide-y divide-line/60">
            {SESSION_HISTORY.map((session) => (
              <div
                key={session.id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2/60"
              >
                <div>
                  <p className="font-display text-sm font-extrabold uppercase text-text">
                    {session.mode}
                  </p>
                  <p className="mt-0.5 flex items-center gap-2 font-mono text-xs text-dim">
                    <span>{session.items} items</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {session.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{session.when}</span>
                  </p>
                </div>

                <div className="flex items-center gap-5 font-mono">
                  <div className="text-right">
                    <p className="text-[10px] uppercase text-dim">Accuracy</p>
                    <p className="tabular-nums text-sm font-bold text-text">{session.accuracy}</p>
                  </div>
                  <span
                    className={[
                      'clip-chamfer-sm tabular-nums px-2.5 py-1 text-xs font-extrabold',
                      session.eloDelta >= 0
                        ? 'bg-success/15 text-success'
                        : 'bg-danger/15 text-danger',
                    ].join(' ')}
                  >
                    {session.eloDelta >= 0 ? `+${session.eloDelta}` : session.eloDelta} ELO
                  </span>
                </div>
              </div>
            ))}
          </div>
        </HudCard>
      )}
    </div>
  );
}
