import { Coins, Flame, Target, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';
import { PLAYER_DOSSIER } from '@/data/cele-mock';
import { RankBadge } from './RankBadge';

export function StatusStrip() {
  return (
    <div className="clip-chamfer-sm bg-line/80 p-px">
      <div className="clip-chamfer-sm flex flex-wrap items-center justify-between gap-3 bg-surface/80 px-4 py-3 backdrop-blur-xl sm:px-5">
        {/* Rank + Course Elo */}
        <div className="flex flex-wrap items-center gap-4">
          <RankBadge tier={PLAYER_DOSSIER.rankTier} size="md" />
          <div className="h-5 w-px bg-line/70" aria-hidden="true" />
          <div className="flex items-baseline gap-1.5">
            <span className="tabular-nums font-mono text-base font-bold text-text">
              {PLAYER_DOSSIER.courseElo}
            </span>
            <span className="font-hud text-[11px] font-semibold uppercase tracking-[0.12em] text-dim">
              ELO
            </span>
          </div>
          <div className="hidden h-5 w-px bg-line/70 sm:block" aria-hidden="true" />
          <div className="hidden items-center gap-1.5 sm:flex">
            <TrendingUp className="h-4 w-4 text-success" aria-hidden="true" />
            <span className="tabular-nums font-mono text-sm font-bold text-text">
              {PLAYER_DOSSIER.projectedRating.toFixed(1)}%
            </span>
            <span className="clip-chamfer-sm bg-accent/15 px-2 py-0.5 font-hud text-[10px] font-semibold uppercase tracking-wider text-accent-text">
              Provisional
            </span>
          </div>
        </div>

        {/* Streak, Coins, Daily Missions */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface-2 px-3 py-1.5 font-mono text-xs font-bold text-warning">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{PLAYER_DOSSIER.streakDays}d</span>
          </span>

          <Link
            to="/shop"
            className="group clip-chamfer-sm bg-line/70 p-px transition-colors hover:bg-primary"
          >
            <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface-2 px-3 py-1.5 font-mono text-xs font-bold text-primary-text transition-colors group-hover:bg-surface">
              <Coins className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">{PLAYER_DOSSIER.studyCoins}</span>
            </span>
          </Link>

          <Link
            to="/quests/ce/missions"
            className="group clip-chamfer-sm bg-line/70 p-px transition-colors hover:bg-accent"
          >
            <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface-2 px-3 py-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-text transition-colors group-hover:bg-surface group-hover:text-accent-text">
              <Target className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
              <span>1/3 Quests</span>
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
