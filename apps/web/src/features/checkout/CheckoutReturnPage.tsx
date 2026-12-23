import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';
import { HudCard } from '@/components/ui/HudCard';
import { SingularityAmbientCanvas } from '@/features/landing/SingularityAmbientCanvas';

const SEASON_PASS_ENTITLEMENTS = [
  'Unlimited Deep Solving sessions with full Analytical + CalcTech derivations',
  'Unrestricted CELE Raid Boss engagements (PSAD Colossus, AMSTHC Automaton, HGE Leviathan)',
  'Full Leitner Mistakes Inbox & Stability Shield Forge progression',
  'Complete CELE Formula & CalcTech Reviewer Vault with offline PWA caching',
] as const;

export function CheckoutReturnPage() {
  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center px-4 py-10 text-text">
      <SingularityAmbientCanvas />

      <div className="relative z-10 w-full max-w-xl">
        <HudCard reticles grid accentBorder="primary">
          <div className="space-y-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <SingularityEmblem size="lg" showTicks />
              <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-success/15 px-3 py-1 font-hud text-xs font-bold uppercase tracking-[0.16em] text-success">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                CELE Season Pass · Preview
              </span>
              <h1 className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-3xl">
                Confirming Entitlements
              </h1>
              <p className="max-w-md text-sm text-muted">
                Payment verification is handled via server webhooks. Once active, your Season Pass
                unlocks every launch CELE module below:
              </p>
            </div>

            <ul className="space-y-2.5 text-left">
              {SEASON_PASS_ENTITLEMENTS.map((item) => (
                <li
                  key={item}
                  className="clip-chamfer-sm flex items-start gap-2.5 border border-line/70 bg-surface-2/85 p-3 text-xs text-text sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link to="/quests/ce">
                <Button variant="primary" size="lg" icon={<ArrowRight className="h-4 w-4" />}>
                  Enter CELE Hub
                </Button>
              </Link>
              <Link to="/settings">
                <Button variant="secondary" size="lg">
                  Back to Settings
                </Button>
              </Link>
            </div>
          </div>
        </HudCard>
      </div>
    </div>
  );
}
