import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogIn, Menu, Moon, Play, Sun, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/app/providers';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { id: 'mission', label: 'Mission' },
  { id: 'modes', label: 'Modes' },
  { id: 'engine', label: 'Engine' },
  { id: 'ranks', label: 'Ranks' },
] as const;

const SCROLL_SPY_SECTIONS = ['hero', 'mission', 'modes', 'engine', 'ranks'] as const;

function StaggeredGlitchLabel({
  text,
  active,
  baseColorClass = 'text-muted',
  accentColorClass = 'text-accent-text',
  className = '',
}: {
  text: string;
  active: boolean;
  baseColorClass?: string;
  accentColorClass?: string;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [hoverTick, setHoverTick] = useState(0);
  const [hovered, setHovered] = useState(false);

  const isHighlighted = active || hovered;

  return (
    <span
      onMouseEnter={() => {
        setHovered(true);
        if (!prefersReducedMotion) setHoverTick((n) => n + 1);
      }}
      onMouseLeave={() => setHovered(false)}
      className={['inline-flex items-center whitespace-pre', className].join(' ')}
    >
      {text.split('').map((char, idx) => (
        <span
          key={`${idx}-${hoverTick}`}
          style={
            !prefersReducedMotion && (hovered || active)
              ? {
                  animationDelay: `${idx * 28}ms`,
                  transitionDelay: `${idx * 22}ms`,
                }
              : { transitionDelay: `${idx * 12}ms` }
          }
          className={[
            'inline-block transition-colors duration-200',
            isHighlighted ? accentColorClass : baseColorClass,
            !prefersReducedMotion && hoverTick > 0 && hovered && 'glitch-letter-active',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

interface LandingNavbarProps {
  sidebarCollapsed: boolean;
  onOpenAuth: () => void;
  onStartDiagnostic: () => void;
}

export function LandingNavbar({
  sidebarCollapsed,
  onOpenAuth,
  onStartDiagnostic,
}: LandingNavbarProps) {
  const { theme, setTheme } = useTheme();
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
          if (rect.top < window.innerHeight * 0.4) {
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
    isScrollingRef.current = true;

    const element = document.getElementById(id);
    if (element) {
      if (!prefersReducedMotion && window.matchMedia?.('(pointer: fine)').matches) {
        window.dispatchEvent(new CustomEvent('singularity:scrollto', { detail: { id } }));
      } else {
        const top = element.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
      window.setTimeout(() => {
        isScrollingRef.current = false;
      }, 750);
    } else {
      isScrollingRef.current = false;
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="pointer-events-none sticky top-0 z-40 w-full">
      <motion.nav
        aria-label="Landing navigation"
        initial={prefersReducedMotion ? { y: 0 } : { y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="mx-auto flex w-full max-w-5xl flex-col items-center px-3 py-3 sm:px-6 sm:py-4"
      >
        <div className="pointer-events-none relative w-full">
          {/* Floating Chamfered Frosted Glass HUD Bar */}
          <div className="clip-chamfer-sm pointer-events-auto w-full bg-line/80 p-px shadow-lg shadow-black/20 transition-colors duration-300 hover:bg-accent/60">
            <div className="clip-chamfer-sm flex w-full items-center justify-between gap-3 bg-surface/75 px-4 py-2 backdrop-blur-xl sm:px-6 sm:py-2.5">
              {/* Brand Button (staggered glitch hover, scrolls to Hero) */}
              <button
                type="button"
                onClick={() => scrollTo('hero')}
                className={[
                  'flex shrink-0 cursor-pointer items-center gap-2.5',
                  !sidebarCollapsed && 'lg:pointer-events-none lg:invisible',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                <SingularityEmblem size="sm" />
                <StaggeredGlitchLabel
                  text={APP_NAME.toUpperCase()}
                  active={activeSection === 'hero'}
                  baseColorClass="text-text"
                  accentColorClass="text-primary-text"
                  className="font-display text-xs font-extrabold tracking-[0.1em] sm:text-sm"
                />
              </button>

              {/* Desktop Section Links with Staggered Per-Letter Glitch */}
              <div className="hidden items-center gap-7 lg:flex">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="cursor-pointer py-1 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
                  >
                    <StaggeredGlitchLabel
                      text={link.label}
                      active={activeSection === link.id}
                      baseColorClass="text-muted"
                      accentColorClass="text-accent-text"
                    />
                  </button>
                ))}
              </div>

              {/* Right Controls: Theme Toggle, Mobile Auth, Instaplay, Mobile Menu */}
              <div className="flex shrink-0 items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="group clip-chamfer-sm flex h-9 w-9 cursor-pointer items-center justify-center bg-line p-px transition-colors duration-200 hover:bg-accent"
                >
                  <span className="clip-chamfer-sm relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2 text-muted transition-colors group-hover:bg-surface group-hover:text-accent-text">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-text/15 to-transparent opacity-0 group-hover:animate-shine-once"
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      {theme === 'light' ? (
                        <motion.span
                          key="moon"
                          initial={
                            prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }
                          }
                          animate={{ rotate: 0, opacity: 1, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { rotate: 45, opacity: 0, scale: 0.7 }
                          }
                          transition={{ duration: 0.16 }}
                        >
                          <Moon className="h-4 w-4" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="sun"
                          initial={
                            prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }
                          }
                          animate={{ rotate: 0, opacity: 1, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { rotate: 45, opacity: 0, scale: 0.7 }
                          }
                          transition={{ duration: 0.16 }}
                        >
                          <Sun className="h-4 w-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                </motion.button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={onOpenAuth}
                  icon={<LogIn className="h-3.5 w-3.5" />}
                  className="lg:hidden"
                >
                  Log In
                </Button>

                <Button
                  variant="primary"
                  size="sm"
                  onClick={onStartDiagnostic}
                  icon={<Play className="h-3.5 w-3.5" />}
                  className="hidden sm:inline-flex"
                >
                  Instaplay
                </Button>

                {/* Mobile Chamfered Menu Toggle */}
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                  aria-label="Toggle mobile menu"
                  aria-expanded={isMobileMenuOpen}
                  className="group clip-chamfer-sm flex h-9 w-9 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-primary lg:hidden"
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
                    {NAV_LINKS.map((link) => (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => scrollTo(link.id)}
                        className="cursor-pointer border-b border-line/50 pb-3.5 text-left font-display text-xs font-bold uppercase tracking-[0.14em] last:border-0 last:pb-0"
                      >
                        <StaggeredGlitchLabel
                          text={link.label}
                          active={activeSection === link.id}
                          baseColorClass="text-muted"
                          accentColorClass="text-accent-text"
                        />
                      </button>
                    ))}
                    <Button
                      variant="primary"
                      size="md"
                      fullWidth
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onStartDiagnostic();
                      }}
                      icon={<Play className="h-4 w-4" />}
                    >
                      Start 5-Item Diagnostic
                    </Button>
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
