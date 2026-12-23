import { BookOpen, Mail, Scale, ShieldAlert } from 'lucide-react';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';

const ATTRIBUTIONS = [
  {
    name: 'Fontsource (Orbitron, Chakra Petch, IBM Plex Sans, JetBrains Mono)',
    license: 'OFL-1.1',
  },
  { name: 'Lucide Icons', license: 'ISC License' },
  { name: 'KaTeX Math Typesetting', license: 'MIT License' },
  { name: 'Game-icons.net & DiceBear (Planned Avatar/Badge Assets)', license: 'CC BY 3.0 / MIT' },
] as const;

export function LegalPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="font-hud text-xs font-semibold uppercase tracking-[0.18em] text-accent-text">
          Transparency &amp; Compliance
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
          <GlitchText as="span" variant="heading" text="About, Attributions & Privacy" />
        </h1>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <HudCard reticles accentBorder="primary">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary-text">
              <ShieldAlert className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                PRC Non-Affiliation Disclaimer
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Singularity is an independent licensure exam study platform. It is{' '}
              <strong className="text-text">
                not affiliated with, endorsed by, or sponsored by
              </strong>{' '}
              the Professional Regulation Commission (PRC), the Board of Civil Engineering, or any
              review center. All Projected Ratings and Elo scores are internal study estimates.
            </p>
          </div>
        </HudCard>

        <HudCard reticles>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-accent-text">
              <Scale className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Privacy &amp; Data Protection
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Singularity collects only the minimum study telemetry required to compute adaptive
              Elo, Leitner spaced repetition schedules, and leaderboard standings in accordance with
              the Philippine Data Privacy Act of 2012 (RA 10173). Users may export or delete their
              data at any time in Settings.
            </p>
          </div>
        </HudCard>

        <HudCard>
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-accent-text">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Open-Source &amp; Asset Attributions
              </h2>
            </div>
            <ul className="space-y-2">
              {ATTRIBUTIONS.map((attr) => (
                <li
                  key={attr.name}
                  className="clip-chamfer-sm flex flex-wrap items-center justify-between gap-2 border border-line/60 bg-surface-2 px-3.5 py-2 text-xs"
                >
                  <span className="font-medium text-text">{attr.name}</span>
                  <span className="font-mono text-[11px] text-dim">{attr.license}</span>
                </li>
              ))}
            </ul>
          </div>
        </HudCard>

        <HudCard>
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-primary-text">
              <Mail className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-base font-extrabold uppercase tracking-[0.08em] text-text">
                Original Content &amp; Takedown Contact
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-muted">
              Every problem, derivation, and CalcTech walkthrough in Singularity is authored
              originally for educational review. If you believe any item infringes copyright, please
              report the item ID for immediate review and removal.
            </p>
            <p className="font-mono text-xs text-accent-text">legal@singularity-review.ph</p>
          </div>
        </HudCard>
      </div>
    </div>
  );
}
