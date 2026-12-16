import { motion, useReducedMotion } from 'framer-motion';

export type SentinelReaction = 'idle' | 'hit' | 'miss' | 'defeated';

interface HorizonSentinelProps {
  hpRatio: number;
  reaction: SentinelReaction;
}

/**
 * Procedural animated SVG Singularity Anomaly ("Horizon Sentinel").
 * Uses theme CSS tokens so it adapts cleanly to Event Horizon (dark) & Photon (light)
 * and visibly fractures its orbital shields as HP drops.
 */
export function HorizonSentinel({ hpRatio, reaction }: HorizonSentinelProps) {
  const prefersReducedMotion = useReducedMotion();

  const outerShieldIntact = hpRatio > 0.66;
  const midShieldIntact = hpRatio > 0.33;

  const animateState =
    reaction === 'defeated'
      ? { scale: [1, 1.15, 0], opacity: [1, 1, 0], rotate: [0, 12, -35] }
      : reaction === 'hit'
        ? {
            x: prefersReducedMotion ? 0 : [0, -10, 9, -6, 4, 0],
            scale: prefersReducedMotion ? 1 : [1, 0.92, 1.04, 1],
          }
        : reaction === 'miss'
          ? {
              scale: prefersReducedMotion ? 1 : [1, 1.07, 1],
            }
          : prefersReducedMotion
            ? { y: 0 }
            : { y: [0, -7, 0] };

  const transition =
    reaction === 'defeated'
      ? { duration: 0.45, ease: 'easeIn' as const }
      : reaction === 'hit'
        ? { duration: 0.36, ease: 'easeOut' as const }
        : reaction === 'miss'
          ? { duration: 0.28, ease: 'easeOut' as const }
          : { duration: 4.2, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <motion.div
      animate={animateState}
      transition={transition}
      className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52"
    >
      {/* Impact / Miss radial flare */}
      {reaction === 'hit' && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.5, opacity: 0.9 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="pointer-events-none absolute inset-4 rounded-full border-2 border-primary"
        />
      )}
      {reaction === 'miss' && (
        <motion.span
          aria-hidden="true"
          initial={{ scale: 0.7, opacity: 0.85 }}
          animate={{ scale: 1.35, opacity: 0 }}
          transition={{ duration: 0.32 }}
          className="pointer-events-none absolute inset-4 rounded-full border-2 border-danger"
        />
      )}

      <svg
        viewBox="0 0 220 220"
        className="h-full w-full overflow-visible"
        fill="none"
        aria-label="Horizon Sentinel anomaly"
      >
        <defs>
          <radialGradient id="sentinel-core-glow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={
                reaction === 'hit'
                  ? 'var(--primary)'
                  : reaction === 'miss'
                    ? 'var(--danger)'
                    : 'var(--accent)'
              }
              stopOpacity="0.45"
            />
            <stop offset="100%" stopColor="var(--bg)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient energy aura */}
        <circle cx="110" cy="110" r="88" fill="url(#sentinel-core-glow)" />

        {/* Outer broken orbital shield ring (shatters below 66% HP) */}
        <g
          className="animate-orbit-slow origin-center transition-opacity duration-500"
          style={{ opacity: outerShieldIntact ? 0.9 : 0.2 }}
        >
          <path
            d="M 110 18 A 92 92 0 0 1 196 78"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M 196 142 A 92 92 0 0 1 110 202"
            stroke="var(--primary)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M 110 202 A 92 92 0 0 1 24 142"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="square"
          />
          <path
            d="M 24 78 A 92 92 0 0 1 110 18"
            stroke="var(--line)"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <polygon points="110,10 115,20 105,20" fill="var(--primary)" />
          <polygon points="110,210 115,200 105,200" fill="var(--accent)" />
        </g>

        {/* Middle counter-rotating geometric shield (fractures below 33% HP) */}
        <g
          className="animate-orbit-reverse origin-center transition-opacity duration-500"
          style={{ opacity: midShieldIntact ? 0.95 : 0.3 }}
        >
          <polygon
            points="110,38 172,74 172,146 110,182 48,146 48,74"
            stroke="var(--line)"
            strokeWidth="1.6"
            strokeDasharray={midShieldIntact ? undefined : '10 8'}
          />
          <circle cx="110" cy="38" r="3" fill="var(--accent)" />
          <circle cx="172" cy="146" r="3" fill="var(--primary)" />
          <circle cx="48" cy="146" r="3" fill="var(--primary)" />
        </g>

        {/* Inner faceted octahedral Sentinel body */}
        <polygon
          points="110,56 154,110 110,164 66,110"
          fill="var(--surface)"
          stroke={
            reaction === 'hit'
              ? 'var(--primary)'
              : reaction === 'miss'
                ? 'var(--danger)'
                : 'var(--text)'
          }
          strokeWidth="2"
        />
        <polygon
          points="110,70 140,110 110,150 80,110"
          fill="var(--bg)"
          stroke="var(--accent)"
          strokeWidth="1.4"
        />

        {/* Sentinel eye / singularity lens core */}
        <circle
          cx="110"
          cy="110"
          r="15"
          fill="var(--bg)"
          stroke={
            reaction === 'hit'
              ? 'var(--text)'
              : reaction === 'miss'
                ? 'var(--danger)'
                : 'var(--primary)'
          }
          strokeWidth="2.6"
        />
        <circle
          cx="110"
          cy="110"
          r="6"
          fill={
            reaction === 'hit'
              ? 'var(--text)'
              : reaction === 'miss'
                ? 'var(--danger)'
                : 'var(--primary)'
          }
        />

        {/* Telemetry crosshairs */}
        <line x1="110" y1="56" x2="110" y2="82" stroke="var(--line)" strokeWidth="1" />
        <line x1="110" y1="138" x2="110" y2="164" stroke="var(--line)" strokeWidth="1" />
        <line x1="66" y1="110" x2="88" y2="110" stroke="var(--line)" strokeWidth="1" />
        <line x1="132" y1="110" x2="154" y2="110" stroke="var(--line)" strokeWidth="1" />
      </svg>
    </motion.div>
  );
}
