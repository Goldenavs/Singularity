import { useReducedMotion } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { AuthSidebar } from './AuthSidebar';
import { HeroCombatDemo } from './HeroCombatDemo';
import { InAppBrowserBanner } from './InAppBrowserBanner';
import { LandingNavbar } from './LandingNavbar';
import { LandingSections } from './LandingSections';
import { SingularityAmbientCanvas } from './SingularityAmbientCanvas';

export function LandingPage() {
  useSmoothScroll();
  const prefersReducedMotion = useReducedMotion();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const handleScrollToHero = () => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;
    if (!prefersReducedMotion && window.matchMedia?.('(pointer: fine)').matches) {
      window.dispatchEvent(new CustomEvent('singularity:scrollto', { detail: { id: 'hero' } }));
    } else {
      const top = heroEl.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  };

  return (
    <div className="relative flex min-h-dvh w-full flex-col text-text lg:flex-row">
      {/* Full-page cosmic smoke + interactive particle canvas */}
      <SingularityAmbientCanvas />

      {/* Mobile: full-screen initial auth panel; Desktop: fixed collapsible/draggable left panel */}
      <AuthSidebar isCollapsed={sidebarCollapsed} onToggleCollapse={setSidebarCollapsed} />

      {/* Main Scrollable Landing Experience */}
      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <InAppBrowserBanner />

        {/* SECTION 1: FULL-VIEWPORT HERO (NO NAVBAR HERE) */}
        <section
          id="hero"
          className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden border-b border-line/60 px-4 py-8 sm:px-6 lg:px-10"
        >
          <div className="relative z-10 w-full">
            <HeroCombatDemo />
          </div>
        </section>

        {/* STICKY NAVBAR ONLY APPEARS STARTING AT #mission (DESKTOP + MOBILE) */}
        <LandingNavbar sidebarCollapsed={sidebarCollapsed} onNavigateSection={() => {}} />

        {/* SECTIONS 2–5: STORY, MODES, MATH ENGINE, RANK LADDER */}
        <LandingSections onStartDiagnostic={handleScrollToHero} />

        {/* FOOTER */}
        <footer className="border-t border-line/70 bg-surface/85 px-4 py-6 text-xs text-dim backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex w-full flex-col items-center justify-between gap-3 sm:flex-row">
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
