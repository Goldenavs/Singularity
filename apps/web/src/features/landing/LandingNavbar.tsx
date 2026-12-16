import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogIn, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { id: 'mission', label: 'Mission' },
  { id: 'modes', label: 'Modes' },
  { id: 'engine', label: 'Engine' },
  { id: 'ranks', label: 'Ranks' },
] as const;

const SCROLL_SPY_SECTIONS = ['hero', 'mission', 'modes', 'engine', 'ranks'] as const;

interface LandingNavbarProps {
  sidebarCollapsed: boolean;
  onOpenAuth: () => void;
  onNavigateSection: () => void;
}

export function LandingNavbar({
  sidebarCollapsed,
  onOpenAuth,
  onNavigateSection,
}: LandingNavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      for (const id of [...SCROLL_SPY_SECTIONS].reverse()) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.42) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    onNavigateSection();
    isScrollingRef.current = true;

    window.requestAnimationFrame(() => {
      const element = document.getElementById(id);
      if (element) {
        if (!prefersReducedMotion && window.matchMedia?.('(pointer: fine)').matches) {
          window.dispatchEvent(new CustomEvent('singularity:scrollto', { detail: { id } }));
        } else {
          const top = element.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
        window.setTimeout(() => {
          isScrollingRef.current = false;
        }, 750);
      } else {
        isScrollingRef.current = false;
      }
    });
  };

  return (
    <div className="pointer-events-none sticky top-0 z-40 w-full">
      <motion.nav
        aria-label="Landing navigation"
        initial={prefersReducedMotion ? { y: 0 } : { y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="flex w-full flex-col items-center px-3 py-3 sm:px-5 sm:py-4"
      >
        <div className="pointer-events-none relative w-full">
          {/* Floating Chamfered Frosted Glass HUD Bar */}
          <div className="clip-chamfer-sm pointer-events-auto w-full bg-line/80 p-px shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-accent/60">
            <div className="clip-chamfer-sm flex w-full items-center justify-between gap-3 bg-surface/75 px-4 py-2.5 backdrop-blur-xl sm:px-6 lg:justify-evenly lg:py-3">
              {/* Brand / Overview button */}
              <button
                type="button"
                onClick={() => scrollTo('hero')}
                className={[
                  'nav-energy-link relative flex shrink-0 cursor-pointer items-center gap-2.5 py-1 font-display text-sm font-extrabold uppercase tracking-[0.1em] transition-colors sm:text-base',
                  activeSection === 'hero' ? 'nav-energy-active' : 'text-text',
                  !sidebarCollapsed && 'lg:hidden',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <SingularityEmblem size="sm" />
                <span>{APP_NAME}</span>
                {activeSection === 'hero' && (
                  <motion.span
                    layoutId="landing-nav-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="nav-energy-bar absolute -bottom-1 left-0 right-0 h-[2px]"
                  />
                )}
              </button>

              {/* Equally spaced desktop section links with animated purple <-> orange hover + active indicator */}
              <div className="hidden lg:contents">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className={[
                        'nav-energy-link relative cursor-pointer px-2 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] transition-colors xl:text-sm',
                        isActive ? 'nav-energy-active' : 'text-muted',
                      ].join(' ')}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="landing-nav-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="nav-energy-bar absolute -bottom-1 left-0 right-0 h-[2px]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mobile controls (Auth drawer + Menu dropdown) */}
              <div className="flex shrink-0 items-center gap-2 lg:hidden">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onOpenAuth}
                  icon={<LogIn className="h-3.5 w-3.5" />}
                >
                  Log In
                </Button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  aria-label="Toggle mobile menu"
                  aria-expanded={isMobileMenuOpen}
                  className="group clip-chamfer-sm flex h-9 w-9 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-primary"
                >
                  <span className="clip-chamfer-sm flex h-full w-full items-center justify-center bg-surface-2 text-muted transition-colors group-hover:text-primary-text">
                    {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Chamfered Mobile Dropdown Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-auto absolute left-0 top-full mt-3 w-full lg:hidden"
              >
                <div className="clip-chamfer-md bg-line/90 p-px shadow-2xl">
                  <div className="clip-chamfer-md flex flex-col gap-4 bg-surface/92 p-5 backdrop-blur-2xl">
                    {NAV_LINKS.map((link) => {
                      const isActive = activeSection === link.id;
                      return (
                        <button
                          key={link.id}
                          type="button"
                          onClick={() => scrollTo(link.id)}
                          className={[
                            'nav-energy-link cursor-pointer border-b border-line/50 pb-3.5 text-left font-display text-sm font-bold uppercase tracking-[0.14em] last:border-0 last:pb-0',
                            isActive ? 'nav-energy-active' : 'text-muted',
                          ].join(' ')}
                        >
                          {link.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>
    </div>
  );
}
