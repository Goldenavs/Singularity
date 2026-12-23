import {
  ArrowLeft,
  Bell,
  BellRing,
  Camera,
  ClipboardCheck,
  ShoppingBag,
  Swords,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '@/components/ui/Button';
import { GlitchText } from '@/components/ui/GlitchText';
import { HudCard } from '@/components/ui/HudCard';
import { SingularityAmbientCanvas } from '@/features/landing/SingularityAmbientCanvas';

export type PreviewModuleId = 'versus' | 'shop' | 'mock' | 'snap' | 'challenge';

const MODULE_COPY: Record<
  PreviewModuleId,
  {
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    icon: typeof Swords;
    standalone?: boolean;
  }
> = {
  versus: {
    badge: 'Coming in v1.1 · PvP Telemetry',
    title: 'Versus Arena',
    description:
      'Go head-to-head in timed 1v1 CELE Elo duels or send async Ghost Challenges to classmates and university rivals.',
    highlights: [
      'Real-time 5-item Elo-matched duels',
      'Shareable Ghost Challenge links (/c/:code)',
      'Post-match speed & accuracy telemetry breakdown',
    ],
    icon: Swords,
  },
  shop: {
    badge: 'Coming in v1.1 · Study Coin Economy',
    title: 'Tactical Shop',
    description:
      'Spend Study Coins earned from Daily Quests and Raid Bosses on cosmetic avatar frames, HUD titles, and Streak Freezes.',
    highlights: [
      'Zero pay-to-win — purely earned Study Coins & cosmetics',
      'Stability Shields & Streak Freeze refills',
      'Unlockable Event Horizon & Singularity profile banners',
    ],
    icon: ShoppingBag,
  },
  mock: {
    badge: 'Coming in v1.1 · Exam Simulation',
    title: 'Mock Board Simulator',
    description:
      'Full 3-part timed PRC CELE board simulation with strict PSAD (35%), AMSTHC (35%), and HGE (30%) weighted scoring.',
    highlights: [
      'Authentic 50% subject floor & 70% weighted passing check',
      'End-of-exam topic heat map & Mistake Inbox auto-export',
      'Paced break timers matching PRC board schedules',
    ],
    icon: ClipboardCheck,
  },
  snap: {
    badge: 'Coming in v1.1 · Vision Assist',
    title: 'Snap & Solve',
    description:
      'Capture a photo of any printed engineering problem to receive structured Socratic hints and CalcTech setup steps.',
    highlights: [
      'LaTeX equation OCR with unit verification',
      'Guided step-by-step hints instead of raw spoilers',
      'One-tap save straight into your Reviewer Vault',
    ],
    icon: Camera,
  },
  challenge: {
    badge: 'Coming in v1.1 · Async Duel Link',
    title: 'Ghost Challenge',
    description:
      'Beat a friend’s recorded speed and accuracy run on the exact same 5-item CELE problem set.',
    highlights: [
      'Instant side-by-side split timer comparison',
      'Bonus Study Coins for dethroning the ghost score',
      'Works with zero sign-up required for first match',
    ],
    icon: Users,
    standalone: true,
  },
};

export function ComingSoonPage({ module }: { module: PreviewModuleId }) {
  const [notified, setNotified] = useState(false);
  const info = MODULE_COPY[module];
  const Icon = info.icon;

  const content = (
    <div className="mx-auto max-w-3xl space-y-6">
      <HudCard reticles grid accentBorder="accent">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="clip-chamfer-sm inline-flex items-center gap-2 bg-accent/15 px-3 py-1 font-mono text-xs font-bold uppercase text-accent-text">
              <Icon className="h-4 w-4" aria-hidden="true" />
              {info.badge}
            </span>
          </div>

          <div>
            <h1 className="font-display text-2xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-4xl">
              <GlitchText as="span" variant="heading" text={info.title} />
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {info.description}
            </p>
          </div>

          <ul className="space-y-2.5">
            {info.highlights.map((item) => (
              <li
                key={item}
                className="clip-chamfer-sm flex items-center gap-2.5 border border-line/70 bg-surface-2/85 px-4 py-2.5 text-xs text-text sm:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 bg-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              variant={notified ? 'accent' : 'primary'}
              onClick={() => setNotified((n) => !n)}
              icon={notified ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
            >
              {notified ? 'Release Alert Armed' : 'Notify Me on Launch'}
            </Button>
            <Link to="/quests/ce">
              <Button variant="secondary" icon={<ArrowLeft className="h-4 w-4" />}>
                Back to Mode Hub
              </Button>
            </Link>
          </div>
        </div>
      </HudCard>
    </div>
  );

  if (info.standalone) {
    return (
      <div className="relative flex min-h-dvh w-full items-center justify-center px-4 py-10 text-text">
        <SingularityAmbientCanvas />
        <div className="relative z-10 w-full">{content}</div>
      </div>
    );
  }

  return content;
}
