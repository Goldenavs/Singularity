import { APP_NAME } from '@singularity/shared';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LogIn, Moon, Play, Sun } from 'lucide-react';
import { useTheme } from '@/app/providers';
import { SingularityEmblem } from '@/components/game/SingularityEmblem';
import { Button } from '@/components/ui/Button';

const NAV_LINKS = [
  { href: '#mission', label: 'Mission' },
  { href: '#modes', label: 'Modes' },
  { href: '#engine', label: 'Engine' },
  { href: '#ranks', label: 'Ranks' },
] as const;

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

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/65 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className={[
            'group flex items-center gap-2.5 transition-opacity duration-200',
            !sidebarCollapsed && 'lg:pointer-events-none lg:invisible',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <SingularityEmblem size="sm" />
          <span className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-text transition-colors group-hover:text-primary-text sm:text-sm">
            {APP_NAME}
          </span>
        </a>

        <nav aria-label="Landing sections" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 font-hud text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-text"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-primary transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="group clip-chamfer-sm flex h-10 w-10 cursor-pointer items-center justify-center bg-line p-px transition-colors duration-200 hover:bg-accent"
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
                    initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={prefersReducedMotion ? false : { rotate: -45, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? undefined : { rotate: 45, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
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
          >
            Instaplay
          </Button>
        </div>
      </div>
    </header>
  );
}
