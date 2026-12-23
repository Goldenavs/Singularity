import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Flame,
  Radar,
  Shield,
  Swords,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { RankBadge } from '@/components/game/RankBadge';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { PLAYER_DOSSIER, type RankTierId, type SubjectCode } from '@/data/cele-mock';

const MATCH_HISTORY: {
  id: string;
  opponent: string;
  university: string;
  tier: RankTierId;
  subject: 'ALL' | SubjectCode;
  result: 'WIN' | 'LOSS';
  score: string;
  eloDelta: number;
  timeAgo: string;
}[] = [
  {
    id: 'm-1',
    opponent: 'K. Mendoza',
    university: 'Mapúa Univ.',
    tier: 'event-horizon',
    subject: 'PSAD',
    result: 'WIN',
    score: '5 – 4',
    eloDelta: 22,
    timeAgo: '14m ago',
  },
  {
    id: 'm-2',
    opponent: 'R. Villanueva',
    university: 'UST',
    tier: 'apex',
    subject: 'ALL',
    result: 'LOSS',
    score: '3 – 5',
    eloDelta: -11,
    timeAgo: '2h ago',
  },
  {
    id: 'm-3',
    opponent: 'J. Bautista',
    university: 'PUP',
    tier: 'vector',
    subject: 'HGE',
    result: 'WIN',
    score: '5 – 2',
    eloDelta: 16,
    timeAgo: 'Yesterday',
  },
];

const SUBJECT_OPTIONS: ('ALL' | SubjectCode)[] = ['ALL', 'PSAD', 'AMSTHC', 'HGE'];

export function VersusPage() {
  const [selectedSubject, setSelectedSubject] = useState<'ALL' | SubjectCode>('ALL');
  const [queueState, setQueueState] = useState<'idle' | 'searching' | 'found'>('idle');
  const [ghostCode, setGhostCode] = useState('CELE-8X4K');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (queueState !== 'searching') return undefined;
    const id = window.setTimeout(() => setQueueState('found'), 1500);
    return () => window.clearTimeout(id);
  }, [queueState]);

  const handleGenerateGhost = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i += 1) {
      suffix += chars[Math.floor(Math.random() * chars.length)];
    }
    setGhostCode(`CELE-${suffix}`);
    setCopied(false);
  };

  const handleCopyGhost = () => {
    const url = `${window.location.origin}/c/${ghostCode}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            1v1 Ranked Duels &amp; Async Ghost Runs
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Versus Arena" />
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <RankBadge tier={PLAYER_DOSSIER.rankTier} size="sm" />
          <span className="clip-chamfer-sm bg-surface-2 px-3 py-1.5 font-mono text-xs font-bold text-primary-text">
            {PLAYER_DOSSIER.courseElo} ELO
          </span>
          <span className="clip-chamfer-sm inline-flex items-center gap-1 bg-surface-2 px-3 py-1.5 font-mono text-xs font-bold text-success">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            12W · 5L
          </span>
        </div>
      </header>

      {/* Main 2-Column Lobby: Live 1v1 Queue + Async Ghost Challenge */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Live 1v1 Duel Queue (7 cols) */}
        <div className="lg:col-span-7">
          <HudCard reticles grid accentBorder="primary" className="h-full">
            <div className="flex h-full flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-primary/15 px-3 py-1 font-hud text-xs font-bold uppercase tracking-[0.14em] text-primary-text">
                    <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                    Live 1v1 Elo Duel
                  </span>
                  <span className="font-mono text-xs text-dim">
                    5 Items · Best Speed &amp; Accuracy
                  </span>
                </div>

                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-2xl">
                    Ranked Matchmaking
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    Lock in a CELE subject focus and queue against an examinee within ±150 Elo.
                  </p>
                </div>

                {/* Subject Selector */}
                <div className="space-y-2">
                  <p className="font-hud text-[11px] font-bold uppercase tracking-[0.14em] text-dim">
                    Duel Pool
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUBJECT_OPTIONS.map((subj) => (
                      <button
                        key={subj}
                        type="button"
                        disabled={queueState !== 'idle'}
                        onClick={() => setSelectedSubject(subj)}
                        aria-pressed={selectedSubject === subj}
                        className={[
                          'clip-chamfer-sm min-h-10 cursor-pointer border px-3.5 py-1.5 font-hud text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50',
                          selectedSubject === subj
                            ? 'border-accent bg-accent text-on-accent'
                            : 'border-line bg-surface-2 text-muted hover:border-accent hover:text-text',
                        ].join(' ')}
                      >
                        {subj === 'ALL' ? 'All CELE' : subj}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Queue State Panel */}
              <div className="border-t border-line/60 pt-5">
                <AnimatePresence mode="wait">
                  {queueState === 'idle' && (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <Flame className="h-4 w-4 text-warning" aria-hidden="true" />
                        <span>Win streak bonus active (+6 bonus Elo)</span>
                      </div>
                      <Button
                        variant="primary"
                        size="lg"
                        onClick={() => setQueueState('searching')}
                        icon={<Radar className="h-4 w-4" />}
                      >
                        Find Opponent
                      </Button>
                    </motion.div>
                  )}

                  {queueState === 'searching' && (
                    <motion.div
                      key="searching"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="clip-chamfer-sm flex flex-wrap items-center justify-between gap-4 border border-accent/60 bg-accent/10 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <Radar
                          className="h-5 w-5 animate-spin text-accent-text"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="font-hud text-xs font-bold uppercase tracking-wider text-text">
                            Scanning Orbital Ladder ({selectedSubject})...
                          </p>
                          <p className="font-mono text-[11px] text-muted">
                            Target band: {PLAYER_DOSSIER.courseElo - 150} –{' '}
                            {PLAYER_DOSSIER.courseElo + 150} ELO
                          </p>
                        </div>
                      </div>
                      <Button variant="secondary" size="sm" onClick={() => setQueueState('idle')}>
                        Cancel
                      </Button>
                    </motion.div>
                  )}

                  {queueState === 'found' && (
                    <motion.div
                      key="found"
                      initial={{ opacity: 0, scale: 0.97 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="clip-chamfer-sm space-y-4 border border-primary/70 bg-primary/10 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-primary-text">
                            Opponent Locked
                          </p>
                          <p className="mt-0.5 font-display text-lg font-extrabold uppercase text-text">
                            M. Dela Cruz · <span className="text-muted">DLSU</span>
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <RankBadge tier="apex" size="sm" />
                          <span className="font-mono text-sm font-bold text-text">1520 ELO</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <Button variant="secondary" size="sm" onClick={() => setQueueState('idle')}>
                          Decline
                        </Button>
                        <Link to="/play/sprint-versus">
                          <Button
                            variant="primary"
                            size="md"
                            icon={<ArrowRight className="h-4 w-4" />}
                          >
                            Enter Duel Arena
                          </Button>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </HudCard>
        </div>

        {/* Async Ghost Challenge Forge (5 cols) */}
        <div className="lg:col-span-5">
          <HudCard reticles elevated className="h-full">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-3">
                <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-accent/15 px-3 py-1 font-hud text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
                  <Users className="h-3.5 w-3.5" aria-hidden="true" />
                  Async Ghost Challenge
                </span>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-[0.06em] text-text">
                  Challenge a Friend
                </h2>
                <p className="text-sm text-muted">
                  Send a 5-item CELE ghost link to a classmate. They race your recorded time and
                  accuracy on the exact same problem set.
                </p>

                <div className="clip-chamfer-sm flex items-center justify-between gap-2 border border-line bg-surface px-3.5 py-3">
                  <code className="truncate font-mono text-sm font-bold text-accent-text">
                    /c/{ghostCode}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyGhost}
                    className="clip-chamfer-sm inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 bg-surface-2 px-3 font-hud text-xs font-bold uppercase tracking-wider text-text transition-colors hover:text-primary-text"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-success" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 border-t border-line/60 pt-4">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleGenerateGhost}
                  icon={<Zap className="h-3.5 w-3.5" />}
                >
                  New Code
                </Button>
                <Link to={`/c/${ghostCode}`} className="flex-1">
                  <Button
                    variant="accent"
                    size="sm"
                    className="w-full"
                    icon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Preview Link
                  </Button>
                </Link>
              </div>
            </div>
          </HudCard>
        </div>
      </div>

      {/* Recent Match History */}
      <section aria-label="Recent Versus matches" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-accent-text" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-text">
              <GlitchText as="span" variant="subheading" text="Recent Duel Telemetry" />
            </h2>
          </div>
          <span className="font-mono text-xs text-dim">Last 3 Ranked Matches</span>
        </div>

        <HudCard innerClassName="p-0 sm:p-0">
          <div className="divide-y divide-line/60">
            {MATCH_HISTORY.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-surface-2/60"
              >
                <div className="flex items-center gap-4">
                  <span
                    className={[
                      'clip-chamfer-sm w-14 py-1 text-center font-mono text-xs font-extrabold uppercase',
                      m.result === 'WIN'
                        ? 'bg-success/15 text-success'
                        : 'bg-danger/15 text-danger',
                    ].join(' ')}
                  >
                    {m.result}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-extrabold uppercase text-text">
                        vs. {m.opponent}
                      </span>
                      <span className="clip-chamfer-sm bg-surface-2 px-2 py-0.5 font-mono text-[10px] font-bold text-muted">
                        {m.subject}
                      </span>
                    </div>
                    <p className="text-xs text-dim">
                      {m.university} · {m.timeAgo}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="hidden sm:block">
                    <RankBadge tier={m.tier} size="sm" />
                  </div>
                  <div className="text-right font-mono">
                    <p className="tabular-nums text-sm font-extrabold text-text">{m.score}</p>
                    <p
                      className={[
                        'tabular-nums text-xs font-bold',
                        m.eloDelta >= 0 ? 'text-success' : 'text-danger',
                      ].join(' ')}
                    >
                      {m.eloDelta >= 0 ? `+${m.eloDelta}` : m.eloDelta} ELO
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </HudCard>
      </section>
    </div>
  );
}
