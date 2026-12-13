import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useTheme } from '@/app/providers';

const ENGINEERING_GLYPHS = [
  { text: 'M = wL²/8', x: '7%', y: '16%' },
  { text: 'ΣFx = 0', x: '84%', y: '14%' },
  { text: 'Pcr = π²EI/(KL)²', x: '5%', y: '78%' },
  { text: 'rₛ = 2GM/c²', x: '80%', y: '82%' },
  { text: 'φMn ≥ Mu', x: '11%', y: '44%' },
  { text: 'V = (1/n)R²⁄³S¹⁄²', x: '78%', y: '48%' },
] as const;

function readCssVar(name: string, fallback: string): string {
  if (typeof window === 'undefined') return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return val || fallback;
}

export function HeroSingularityField() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Smooth spacetime geodesic / elastic deflection curve across the hero
    const curveY = (xNorm: number, phase: number) => {
      const base = height * 0.62;
      const amp = Math.min(54, height * 0.085);
      // Gentle gravitational dip near the center + slow travelling wave
      const gravityWell = -Math.exp(-Math.pow((xNorm - 0.5) / 0.22, 2)) * (amp * 0.55);
      const wave =
        Math.sin(xNorm * Math.PI * 2.2 + phase) * amp * 0.6 +
        Math.cos(xNorm * Math.PI * 4.4 - phase * 0.65) * amp * 0.16;
      return base + gravityWell + wave;
    };

    const draw = (now: number) => {
      const elapsed = prefersReducedMotion ? 1.8 : (now - startTime) / 1000;
      const phase = elapsed * 0.32;
      // Marker glides calmly across x in [0.14, 0.86]
      const markerXNorm = 0.5 + 0.34 * Math.sin(elapsed * 0.24);

      const primary = readCssVar('--primary', '#ff6a00');
      const accent = readCssVar('--accent', '#b05cff');
      const line = readCssVar('--line', '#3c355c');
      const muted = readCssVar('--muted', '#cbc5df');

      ctx.clearRect(0, 0, width, height);

      // 1. Faint secondary lensing echo curve
      ctx.save();
      ctx.beginPath();
      const steps = 120;
      for (let i = 0; i <= steps; i += 1) {
        const xn = i / steps;
        const x = xn * width;
        const y = curveY(xn, phase * 0.75 + 1.1) + 22;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = line;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 2. Primary geodesic curve (quiet cool hairline)
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i <= steps; i += 1) {
        const xn = i / steps;
        const x = xn * width;
        const y = curveY(xn, phase);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.26;
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.restore();

      // 3. Glowing Accretion Orange arc trailing around the gliding photon point
      const arcSpan = 0.14;
      const startXn = Math.max(0, markerXNorm - arcSpan);
      const endXn = Math.min(1, markerXNorm + arcSpan * 0.35);

      ctx.save();
      const grad = ctx.createLinearGradient(startXn * width, 0, endXn * width, 0);
      grad.addColorStop(0, 'rgba(255, 106, 0, 0)');
      grad.addColorStop(0.75, primary);
      grad.addColorStop(1, 'rgba(255, 106, 0, 0)');

      ctx.beginPath();
      const arcSteps = 44;
      for (let i = 0; i <= arcSteps; i += 1) {
        const xn = startXn + ((endXn - startXn) * i) / arcSteps;
        const x = xn * width;
        const y = curveY(xn, phase);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.25;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 10;
      ctx.globalAlpha = 0.85;
      ctx.stroke();
      ctx.restore();

      // 4. Gliding photon point + short tangent segment + subtle mono slope label
      const mx = markerXNorm * width;
      const my = curveY(markerXNorm, phase);
      const eps = 0.004;
      const dy = curveY(markerXNorm + eps, phase) - curveY(markerXNorm - eps, phase);
      const dx = eps * 2 * width;
      const slope = dy / dx;
      const tangentLen = 34;
      const norm = Math.hypot(1, slope);
      const tx = (1 / norm) * tangentLen;
      const ty = (slope / norm) * tangentLen;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(mx - tx, my - ty);
      ctx.lineTo(mx + tx, my + ty);
      ctx.strokeStyle = primary;
      ctx.globalAlpha = 0.5;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Photon dot
      ctx.beginPath();
      ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = primary;
      ctx.shadowColor = primary;
      ctx.shadowBlur = 12;
      ctx.globalAlpha = 0.95;
      ctx.fill();

      // Subtle mono telemetry readout
      ctx.shadowBlur = 0;
      ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = muted;
      ctx.globalAlpha = 0.55;
      const displaySlope = (-slope).toFixed(2);
      ctx.fillText(
        `dy/dx ${Number(displaySlope) >= 0 ? '+' : ''}${displaySlope}`,
        mx + 10,
        my - 10,
      );
      ctx.restore();
    };

    resize();
    draw(startTime);

    const loop = (now: number) => {
      if (!document.hidden) {
        draw(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, theme]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle engineering blueprint grid (major + minor hairlines) */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(to right, color-mix(in srgb, var(--line) 35%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--line) 35%, transparent) 1px, transparent 1px),
            linear-gradient(to right, color-mix(in srgb, var(--line) 16%, transparent) 1px, transparent 1px),
            linear-gradient(to bottom, color-mix(in srgb, var(--line) 16%, transparent) 1px, transparent 1px)
          `,
          backgroundSize: '96px 96px, 96px 96px, 24px 24px, 24px 24px',
        }}
      />

      {/* Faint concentric event-horizon reticle centered on the hero */}
      <svg
        viewBox="0 0 800 800"
        className="absolute left-1/2 top-1/2 h-[min(115vw,760px)] w-[min(115vw,760px)] -translate-x-1/2 -translate-y-1/2 text-line/35"
        fill="none"
      >
        <g className="animate-orbit-slow origin-center">
          <circle cx="400" cy="400" r="350" stroke="currentColor" strokeDasharray="4 12" />
          <circle cx="400" cy="50" r="3" fill="var(--primary)" opacity="0.7" />
        </g>
        <g className="animate-orbit-reverse origin-center">
          <circle cx="400" cy="400" r="245" stroke="currentColor" strokeDasharray="16 10 2 10" />
          <circle cx="645" cy="400" r="2.5" fill="var(--accent)" opacity="0.7" />
        </g>
        <circle cx="400" cy="400" r="145" stroke="currentColor" strokeWidth="0.75" />
      </svg>

      {/* Scattered faint CELE & astrophysics glyphs (hidden on very narrow screens so hero stays clean) */}
      <div className="hidden sm:block">
        {ENGINEERING_GLYPHS.map((g) => (
          <span
            key={g.text}
            style={{ left: g.x, top: g.y }}
            className="absolute select-none font-mono text-xs tracking-wider text-muted/15"
          >
            {g.text}
          </span>
        ))}
      </div>

      {/* Living spacetime geodesic / deflection curve canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
