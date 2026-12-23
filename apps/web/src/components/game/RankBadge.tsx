import type { RankTierId } from '@/data/cele-mock';
import { cn } from './cn';

const RANK_META: Record<RankTierId, { label: string; colorVar: string; shortCode: string }> = {
  initiate: { label: 'Initiate', colorVar: 'var(--rank-initiate)', shortCode: 'I' },
  vector: { label: 'Vector', colorVar: 'var(--rank-vector)', shortCode: 'II' },
  catalyst: { label: 'Catalyst', colorVar: 'var(--rank-catalyst)', shortCode: 'III' },
  apex: { label: 'Apex', colorVar: 'var(--rank-apex)', shortCode: 'IV' },
  'event-horizon': {
    label: 'Event Horizon',
    colorVar: 'var(--rank-event-horizon)',
    shortCode: 'V',
  },
  singularity: { label: 'Singularity', colorVar: 'var(--rank-singularity)', shortCode: 'Ω' },
};

interface RankBadgeProps {
  tier: RankTierId;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

const ICON_SIZES = {
  sm: 'h-5 w-5',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
} as const;

export function RankBadge({ tier, size = 'md', showLabel = true, className }: RankBadgeProps) {
  const meta = RANK_META[tier];

  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center',
          ICON_SIZES[size],
          tier === 'singularity' && 'accretion-ring rounded-full p-[2px]',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 36" className="h-full w-full" fill="none">
          {tier === 'singularity' ? (
            <>
              <circle
                cx="18"
                cy="18"
                r="15"
                fill="var(--bg)"
                stroke="var(--text)"
                strokeWidth="1.5"
              />
              <circle cx="18" cy="18" r="6" fill="var(--rank-singularity)" />
            </>
          ) : tier === 'event-horizon' ? (
            <>
              <circle cx="18" cy="18" r="14" stroke={meta.colorVar} strokeWidth="2.4" />
              <circle
                cx="18"
                cy="18"
                r="8"
                fill="var(--bg)"
                stroke="var(--primary)"
                strokeWidth="1.6"
              />
              <circle cx="18" cy="18" r="3" fill={meta.colorVar} />
            </>
          ) : tier === 'apex' ? (
            <>
              <polygon
                points="18,3 31,11 28,27 18,33 8,27 5,11"
                fill="var(--surface-2)"
                stroke={meta.colorVar}
                strokeWidth="2.2"
              />
              <path d="M12 20 L18 12 L24 20" stroke={meta.colorVar} strokeWidth="2.2" />
            </>
          ) : (
            <>
              <polygon
                points="18,3 31,10.5 31,25.5 18,33 5,25.5 5,10.5"
                fill="var(--surface-2)"
                stroke={meta.colorVar}
                strokeWidth="2"
              />
              {tier === 'catalyst' && (
                <>
                  <path d="M12 16 L18 11 L24 16" stroke={meta.colorVar} strokeWidth="2" />
                  <path d="M12 22 L18 17 L24 22" stroke={meta.colorVar} strokeWidth="2" />
                </>
              )}
              {tier === 'vector' && (
                <path d="M12 20 L18 14 L24 20" stroke={meta.colorVar} strokeWidth="2" />
              )}
              {tier === 'initiate' && <circle cx="18" cy="18" r="3.5" fill={meta.colorVar} />}
            </>
          )}
        </svg>
      </span>
      {showLabel && (
        <span
          className="font-hud text-xs font-bold uppercase tracking-[0.12em]"
          style={{ color: meta.colorVar }}
        >
          {meta.label}
        </span>
      )}
    </span>
  );
}
