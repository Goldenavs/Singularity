import { useReducedMotion } from 'framer-motion';

interface BossBarProps {
  name: string;
  subtitle?: string;
  hp: number;
  maxHp: number;
}

export function BossBar({ name, subtitle, hp, maxHp }: BossBarProps) {
  const prefersReducedMotion = useReducedMotion();
  const clampedHp = Math.max(0, Math.min(maxHp, hp));
  const pct = maxHp > 0 ? (clampedHp / maxHp) * 100 : 0;

  return (
    <div className="w-full space-y-2">
      <div className="flex items-baseline justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-extrabold uppercase tracking-[0.1em] text-text sm:text-base">
            {name}
          </p>
          {subtitle && (
            <p className="font-hud text-[11px] font-semibold uppercase tracking-[0.12em] text-accent-text">
              {subtitle}
            </p>
          )}
        </div>
        <span
          aria-live="polite"
          className="tabular-nums shrink-0 font-mono text-xs font-bold text-text sm:text-sm"
        >
          {clampedHp} <span className="text-dim">/ {maxHp} HP</span>
        </span>
      </div>

      {/* Two-layer delayed ghost-drain HP bar (SRS 9.9: 600ms drain, 250ms delay) */}
      <div
        role="progressbar"
        aria-label={`${name} health`}
        aria-valuenow={clampedHp}
        aria-valuemin={0}
        aria-valuemax={maxHp}
        className="clip-chamfer-sm bg-line p-px"
      >
        <div className="clip-chamfer-sm relative h-3.5 w-full overflow-hidden bg-surface-2">
          {/* Trailing ghost bar */}
          <div
            style={{
              width: `${pct}%`,
              transition: prefersReducedMotion
                ? 'none'
                : 'width 600ms cubic-bezier(0.22, 1, 0.36, 1) 250ms',
            }}
            className="absolute inset-y-0 left-0 bg-danger/70"
          />
          {/* Instant front Accretion Orange bar */}
          <div
            style={{
              width: `${pct}%`,
              transition: prefersReducedMotion ? 'none' : 'width 140ms ease-out',
            }}
            className="absolute inset-y-0 left-0 bg-primary"
          />
        </div>
      </div>
    </div>
  );
}
