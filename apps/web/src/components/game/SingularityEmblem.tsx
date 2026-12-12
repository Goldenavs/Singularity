import { cn } from './cn';

interface SingularityEmblemProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTicks?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'h-8 w-8',
  md: 'h-12 w-12',
  lg: 'h-20 w-20',
  xl: 'h-28 w-28',
} as const;

export function SingularityEmblem({
  size = 'md',
  showTicks = false,
  className,
}: SingularityEmblemProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative inline-flex items-center justify-center', SIZE_MAP[size], className)}
    >
      {showTicks && (
        <svg
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] text-line"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="56"
            stroke="currentColor"
            strokeWidth="0.75"
            strokeDasharray="3 5"
          />
          <line x1="60" y1="0" x2="60" y2="8" stroke="var(--primary)" strokeWidth="1.25" />
          <line x1="60" y1="112" x2="60" y2="120" stroke="var(--accent)" strokeWidth="1.25" />
          <line x1="0" y1="60" x2="8" y2="60" stroke="currentColor" strokeWidth="1" />
          <line x1="112" y1="60" x2="120" y2="60" stroke="currentColor" strokeWidth="1" />
        </svg>
      )}

      {/* Accretion disk conic gradient (only allowed gradient per SRS 9.6) */}
      <span
        className="accretion-ring flex h-full w-full items-center justify-center rounded-full p-[3px]"
        style={{ boxShadow: 'var(--glow-primary), var(--glow-accent)' }}
      >
        {/* Sharp photon-white inner ring + pure void core */}
        <span className="flex h-full w-full items-center justify-center rounded-full border border-text/85 bg-bg">
          <span className="h-[42%] w-[42%] rounded-full bg-bg ring-1 ring-text/25" />
        </span>
      </span>
    </span>
  );
}
