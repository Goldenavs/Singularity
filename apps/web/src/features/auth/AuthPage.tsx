import { APP_NAME } from '@singularity/shared';
import { ArrowLeft, ArrowRight, KeyRound, Mail, Sparkles } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';
import { HudCard } from '@/components/ui/HudCard';
import { SingularityAmbientCanvas } from '@/features/landing/SingularityAmbientCanvas';

export function AuthPage({ mode = 'signin' }: { mode?: 'signin' | 'callback' }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [useMagicLink, setUseMagicLink] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);

  if (mode === 'callback') {
    return (
      <div className="relative flex min-h-dvh w-full items-center justify-center px-4 text-text">
        <SingularityAmbientCanvas />
        <div className="relative z-10 w-full max-w-md text-center">
          <HudCard reticles grid>
            <div className="flex flex-col items-center gap-4 py-4">
              <SingularityEmblem size="lg" showTicks />
              <h1 className="font-display text-xl font-extrabold uppercase tracking-[0.1em] text-text">
                Verifying Signal...
              </h1>
              <p className="text-sm text-muted">
                Syncing your session and claiming your provisional CELE Elo.
              </p>
              <Link to="/quests/ce" className="pt-2">
                <Button variant="primary" size="md" icon={<ArrowRight className="h-4 w-4" />}>
                  Continue to Hub
                </Button>
              </Link>
            </div>
          </HudCard>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!otpSent) {
      setOtpSent(true);
      return;
    }
    navigate('/quests/ce');
  };

  const handleOtpChange = (index: number, val: string) => {
    const char = val.replace(/\D/g, '').slice(-1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });
  };

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center px-4 py-10 text-text">
      <SingularityAmbientCanvas />

      <div className="relative z-10 w-full max-w-md space-y-4">
        <Link
          to="/quests/ce"
          className="inline-flex items-center gap-1.5 font-hud text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-primary-text"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Hub</span>
        </Link>

        <HudCard reticles grid accentBorder="accent">
          <div className="space-y-5">
            <div className="flex flex-col items-center text-center">
              <SingularityEmblem size="md" />
              <p className="mt-3 font-hud text-[11px] font-bold uppercase tracking-[0.18em] text-accent-text">
                {APP_NAME} · Claim Your Elo
              </p>
              <h1 className="mt-1 font-display text-2xl font-extrabold uppercase tracking-[0.06em] text-text">
                Sign In &amp; Sync
              </h1>
              <p className="mt-1 text-xs text-muted">
                Lock in your 1485 CELE Elo and Leitner Mistakes Inbox across devices.
              </p>
            </div>

            <div className="clip-chamfer-sm flex items-center gap-2 bg-primary/12 px-3.5 py-2.5 text-xs text-primary-text">
              <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Guest progress transfers automatically upon sign-in (UI preview).</span>
            </div>

            <button
              type="button"
              onClick={() => navigate('/quests/ce')}
              className="clip-chamfer-sm flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 border border-line bg-surface-2 px-4 py-2.5 font-hud text-xs font-bold uppercase tracking-wider text-text transition-colors hover:border-primary hover:bg-surface"
            >
              Continue with Google
            </button>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-line/70" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-dim">
                or email {useMagicLink ? 'magic link' : '6-digit otp'}
              </span>
              <div className="h-px flex-1 bg-line/70" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="block space-y-1.5">
                <span className="font-hud text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Email Address
                </span>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dim"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@singularity.ph"
                    className="clip-chamfer-sm min-h-11 w-full border border-line bg-surface-2 pl-10 pr-4 text-base text-text placeholder:text-dim focus:border-accent focus:outline-none sm:text-sm"
                  />
                </div>
              </label>

              {otpSent && !useMagicLink && (
                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 font-hud text-[11px] font-semibold uppercase tracking-wider text-accent-text">
                    <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                    Enter 6-Digit Verification Code
                  </span>
                  <div className="grid grid-cols-6 gap-2">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        aria-label={`OTP digit ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        className="clip-chamfer-sm h-12 border border-line bg-surface-2 text-center font-mono text-lg font-extrabold text-text focus:border-primary focus:outline-none"
                      />
                    ))}
                  </div>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {otpSent
                  ? useMagicLink
                    ? 'Open Hub (Preview)'
                    : 'Verify & Claim Elo'
                  : useMagicLink
                    ? 'Send Magic Link'
                    : 'Send 6-Digit OTP'}
              </Button>
            </form>

            <div className="flex items-center justify-between pt-1 text-xs">
              <button
                type="button"
                onClick={() => {
                  setUseMagicLink((m) => !m);
                  setOtpSent(false);
                }}
                className="cursor-pointer font-hud font-semibold uppercase tracking-wider text-muted hover:text-accent-text"
              >
                {useMagicLink ? 'Use 6-Digit OTP' : 'Use Magic Link Instead'}
              </button>
              <Link to="/quests/ce" className="text-dim hover:text-text">
                Skip for now
              </Link>
            </div>
          </div>
        </HudCard>
      </div>
    </div>
  );
}
