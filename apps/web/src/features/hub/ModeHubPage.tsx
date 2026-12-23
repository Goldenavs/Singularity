import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Camera,
  ClipboardCheck,
  Flame,
  ShieldAlert,
  Swords,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router';
import { BossBar } from '@/components/game/BossBar';
import { StatusStrip } from '@/components/game/StatusStrip';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { RAID_BOSSES } from '@/data/cele-mock';

const CORE_MODES = [
  {
    id: 'sprint',
    to: '/play/sprint-demo',
    title: 'Concept Sprint',
    tag: '60s Rapid Fire · High Streak',
    description:
      'Lock in core NSCP, hydraulics, and surveying concepts under clock pressure. Builds speed and streak multipliers.',
    metric: '10 Items · ~3 min',
    icon: Zap,
    accentClass: 'text-primary-text',
    isPrimary: true,
  },
  {
    id: 'deep',
    to: '/play/deep-demo',
    title: 'Deep Solving',
    tag: 'Board-Calibrated · CalcTech',
    description:
      'Multi-step engineering problems with full KaTeX analytical derivations and Casio fx-991ES/EX keystroke guides.',
    metric: '5 Problems · Untimed Pace',
    icon: Brain,
    accentClass: 'text-accent-text',
    isPrimary: false,
  },
] as const;

const V11_PREVIEWS = [
  {
    to: '/quests/ce/versus',
    title: 'Versus Arena',
    description: '1v1 live Elo duels & async Ghost Challenges against classmates.',
    icon: Swords,
  },
  {
    to: '/quests/ce/mock',
    title: 'Mock Board Simulator',
    description: 'Full 3-subject timed PRC CELE simulation with weighted rating.',
    icon: ClipboardCheck,
  },
  {
    to: '/quests/ce/snap',
    title: 'Snap & Solve',
    description: 'Capture printed equations for guided step-by-step hints.',
    icon: Camera,
  },
] as const;

export function ModeHubPage() {
  return (
    <div className="space-y-8">
      {/* Top Telemetry Strip */}
      <StatusStrip />

      {/* Header */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
            Philippine CELE · Command Deck
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
            <GlitchText as="span" variant="heading" text="Mode Hub" />
          </h1>
        </div>
        <Link
          to="/play/sprint-demo"
          className="inline-flex items-center gap-2 font-hud text-xs font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-primary-text"
        >
          <Flame className="h-4 w-4 text-primary-text" aria-hidden="true" />
          <span>Quick Launch: Concept Sprint</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </header>

      {/* Primary Play Modes (Concept Sprint + Deep Solving) */}
      <section aria-label="Core training modes" className="grid gap-5 lg:grid-cols-2">
        {CORE_MODES.map((mode, idx) => {
          const Icon = mode.icon;
          return (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <HudCard interactive reticles grid className="h-full">
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="clip-chamfer-sm inline-flex items-center gap-2 bg-surface-2 px-3 py-1 font-hud text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        <Icon className={`h-3.5 w-3.5 ${mode.accentClass}`} aria-hidden="true" />
                        {mode.tag}
                      </span>
                      <span className="font-mono text-xs text-dim">{mode.metric}</span>
                    </div>

                    <h2 className="mt-4 font-display text-xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-2xl">
                      {mode.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{mode.description}</p>
                  </div>

                  <div className="flex items-center justify-between border-t border-line/60 pt-4">
                    <span className="font-mono text-xs text-dim">Adaptive Elo · Active</span>
                    <Link to={mode.to}>
                      <Button
                        variant={mode.isPrimary ? 'primary' : 'accent'}
                        size="md"
                        icon={<ArrowRight className="h-4 w-4" />}
                      >
                        Enter Arena
                      </Button>
                    </Link>
                  </div>
                </div>
              </HudCard>
            </motion.div>
          );
        })}
      </section>

      {/* Boss Battle Raid Wing (3 CELE Raid Bosses) */}
      <section aria-label="CELE Raid Bosses" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-danger" aria-hidden="true" />
            <h2 className="font-display text-lg font-extrabold uppercase tracking-[0.1em] text-text">
              <GlitchText as="span" variant="subheading" text="Boss Battle · CELE Raids" />
            </h2>
          </div>
          <span className="font-mono text-xs text-dim">
            3 Subject Guardians · Weak-Topic Targeted
          </span>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          {RAID_BOSSES.map((boss, idx) => (
            <motion.div
              key={boss.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            >
              <HudCard interactive className="h-full">
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="clip-chamfer-sm bg-danger/15 px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase text-danger">
                        {boss.subject}
                      </span>
                      <span className="tabular-nums font-mono text-xs text-primary-text">
                        +{boss.rewardCoins} Coins
                      </span>
                    </div>

                    <BossBar name={boss.name} hp={boss.hp} maxHp={boss.maxHp} />

                    <p className="text-xs text-muted">{boss.subtitle}</p>
                    <p className="font-mono text-[11px] text-dim">
                      Weakness: <span className="text-accent-text">{boss.weakness}</span>
                    </p>
                  </div>

                  <Link to={`/play/boss-${boss.id}`} className="block pt-2">
                    <Button variant="secondary" size="sm" className="w-full">
                      Engage {boss.subject} Boss
                    </Button>
                  </Link>
                </div>
              </HudCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Upcoming v1.1 Modules */}
      <section aria-label="Upcoming v1.1 modes" className="space-y-3">
        <h2 className="font-hud text-xs font-bold uppercase tracking-[0.16em] text-dim">
          Upcoming Telemetry Modules · v1.1
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {V11_PREVIEWS.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link key={mod.to} to={mod.to} className="block">
                <HudCard interactive elevated className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <span className="clip-chamfer-sm flex h-9 w-9 shrink-0 items-center justify-center bg-surface text-accent-text">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="clip-chamfer-sm bg-accent/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-accent-text">
                      v1.1
                    </span>
                  </div>
                  <h3 className="mt-3 font-hud text-sm font-bold uppercase tracking-wider text-text">
                    {mod.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{mod.description}</p>
                </HudCard>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
