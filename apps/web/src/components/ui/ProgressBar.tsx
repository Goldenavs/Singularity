import { cn } from '@/components/game/cn';

interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: 'primary' | 'accent' | 'success' | 'danger' | 'warning';
  markers?: { percent: number; label?: string; tone?: 'danger' | 'success' | 'accent' }[];
  className?: string;
  ariaLabel?: string;
}

const TONE_FILL: Record<NonNullable<ProgressBarProps['tone']>, string> = {
  primary: 'bg-primary',
  accent: 'bg-accent',
  success: 'bg-success',
  danger: 'bg-danger',
  warning: 'bg-warning',
};

const MARKER_TONE = {
  danger: 'bg-danger',
  success: 'bg-success',
  accent: 'bg-accent',
} as const;

export function ProgressBar({
  value,
  max = 100,
  tone = 'primary',
  markers,
  className,
  ariaLabel,
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, max > 0 ? (value / max) * 100 : 0));

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={max}
      className={cn(
        'clip-chamfer-sm relative h-2.5 w-full overflow-hidden border border-line bg-surface-2',
        className,
      )}
    >
      <div
        className={cn('h-full transition-[width] duration-500 ease-out', TONE_FILL[tone])}
        style={{ width: `${pct}%` }}
      />
      {markers?.map((m) => (
        <span
          key={`${m.percent}-${m.label ?? ''}`}
          title={m.label}
          className={cn(
            'pointer-events-none absolute inset-y-0 w-0.5 opacity-85',
            MARKER_TONE[m.tone ?? 'accent'],
          )}
          style={{ left: `${Math.max(0, Math.min(100, m.percent))}%` }}
        />
      ))}
    </div>
  );
}
