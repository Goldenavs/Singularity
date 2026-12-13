import { APP_NAME } from '@singularity/shared';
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

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="sticky top-0 z-20 border-b border-line/80 bg-bg/95">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className={[
            'flex items-center gap-2.5',
            !sidebarCollapsed && 'lg:pointer-events-none lg:invisible',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <SingularityEmblem size="sm" />
          <span className="font-display text-xs font-extrabold uppercase tracking-[0.1em] text-text sm:text-sm">
            {APP_NAME}
          </span>
        </a>

        <nav aria-label="Landing sections" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-hud text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-accent-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="clip-chamfer-sm flex h-10 w-10 cursor-pointer items-center justify-center bg-line p-px transition-colors hover:bg-accent"
          >
            <span className="clip-chamfer-sm flex h-full w-full items-center justify-center bg-surface text-muted hover:text-text">
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </span>
          </button>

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
