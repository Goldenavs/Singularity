import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';

const NAV_LINKS = [
  { id: 'mission', label: 'Mission' },
  { id: 'modes', label: 'Modes' },
  { id: 'engine', label: 'Engine' },
  { id: 'ranks', label: 'Ranks' },
] as const;

const SCROLL_SPY_SECTIONS = ['mission', 'modes', 'engine', 'ranks'] as const;

interface LandingNavbarProps {
  sidebarCollapsed: boolean;
  onNavigateSection: () => void;
}

export function LandingNavbar({ sidebarCollapsed, onNavigateSection }: LandingNavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('mission');
  const [visible, setVisible] = useState(false);
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        const shouldShow = heroEl.getBoundingClientRect().bottom <= 140;
        setVisible(shouldShow);
        if (!shouldShow) setIsMobileMenuOpen(false);
      }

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

  const leftOffsetClass = sidebarCollapsed ? 'lg:left-[44px]' : 'lg:left-[clamp(360px,30vw,440px)]';

  const leftOffsetClass = sidebarCollapsed
    ? 'lg:left-[44px]'
    : 'lg:left-[clamp(360px,30vw,440px)]';

  return (
    <div
      aria-hidden={!visible}
      className={[
        'pointer-events-none fixed left-0 right-0 top-0 z-40 transition-[left] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]',
        leftOffsetClass,
      ].join(' ')}
    >
      <motion.nav
        aria-label="Landing navigation"
        initial={false}
        animate={{
          y: visible ? 0 : -110,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: prefersReducedMotion ? 0.15 : 0.36,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex w-full flex-col items-center px-3 py-3 sm:px-5 sm:py-4"
      >
        <div className="pointer-events-none relative w-full">
          {/* Floating Chamfered Frosted Glass HUD Bar */}
          <div
            className={[
              'clip-chamfer-sm w-full bg-line/80 p-px shadow-lg shadow-black/20',
              visible ? 'pointer-events-auto' : 'pointer-events-none',
            ].join(' ')}
          >
            <div className="clip-chamfer-sm flex w-full items-center justify-between gap-3 bg-surface/75 px-4 py-2.5 backdrop-blur-xl sm:px-6 lg:justify-evenly lg:py-3">
              {/* Brand button: emblem always stays visible; word smoothly slides away when desktop sidebar is open */}
              <button
                type="button"
                onClick={() => scrollTo('hero')}
                aria-label={`${APP_NAME} overview`}
                className={[
                  'group flex shrink-0 cursor-pointer items-center gap-2.5 py-1 font-display text-sm font-extrabold uppercase tracking-[0.1em] transition-colors sm:text-base',
                  activeSection === 'hero' ? 'nav-energy-active' : 'text-text',
                ].join(' ')}
              >
                <SingularityEmblem size="sm" />
                <span className="hover-glitch-once lg:hidden">{APP_NAME}</span>
                <span
                  aria-hidden={!sidebarCollapsed}
                  className={[
                    'hidden overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] lg:inline-block',
                    sidebarCollapsed ? 'max-w-[180px] opacity-100' : 'max-w-0 opacity-0',
                  ].join(' ')}
                >
                  <span
                    className={[
                      'hover-glitch-once inline-block transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)]',
                      sidebarCollapsed ? 'translate-x-0' : '-translate-x-3',
                    ].join(' ')}
                  >
                    {APP_NAME}
                  </span>
                </span>
              </button>

              {/* Equally spaced desktop section links */}
              <div className="hidden lg:contents">
                {NAV_LINKS.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className={[
                        'group cursor-pointer px-2 py-1 font-display text-xs font-bold uppercase tracking-[0.14em] transition-colors xl:text-sm',
                        isActive ? 'nav-energy-active' : 'text-muted hover:text-text',
                      ].join(' ')}
                    >
                      <span className="hover-glitch-once inline-block">{link.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile menu toggle only (auth panel is already full-screen at the top of mobile view) */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle mobile menu"
                aria-expanded={isMobileMenuOpen}
                className="group clip-chamfer-sm flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-primary lg:hidden"
              >
                <span className="clip-chamfer-sm flex h-full w-full items-center justify-center bg-surface-2 text-muted transition-colors group-hover:text-primary-text">
                  {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </span>
              </button>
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
                            'group cursor-pointer border-b border-line/50 pb-3.5 text-left font-display text-sm font-bold uppercase tracking-[0.14em] last:border-0 last:pb-0',
                            isActive ? 'nav-energy-active' : 'text-muted hover:text-text',
                          ].join(' ')}
                        >
                          <span className="hover-glitch-once inline-block">{link.label}</span>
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
