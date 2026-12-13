import type { ReactNode } from 'react';
import { cn } from '../game/cn';

interface HudCardProps {
  children: ReactNode;
  elevated?: boolean;
  grid?: boolean;
  reticles?: boolean;
  accentBorder?: 'default' | 'primary' | 'accent' | 'danger';
  className?: string;
  innerClassName?: string;
}

const BORDER_MAP = {
  default: 'bg-line',
  primary: 'bg-primary',
  accent: 'bg-accent',
  danger: 'bg-danger',
} as const;

export function HudCard({
  children,
  elevated = false,
  grid = false,
  reticles = false,
  accentBorder = 'default',
  className,
  innerClassName,
}: HudCardProps) {
  return (
    <div className={cn('clip-chamfer-md relative p-px', BORDER_MAP[accentBorder], className)}>
      <div
        className={cn(
          'clip-chamfer-md relative h-full w-full p-5 sm:p-6',
          elevated ? 'bg-surface-2' : 'bg-surface',
          grid && 'hud-grid',
          innerClassName,
        )}
      >
        {reticles && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-dim/60"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-dim/60"
            />
          </>
        )}
        {children}
      </div>
    </div>
  );
}
