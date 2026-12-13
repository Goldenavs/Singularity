import { APP_NAME } from '@singularity/shared';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowDown, ArrowRight, Compass, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';
import { AuthSidebar } from './AuthSidebar';
import { DiagnosticRunner } from './DiagnosticRunner';
import { ExamCountdown } from './ExamCountdown';
import { InAppBrowserBanner } from './InAppBrowserBanner';
import { LandingNavbar } from './LandingNavbar';
import { LandingSections } from './LandingSections';

const heroContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 280, damping: 24 },
  },
};

export function LandingPage() {
  const prefersReducedMotion = useReducedMotion();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileAuthOpen, setMobileAuthOpen] = useState(false);
  const [diagnosticActive, setDiagnosticActive] = useState(false);

  const handleStartDiagnostic = () => {
    setDiagnosticActive(true);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="flex min-h-dvh w-full bg-bg text-text">
      {/* Left Collapsible / Draggable Auth Sidebar (desktop fixed + mobile drawer) */}
      <AuthSidebar
        isCollapsed={sidebarCollapsed}
        onToggleCollapse={setSidebarCollapsed}
        mobileOpen={mobileAuthOpen}
        onCloseMobile={() => setMobileAuthOpen(false)}
      />

      {/* Right Main Scrollable Landing Experience */}
      <div className="flex min-w-0 flex-1 flex-col">
        <InAppBrowserBanner />

        <LandingNavbar
          sidebarCollapsed={sidebarCollapsed}
          onOpenAuth={() => setMobileAuthOpen(true)}
          onStartDiagnostic={handleStartDiagnostic}
        />

        {/* SECTION 1: HERO (INSTAPLAY FIRST) */}
        <section
          id="hero"
          className="splash-starfield relative flex min-h-[calc(100dvh-57px)] flex-col items-center justify-center overflow-hidden border-b border-line/60 px-4 py-12 sm:px-6"
        >
          {/* Rotating orbital reticle rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 800"
            className="pointer-events-none absolute h-[min(115vw,760px)] w-[min(115vw,760px)] text-line/55"
            fill="none"
          >
            <g className="animate-orbit-slow origin-center">
              <circle cx="400" cy="400" r="350" stroke="currentColor" strokeDasharray="4 10" />
              <circle cx="400" cy="50" r="3.5" fill="var(--primary)" />
            </g>
            <g className="animate-orbit-reverse origin-center">
              <circle cx="400" cy="400" r="245" stroke="currentColor" strokeDasharray="16 8 2 8" />
              <circle cx="645" cy="400" r="3" fill="var(--accent)" />
            </g>
            <circle cx="400" cy="400" r="145" stroke="currentColor" strokeWidth="0.75" />
          </svg>

          <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
            {diagnosticActive ? (
              <DiagnosticRunner onExit={() => setDiagnosticActive(false)} />
            ) : (
              <motion.div
                initial={prefersReducedMotion ? 'visible' : 'hidden'}
                animate="visible"
                variants={heroContainer}
                className="flex w-full flex-col items-center"
              >
                {/* Ambient floating Singularity Emblem */}
                <motion.div
                  variants={heroItem}
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
                  }
                >
                  <SingularityEmblem size="xl" showTicks />
                </motion.div>

                {/* Unbroken chamfered season badge */}
                <motion.div variants={heroItem} className="clip-chamfer-sm mt-7 bg-accent/65 p-px">
                  <span className="clip-chamfer-sm inline-flex items-center gap-1.5 bg-surface px-3.5 py-1 font-hud text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    Philippine CELE · 2027 Season
                  </span>
                </motion.div>

                <motion.h1
                  variants={heroItem}
                  className="mt-4 font-display text-3xl font-extrabold uppercase tracking-[0.08em] text-text sm:text-5xl"
                >
                  {APP_NAME}
                </motion.h1>

                <motion.p
                  variants={heroItem}
                  className="mt-3 max-w-lg text-base leading-relaxed text-muted sm:text-lg"
                >
                  Reach your singularity. Converge speed, deterministic engineering math, and
                  boss-battle progression into real board readiness.
                </motion.p>

                <motion.div variants={heroItem} className="mt-7 flex w-full justify-center">
                  <ExamCountdown />
                </motion.div>

                {/* Instaplay CTAs (no login wall) */}
                <motion.div
                  variants={heroItem}
                  className="mt-7 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center"
                >
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleStartDiagnostic}
                    icon={<ArrowRight className="h-4 w-4" />}
                  >
                    Start 5-Item Diagnostic
                  </Button>
                  <Button
                    to="/quests/ce"
                    variant="secondary"
                    size="lg"
                    icon={<Compass className="h-4 w-4" />}
                  >
                    Instaplay Hub
                  </Button>
                </motion.div>

                <motion.p
                  variants={heroItem}
                  className="mt-3 font-hud text-[11px] font-semibold uppercase tracking-[0.12em] text-dim"
                >
                  No sign-up wall · Answer your first item in 5 seconds
                </motion.p>

                <motion.a
                  variants={heroItem}
                  href="#mission"
                  className="group mt-10 inline-flex items-center gap-1.5 font-hud text-xs font-semibold uppercase tracking-[0.14em] text-dim transition-colors hover:text-accent-text"
                >
                  <span>Explore the system</span>
                  <motion.span
                    animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                    transition={
                      prefersReducedMotion
                        ? undefined
                        : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
                    }
                    className="inline-flex"
                  >
                    <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.span>
                </motion.a>
              </motion.div>
            )}
          </div>
        </section>

        {/* SECTIONS 2–5: STORY, MODES, MATH ENGINE, RANK LADDER */}
        <LandingSections onStartDiagnostic={handleStartDiagnostic} />

        {/* FOOTER */}
        <footer className="border-t border-line/70 bg-surface px-4 py-6 text-xs text-dim sm:px-6">
          <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 sm:flex-row">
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
    </div>
  );
}
