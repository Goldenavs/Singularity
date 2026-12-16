import type { ReactNode } from 'react';
import { cn } from '../game/cn';

interface HudCardProps {
  children: ReactNode;
  elevated?: boolean;
  grid?: boolean;
  reticles?: boolean;
  interactive?: boolean;
  accentBorder?: 'default' | 'primary' | 'accent' | 'danger';
  className?: string;
  innerClassName?: string;
}

const BORDER_MAP = {
  default: 'bg-line group-hover/card:bg-accent',
  primary: 'bg-primary',
  accent: 'bg-accent',
  danger: 'bg-danger',
} as const;

export function HudCard({
  children,
  elevated = false,
  grid = false,
  reticles = false,
  interactive = false,
  accentBorder = 'default',
  className,
  innerClassName,
}: HudCardProps) {
  return (
    <div
      className={cn(
        'clip-chamfer-md relative p-px transition-colors duration-300',
        interactive ? 'group/card' : '',
        BORDER_MAP[accentBorder],
        !interactive && accentBorder === 'default' && 'bg-line',
        className,
      )}
    >
      <div
        className={cn(
          'clip-chamfer-md relative h-full w-full overflow-hidden p-5 sm:p-6',
          elevated ? 'bg-surface-2' : 'bg-surface',
          grid && 'hud-grid',
          innerClassName,
        )}
      >
        {interactive && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full bg-gradient-to-r from-transparent via-text/8 to-transparent opacity-0 group-hover/card:animate-shine-once"
          />
        )}
        {reticles && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-dim/70 transition-colors duration-300 group-hover/card:border-primary"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-dim/70 transition-colors duration-300 group-hover/card:border-accent"
            />
          </>
        )}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
