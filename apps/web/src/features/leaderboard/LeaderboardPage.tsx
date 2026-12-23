import { motion } from 'framer-motion';
import { Award, Building2, TrendingUp, Trophy } from 'lucide-react';
import { useState } from 'react';
import { RankBadge } from '@/components/game/RankBadge';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { LEADERBOARD_WEEKLY } from '@/data/cele-mock';

type BoardTab = 'weekly' | 'all-time' | 'university';

const UNIVERSITY_STANDINGS = [
  { rank: 1, name: 'UP Diliman', members: 142, avgElo: 1712 },
  { rank: 2, name: 'Mapúa University', members: 188, avgElo: 1684 },
  { rank: 3, name: 'De La Salle University', members: 96, avgElo: 1651 },
  { rank: 4, name: 'University of Santo Tomas', members: 129, avgElo: 1628 },
] as const;

export function LeaderboardPage() {
  const [tab, setTab] = useState<BoardTab>('weekly');

  const sortedRows =
    tab === 'all-time'
      ? [...LEADERBOARD_WEEKLY].sort((a, b) => b.elo - a.elo)
      : [...LEADERBOARD_WEEKLY].sort((a, b) => b.weeklyDelta - a.weeklyDelta);

  const currentUserRow = sortedRows.find((r) => r.isCurrentUser) ?? LEADERBOARD_WEEKLY[4]!;

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            CELE Season 1 · Global Telemetry
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Leaderboards" />
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Leaderboard views"
          className="clip-chamfer-sm flex flex-wrap items-center gap-1 bg-surface/85 p-1 backdrop-blur-xl"
        >
          {(
            [
              { id: 'weekly', label: 'Weekly Climbers' },
              { id: 'all-time', label: 'All-Time Ladder' },
              { id: 'university', label: 'University (v1.1)' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={[
                'clip-chamfer-sm cursor-pointer px-3 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors',
                tab === t.id
                  ? 'bg-primary text-on-primary'
                  : 'text-muted hover:bg-surface-2 hover:text-text',
              ].join(' ')}
            >
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Pinned "Your Rank" Bar */}
      <HudCard accentBorder="accent" elevated>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="clip-chamfer-sm flex h-11 w-11 items-center justify-center bg-accent/15 font-mono text-base font-extrabold text-accent-text">
              #{currentUserRow.rank}
            </span>
            <div>
              <p className="font-hud text-[11px] font-semibold uppercase tracking-[0.16em] text-dim">
                Your Current Standing
              </p>
              <div className="mt-0.5 flex flex-wrap items-center gap-2.5">
                <span className="font-display text-base font-extrabold uppercase text-text">
                  {currentUserRow.handle}
                </span>
                <RankBadge tier={currentUserRow.tier} size="sm" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="font-hud text-[10px] uppercase tracking-wider text-dim">Course Elo</p>
              <p className="tabular-nums font-mono text-lg font-extrabold text-text">
                {currentUserRow.elo}
              </p>
            </div>
            <div className="text-right">
              <p className="font-hud text-[10px] uppercase tracking-wider text-dim">Weekly Net</p>
              <p className="tabular-nums font-mono text-lg font-extrabold text-success">
                +{currentUserRow.weeklyDelta}
              </p>
            </div>
          </div>
        </div>
      </HudCard>

      {tab === 'university' ? (
        <section aria-label="University standings preview" className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-hud text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              <Building2 className="h-4 w-4" aria-hidden="true" />
              Inter-University Ladder · Coming in v1.1
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {UNIVERSITY_STANDINGS.map((uni) => (
              <HudCard key={uni.name} interactive>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="clip-chamfer-sm flex h-9 w-9 items-center justify-center bg-surface-2 font-mono text-sm font-extrabold text-primary-text">
                      #{uni.rank}
                    </span>
                    <div>
                      <h2 className="font-display text-base font-extrabold uppercase text-text">
                        {uni.name}
                      </h2>
                      <p className="font-mono text-xs text-dim">{uni.members} active examinees</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-hud text-[10px] uppercase tracking-wider text-dim">
                      Mean Elo
                    </p>
                    <p className="tabular-nums font-mono text-base font-extrabold text-accent-text">
                      {uni.avgElo}
                    </p>
                  </div>
                </div>
              </HudCard>
            ))}
          </div>
        </section>
      ) : (
        <>
          {/* Top 3 Podium Cards */}
          <section aria-label="Top 3 leaders" className="grid gap-4 md:grid-cols-3">
            {sortedRows.slice(0, 3).map((entry, idx) => (
              <motion.div
                key={entry.handle}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <HudCard
                  interactive
                  reticles
                  accentBorder={idx === 0 ? 'primary' : 'default'}
                  className="h-full"
                >
                  <div className="flex items-center justify-between">
                    <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface-2 px-2.5 py-1 font-mono text-xs font-extrabold text-primary-text">
                      {idx === 0 ? (
                        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <Award className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                      )}
                      #{idx + 1}
                    </span>
                    <RankBadge tier={entry.tier} size="sm" />
                  </div>

                  <h2 className="mt-4 font-display text-lg font-extrabold uppercase text-text">
                    {entry.handle}
                  </h2>
                  <p className="text-xs text-muted">
                    {entry.title} · {entry.university}
                  </p>

                  <div className="mt-4 flex items-end justify-between border-t border-line/60 pt-3">
                    <div>
                      <p className="font-hud text-[10px] uppercase tracking-wider text-dim">Elo</p>
                      <p className="tabular-nums font-mono text-xl font-extrabold text-text">
                        {entry.elo}
                      </p>
                    </div>
                    <span className="tabular-nums inline-flex items-center gap-1 font-mono text-xs font-bold text-success">
                      <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />+{entry.weeklyDelta}
                    </span>
                  </div>
                </HudCard>
              </motion.div>
            ))}
          </section>

          {/* Full Ranked Ladder */}
          <HudCard innerClassName="p-0 sm:p-0">
            <div className="divide-y divide-line/60">
              {sortedRows.map((entry, idx) => (
                <div
                  key={entry.handle}
                  className={[
                    'flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 transition-colors',
                    entry.isCurrentUser ? 'bg-accent/10' : 'hover:bg-surface-2/60',
                  ].join(' ')}
                >
                  <div className="flex items-center gap-4">
                    <span className="tabular-nums w-8 font-mono text-sm font-extrabold text-dim">
                      #{idx + 1}
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-display text-sm font-extrabold uppercase text-text">
                          {entry.handle}
                        </span>
                        {entry.isCurrentUser && (
                          <span className="clip-chamfer-sm bg-accent px-2 py-0.5 font-hud text-[10px] font-bold uppercase text-on-accent">
                            You
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted">
                        {entry.title} · <span className="text-dim">{entry.university}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="hidden sm:block">
                      <RankBadge tier={entry.tier} size="sm" />
                    </div>
                    <div className="text-right">
                      <p className="tabular-nums font-mono text-sm font-extrabold text-text">
                        {entry.elo}
                      </p>
                      <p className="tabular-nums font-mono text-[11px] font-semibold text-success">
                        +{entry.weeklyDelta} wk
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HudCard>
        </>
      )}
    </div>
  );
}
