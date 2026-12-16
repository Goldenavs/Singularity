import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  Cpu,
  Flame,
  Inbox,
  ShieldAlert,
  Swords,
  Target,
  Zap,
} from 'lucide-react';
import { MathText } from '@/components/math/MathText';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';

const SUBJECT_PREVIEW = [
  { code: 'PSAD', name: 'Structural Analysis & Design', weight: '35%', score: 78 },
  { code: 'AMSTHC', name: 'Applied Math, Surveying, Transpo & Mgmt', weight: '35%', score: 72 },
  { code: 'HGE', name: 'Hydraulics & Geotechnical Engineering', weight: '30%', score: 54 },
] as const;

const MODES = [
  {
    icon: Zap,
    tag: '20–30 s / item',
    title: 'Concept Sprint',
    desc: 'Rapid-fire drills on NSCP provisions, soil mechanics, surveying theory, and formula recognition under a strict clock.',
    accent: 'primary' as const,
  },
  {
    icon: Cpu,
    tag: '2–4 min / item',
    title: 'Deep Solving',
    desc: 'Multi-step parametric engineering problems with randomized inputs, analytical derivations, and calculator walkthroughs.',
    accent: 'accent' as const,
  },
  {
    icon: Swords,
    tag: '3 Raid Bosses',
    title: 'Boss Battles',
    desc: 'Challenge PSAD Colossus, AMSTHC Automaton, and HGE Leviathan. Concept hits deal damage; Deep Solving lands crits.',
    accent: 'primary' as const,
  },
  {
    icon: Inbox,
    tag: '3-Box Leitner',
    title: 'Mistakes Inbox',
    desc: 'Every missed item returns on +1d, +3d, and +7d intervals with fresh randomized numbers so you master the method.',
    accent: 'accent' as const,
  },
] as const;

const RANK_TIERS = [
  { name: 'Initiate', elo: '< 1050', colorVar: 'var(--rank-initiate)', note: 'Starting orbit' },
  { name: 'Vector', elo: '1050 – 1199', colorVar: 'var(--rank-vector)', note: 'Gaining momentum' },
  { name: 'Catalyst', elo: '1200 – 1349', colorVar: 'var(--rank-catalyst)', note: 'Exam baseline' },
  { name: 'Apex', elo: '1350 – 1499', colorVar: 'var(--rank-apex)', note: 'Sharp precision' },
  {
    name: 'Event Horizon',
    elo: '1500 – 1699',
    colorVar: 'var(--rank-event-horizon)',
    note: 'Top contender',
  },
  {
    name: 'Singularity',
    elo: '1700+',
    colorVar: 'var(--rank-singularity)',
    note: 'Total convergence',
    isTop: true,
  },
] as const;

const CALCTECH_KEYS = ['MODE', '5', '3', 'w', '=', 'L', '='] as const;

interface LandingSectionsProps {
  onStartDiagnostic: () => void;
}

export function LandingSections({ onStartDiagnostic }: LandingSectionsProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto w-full max-w-5xl space-y-24 px-4 py-16 sm:px-6 sm:py-24">
      {/* SECTION 2: THE MISSION / CONVERGENCE STORY */}
      <section id="mission" className="scroll-mt-20 space-y-8">
        <div className="max-w-2xl space-y-3">
          <GlitchText
            as="p"
            variant="subheading"
            text="01 // The Problem & Convergence"
            className="font-hud text-xs font-semibold uppercase tracking-[0.16em] text-accent-text"
          />
          <GlitchText
            as="h2"
            variant="heading"
            text="Passive reading fades under a 6-hour board clock."
            className="font-hud text-2xl font-bold text-text sm:text-4xl"
          />
          <GlitchText as="p" variant="body" className="text-base leading-relaxed text-muted">
            Static review PDFs hide your blind spots until exam day. Singularity tracks your skill
            separately across <strong className="text-text">PSAD</strong>,{' '}
            <strong className="text-text">AMSTHC</strong>, and{' '}
            <strong className="text-text">HGE</strong> — turning every practice run into a live
            Projected Board Rating.
          </GlitchText>
        </div>

        <HudCard grid reticles>
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
            <div>
              <GlitchText
                as="p"
                variant="subheading"
                text="Projected Board Rating Preview"
                className="font-hud text-xs font-semibold uppercase tracking-[0.12em] text-dim"
              />
              <div className="mt-1 flex items-baseline gap-3">
                <span className="tabular-nums font-mono text-4xl font-bold text-text">68.70%</span>
                <span className="clip-chamfer-sm bg-warning/20 px-2.5 py-0.5 font-hud text-[11px] font-semibold uppercase tracking-wider text-warning">
                  Provisional
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-warning">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <GlitchText
                as="span"
                variant="subheading"
                text="HGE approaching 50% floor"
                className="font-hud font-semibold uppercase tracking-wider"
              />
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {SUBJECT_PREVIEW.map((subj, idx) => {
              const isWarning = subj.score < 55;
              return (
                <div key={subj.code} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-hud font-semibold uppercase tracking-wider text-text">
                      {subj.code}{' '}
                      <span className="hidden font-body font-normal normal-case text-muted sm:inline">
                        — {subj.name}
                      </span>
                    </span>
                    <span className="tabular-nums font-mono text-muted">
                      <span className={isWarning ? 'font-bold text-warning' : 'text-text'}>
                        {subj.score}%
                      </span>{' '}
                      <span className="text-dim">({subj.weight})</span>
                    </span>
                  </div>
                  <div className="relative h-2.5 w-full bg-surface-2">
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[50%] top-0 z-10 w-px bg-danger/70"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-[70%] top-0 z-10 w-px bg-success/80"
                    />
                    <motion.div
                      initial={prefersReducedMotion ? { width: `${subj.score}%` } : { width: 0 }}
                      whileInView={{ width: `${subj.score}%` }}
                      viewport={{ once: false, amount: 0.4 }}
                      transition={{ duration: 0.65, delay: idx * 0.1, ease: 'easeOut' }}
                      className={['h-full', isWarning ? 'bg-warning' : 'bg-primary'].join(' ')}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-dim">
            <span>Red line: 50% floor · Green line: 70% passing average</span>
            <span>Practice estimate · Not a PRC result</span>
          </div>
        </HudCard>
      </section>

      {/* SECTION 3: COMBAT MODES */}
      <section id="modes" className="scroll-mt-20 space-y-8">
        <div className="max-w-2xl space-y-3">
          <GlitchText
            as="p"
            variant="subheading"
            text="02 // Combat Modes"
            className="font-hud text-xs font-semibold uppercase tracking-[0.16em] text-primary-text"
          />
          <GlitchText
            as="h2"
            variant="heading"
            text="Every study session has stakes and momentum."
            className="font-hud text-2xl font-bold text-text sm:text-4xl"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {MODES.map((mode) => {
            const Icon = mode.icon;
            return (
              <HudCard key={mode.title} reticles interactive className="h-full">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={[
                      'clip-chamfer-sm inline-flex h-10 w-10 items-center justify-center bg-surface-2',
                      mode.accent === 'primary' ? 'text-primary-text' : 'text-accent-text',
                    ].join(' ')}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-dim">
                    {mode.tag}
                  </span>
                </div>
                <GlitchText
                  as="h3"
                  variant="subheading"
                  text={mode.title}
                  className="hover-glitch-once mt-4 font-hud text-lg font-bold text-text transition-colors group-hover/card:text-accent-text"
                />
                <GlitchText
                  as="p"
                  variant="body"
                  text={mode.desc}
                  className="mt-1.5 text-sm leading-relaxed text-muted"
                />
              </HudCard>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: DETERMINISTIC MATH ENGINE */}
      <section id="engine" className="scroll-mt-20">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            <GlitchText
              as="p"
              variant="subheading"
              text="03 // Deterministic Math Engine"
              className="font-hud text-xs font-semibold uppercase tracking-[0.16em] text-accent-text"
            />
            <GlitchText
              as="h2"
              variant="heading"
              text="Verified by SymPy. Never memorized by luck."
              className="font-hud text-2xl font-bold text-text sm:text-4xl"
            />
            <GlitchText as="p" variant="body" className="text-base leading-relaxed text-muted">
              Parametric Python templates generate randomized realistic engineering inputs with one
              exact symbolic answer and three realistic error-model distractors — plus step-by-step{' '}
              <strong className="text-text">calculator keystroke walkthroughs</strong> matched to
              your model.
            </GlitchText>
            <ul className="space-y-2 text-sm text-muted">
              <GlitchText as="li" variant="body" className="flex items-center gap-2">
                <Target className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                <span>Exact symbolic math with +/-1% numeric tolerance</span>
              </GlitchText>
              <GlitchText as="li" variant="body" className="flex items-center gap-2">
                <Calculator className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                <span>Per-model keystrokes (fx-991ES PLUS, fx-570ES PLUS, fx-991EX)</span>
              </GlitchText>
            </ul>
          </div>

          <HudCard grid reticles accentBorder="accent">
            <div className="flex items-center justify-between text-xs">
              <GlitchText
                as="span"
                variant="subheading"
                text="Parametric Template · PSAD-01"
                className="font-hud font-semibold uppercase tracking-[0.1em] text-accent-text"
              />
              <span className="clip-chamfer-sm bg-success/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-success">
                SYMPY VERIFIED
              </span>
            </div>

            <div className="mt-4 border border-line bg-surface-2 px-4 py-4 text-center">
              <MathText
                latex="M_{\max} = \frac{w L^2}{8} = \frac{24(6.0)^2}{8} = 108.0\ \text{kN}\cdot\text{m}"
                displayMode
              />
            </div>

            <div className="mt-4">
              <GlitchText
                as="p"
                variant="subheading"
                text="Calculator Sequence · fx-991EX"
                className="mb-2 font-hud text-[11px] font-semibold uppercase tracking-[0.12em] text-dim"
              />
              <div className="flex flex-wrap gap-1.5">
                {CALCTECH_KEYS.map((key, idx) => (
                  <span
                    key={`${key}-${idx}`}
                    className="group clip-chamfer-sm inline-flex cursor-default bg-line p-px transition-colors duration-200 hover:bg-accent"
                  >
                    <span className="clip-chamfer-sm relative overflow-hidden bg-surface-2 px-2.5 py-1 font-mono text-xs font-semibold text-text">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-text/15 to-transparent opacity-0 group-hover:animate-shine-once"
                      />
                      <span className="relative z-10">{key}</span>
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </HudCard>
        </div>
      </section>

      {/* SECTION 5: ACCRETION HEAT RANK LADDER + FINAL CTA */}
      <section id="ranks" className="scroll-mt-20 space-y-8">
        <div className="max-w-2xl space-y-3">
          <GlitchText
            as="p"
            variant="subheading"
            text="04 // Accretion Heat Scale"
            className="font-hud text-xs font-semibold uppercase tracking-[0.16em] text-primary-text"
          />
          <GlitchText
            as="h2"
            variant="heading"
            text="Climb from cold dust to Singularity."
            className="font-hud text-2xl font-bold text-text sm:text-4xl"
          />
          <GlitchText
            as="p"
            variant="body"
            text="Guess-adjusted Elo rewards genuine mastery, not random guessing or pay-to-win grinding."
            className="text-base text-muted"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {RANK_TIERS.map((tier) => (
            <div
              key={tier.name}
              className="group clip-chamfer-sm bg-line p-px transition-colors duration-200 hover:bg-primary"
            >
              <div className="clip-chamfer-sm relative flex h-full flex-col justify-between overflow-hidden bg-surface p-3.5">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-text/10 to-transparent opacity-0 group-hover:animate-shine-once"
                />
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden="true"
                    className={[
                      'h-3 w-3 rounded-full',
                      'isTop' in tier && tier.isTop ? 'accretion-ring' : '',
                    ].join(' ')}
                    style={
                      'isTop' in tier && tier.isTop ? undefined : { backgroundColor: tier.colorVar }
                    }
                  />
                  <Flame className="h-3.5 w-3.5 text-dim" aria-hidden="true" />
                </div>
                <div className="mt-4">
                  <GlitchText
                    as="p"
                    variant="subheading"
                    text={tier.name}
                    className="hover-glitch-once font-display text-xs font-bold uppercase tracking-[0.06em] text-text transition-colors group-hover:text-primary-text"
                  />
                  <p className="tabular-nums mt-0.5 font-mono text-[11px] text-muted">{tier.elo}</p>
                  <GlitchText
                    as="p"
                    variant="body"
                    text={tier.note}
                    className="mt-1 text-[11px] text-dim"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Final Instaplay Callout */}
        <HudCard grid reticles accentBorder="primary">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <GlitchText
                as="p"
                variant="subheading"
                text="Ready in 5 seconds"
                className="font-hud text-xs font-semibold uppercase tracking-[0.14em] text-primary-text"
              />
              <GlitchText
                as="h3"
                variant="heading"
                text="Find your starting Elo right now."
                className="mt-1 font-display text-xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-2xl"
              />
              <GlitchText
                as="p"
                variant="body"
                text="Five real CELE items. Zero sign-up required to start."
                className="mt-1 text-sm text-muted"
              />
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={onStartDiagnostic}
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Start 5-Item Diagnostic
            </Button>
          </div>
        </HudCard>
      </section>
    </div>
  );
}
