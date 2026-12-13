import { APP_NAME } from '@singularity/shared';
import { ArrowRight, Compass, LogIn, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { useTheme } from '@/app/providers';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';
import { DiagnosticRunner } from './DiagnosticRunner';
import { ExamCountdown } from './ExamCountdown';
import { InAppBrowserBanner } from './InAppBrowserBanner';

export function LandingPage() {
  const { theme, setTheme } = useTheme();
  const [diagnosticActive, setDiagnosticActive] = useState(false);

  const cycleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="relative flex min-h-dvh flex-col bg-bg text-text">
      <InAppBrowserBanner />

      {/* Minimal top header */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-4">
        <Link
          to="/"
          onClick={() => setDiagnosticActive(false)}
          className="flex items-center gap-2.5"
        >
          <SingularityEmblem size="sm" />
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.08em] text-text">
            {APP_NAME}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            aria-label="Toggle color theme"
            className="clip-chamfer-sm flex h-11 w-11 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-accent"
          >
            <span className="clip-chamfer-sm flex h-full w-full items-center justify-center bg-surface text-muted hover:text-text">
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </span>
          </button>

          <Button to="/auth" variant="secondary" size="sm" icon={<LogIn className="h-3.5 w-3.5" />}>
            Log In
          </Button>
        </div>
      </header>

      {/* Main hero or inline 5-item diagnostic */}
      <main className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4 py-8">
        {/* Subtle orbital reticle backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 800 800"
          className="pointer-events-none absolute h-[min(110vw,740px)] w-[min(110vw,740px)] text-line/45"
          fill="none"
        >
          <circle cx="400" cy="400" r="340" stroke="currentColor" strokeDasharray="4 10" />
          <circle cx="400" cy="400" r="240" stroke="currentColor" strokeDasharray="16 8 2 8" />
          <circle cx="400" cy="400" r="145" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
          {diagnosticActive ? (
            <DiagnosticRunner onExit={() => setDiagnosticActive(false)} />
          ) : (
            <>
              <SingularityEmblem size="lg" showTicks />

              <p className="mt-7 font-hud text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
                Philippine Civil Engineering Licensure Exam
              </p>

              <h1 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[0.06em] text-text sm:text-5xl">
                {APP_NAME}
              </h1>

              <p className="mt-2.5 max-w-md text-base text-muted sm:text-lg">
                Reach your singularity. Sharpen speed, accuracy, and board readiness with zero
                sign-up wall.
              </p>

              <div className="mt-7 flex w-full justify-center">
                <ExamCountdown />
              </div>

              {/* Primary + secondary chamfered CTAs */}
              <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => setDiagnosticActive(true)}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Start 5-Item Diagnostic
                </Button>
                <Button
                  to="/quests"
                  variant="secondary"
                  size="lg"
                  icon={<Compass className="h-4 w-4" />}
                >
                  Skip to Quests
                </Button>
              </div>

              <p className="mt-3 font-hud text-xs uppercase tracking-[0.1em] text-dim">
                No sign-up required · Instant provisional Elo
              </p>
            </>
          )}
        </div>
      </main>

      {/* Quiet compliance footer (SRS 11.2) */}
      <footer className="relative z-10 border-t border-line/60 px-4 py-4 text-center text-xs text-dim">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 sm:flex-row">
          <span>Independent study software · Not affiliated with or endorsed by the PRC.</span>
          <Link
            to="/legal"
            className="text-muted underline-offset-4 hover:text-accent-text hover:underline"
          >
            About, Attributions &amp; Privacy
          </Link>
        </div>
      </footer>
    </div>
  );
}
