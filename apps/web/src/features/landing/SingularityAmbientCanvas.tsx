import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/app/providers';

interface SmokePlume {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  spriteIndex: number;
  alpha: number;
  pulsePhase: number;
}

interface OrbitParticle {
  /** Normalized elliptical orbit radius (0.08 .. 0.72 of max viewport dim) */
  radius: number;
  angle: number;
  speed: number;
  eccentricity: number;
  tilt: number;
  size: number;
  kind: 'violet' | 'orange' | 'photon';
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

function isLightMode(): boolean {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light') return true;
  if (attr === 'dark') return false;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false;
}

/**
 * Generates an organic multi-lobe smoke puff sprite on an offscreen canvas.
 * Rotating and layering these sprites creates silky, billowing smoke at low CPU cost.
 */
function createSmokeSprite(rgb: string, seed: number): HTMLCanvasElement {
  const size = 256;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const lobes = 7;
  for (let i = 0; i < lobes; i += 1) {
    const a = (i / lobes) * Math.PI * 2 + seed * 1.7;
    const dist = i === 0 ? 0 : size * (0.12 + ((seed * 31 + i * 17) % 10) * 0.012);
    const cx = size * 0.5 + Math.cos(a) * dist;
    const cy = size * 0.5 + Math.sin(a) * dist;
    const r = size * (0.28 + ((seed * 13 + i * 19) % 10) * 0.018);

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, `rgba(${rgb}, 0.24)`);
    grad.addColorStop(0.42, `rgba(${rgb}, 0.1)`);
    grad.addColorStop(0.78, `rgba(${rgb}, 0.025)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return off;
}

function createPlumes(): SmokePlume[] {
  const plumes: SmokePlume[] = [];
  const count = 16;
  for (let i = 0; i < count; i += 1) {
    const t = i / count;
    plumes.push({
      x: (i * 0.37 + 0.11) % 1,
      y: (i * 0.61 + 0.17) % 1,
      vx: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 5) * 0.0014),
      vy: (i % 3 === 0 ? -1 : 1) * (0.003 + (i % 4) * 0.0012),
      size: 0.42 + (i % 5) * 0.11,
      angle: t * Math.PI * 2,
      spin: (i % 2 === 0 ? 1 : -1) * (0.025 + (i % 4) * 0.012),
      spriteIndex: i % 3,
      alpha: 0.42 + (i % 4) * 0.1,
      pulsePhase: i * 1.1,
    });
  }
  return plumes;
}

function createParticles(): OrbitParticle[] {
  const particles: OrbitParticle[] = [];
  const count = 72;
  for (let i = 0; i < count; i += 1) {
    // Deterministic pseudo-random distribution so layout is balanced every load
    const h1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(i * 78.233 + 1.5) * 43758.5453;
    const r2 = h2 - Math.floor(h2);
    const h3 = Math.sin(i * 39.425 + 3.1) * 43758.5453;
    const r3 = h3 - Math.floor(h3);

    const radius = 0.1 + r1 * 0.62;
    // Keplerian-style speed: inner accretion particles orbit slightly faster than outer ones
    const speed = (0.032 + (1 - radius) * 0.055) * (r3 > 0.12 ? 1 : -0.6);
    const kind: OrbitParticle['kind'] = r2 < 0.54 ? 'violet' : r2 < 0.9 ? 'orange' : 'photon';

    particles.push({
      radius,
      angle: r3 * Math.PI * 2,
      speed,
      eccentricity: 0.58 + (i % 5) * 0.07,
      tilt: -0.22 + (i % 3) * 0.08,
      size: kind === 'photon' ? 1.1 + r1 * 0.7 : 1.2 + r1 * 1.3,
      kind,
      baseAlpha: kind === 'photon' ? 0.35 : 0.32 + r3 * 0.35,
      twinklePhase: r2 * Math.PI * 2,
      twinkleSpeed: 0.8 + r1 * 1.4,
    });
  }
  return particles;
}

export function SingularityAmbientCanvas() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const light = isLightMode();
    const sprites = light
      ? [
          createSmokeSprite('122, 31, 214', 1), // soft lavender-violet smoke
          createSmokeSprite('210, 95, 20', 2), // warm muted amber smoke
          createSmokeSprite('95, 76, 165', 3), // cool indigo mist
        ]
      : [
          createSmokeSprite('138, 66, 230', 1), // deep lensing violet smoke
          createSmokeSprite('224, 92, 18', 2), // subtle accretion ember smoke
          createSmokeSprite('56, 42, 118', 3), // cosmic dark-indigo smoke
        ];

    const plumes = createPlumes();
    const particles = createParticles();

    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      const maxDim = Math.max(width, height);
      const cx = width * 0.54;
      const cy = height * 0.46;

      // 1. Billowing cosmic smoke layer
      ctx.save();
      ctx.globalCompositeOperation = light ? 'source-over' : 'screen';
      const smokeStrength = light ? 0.34 : 0.72;

      for (const plume of plumes) {
        if (!prefersReducedMotion) {
          plume.x += plume.vx * dt;
          plume.y += plume.vy * dt;
          plume.angle += plume.spin * dt;

          // Gentle wrap with soft margin so smoke drifts continuously without popping
          if (plume.x < -0.25) plume.x = 1.25;
          if (plume.x > 1.25) plume.x = -0.25;
          if (plume.y < -0.25) plume.y = 1.25;
          if (plume.y > 1.25) plume.y = -0.25;
        }

        const sprite = sprites[plume.spriteIndex];
        if (!sprite) continue;

        const px = plume.x * width;
        const py = plume.y * height;
        const drawSize = maxDim * plume.size;
        const breathe = 0.85 + 0.15 * Math.sin(elapsed * 0.35 + plume.pulsePhase);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(plume.angle);
        ctx.globalAlpha = plume.alpha * smokeStrength * breathe;
        ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }
      ctx.restore();

      // 2. Subtle gravitational void core darkening at the center (black-hole depth)
      const coreRadius = Math.min(width, height) * 0.24;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
      coreGrad.addColorStop(0, light ? 'rgba(244, 242, 249, 0.32)' : 'rgba(6, 5, 11, 0.62)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.fillRect(cx - coreRadius, cy - coreRadius, coreRadius * 2, coreRadius * 2);

      // 3. Orbiting purple & orange black-hole accretion particles
      ctx.save();
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.angle += p.speed * dt;
          // Slow gravitational inward drift, respawning softly at outer rim
          p.radius -= 0.0022 * dt;
          if (p.radius < 0.08) {
            p.radius = 0.72;
          }
        }

        const rx = maxDim * p.radius * 0.68;
        const ry = rx * p.eccentricity;
        const lx = Math.cos(p.angle) * rx;
        const ly = Math.sin(p.angle) * ry;

        // Tilted accretion disk plane
        const cosT = Math.cos(p.tilt);
        const sinT = Math.sin(p.tilt);
        const x = cx + lx * cosT - ly * sinT;
        const y = cy + lx * sinT + ly * cosT;

        if (x < -10 || x > width + 10 || y < -10 || y > height + 10) continue;

        // Fade softly near event horizon & outer edge
        const edgeFade = Math.min(1, (p.radius - 0.08) / 0.08, (0.72 - p.radius) / 0.1);
        const twinkle = 0.65 + 0.35 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase);
        const alpha = Math.max(0, p.baseAlpha * edgeFade * twinkle * (light ? 0.62 : 0.88));

        let color: string;
        if (p.kind === 'violet') {
          color = light ? `rgba(122, 31, 214, ${alpha})` : `rgba(176, 92, 255, ${alpha})`;
        } else if (p.kind === 'orange') {
          color = light ? `rgba(210, 84, 0, ${alpha})` : `rgba(255, 106, 0, ${alpha})`;
        } else {
          color = light
            ? `rgba(67, 61, 87, ${alpha * 0.7})`
            : `rgba(246, 244, 251, ${alpha * 0.8})`;
        }

        // Soft ambient glow on larger particles
        if (p.size > 1.7 && !light) {
          ctx.beginPath();
          ctx.arc(x, y, p.size * 2.6, 0, Math.PI * 2);
          ctx.fillStyle =
            p.kind === 'orange'
              ? `rgba(255, 106, 0, ${alpha * 0.18})`
              : `rgba(176, 92, 255, ${alpha * 0.18})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.restore();

      // 4. Calm outer vignette so edges stay deep and text stays effortless to read
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.22,
        width * 0.5,
        height * 0.5,
        maxDim * 0.76,
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, light ? 'rgba(11, 9, 18, 0.07)' : 'rgba(5, 4, 10, 0.62)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    resize();
    drawFrame(0);
    setReady(true);

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;
      if (!document.hidden) {
        drawFrame(dt);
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
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-bg">
      <canvas
        ref={canvasRef}
        data-ready={ready}
        className="h-full w-full opacity-0 transition-opacity duration-700 ease-out data-[ready=true]:opacity-100"
      />
    </div>
  );
}
