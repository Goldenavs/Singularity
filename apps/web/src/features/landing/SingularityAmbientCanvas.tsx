import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/app/providers';

export type AmbientIntensity = 'off' | 'low' | 'medium' | 'high';

interface SingularityAmbientCanvasProps {
  /** Hooked up to Settings in a future branch (FR-SET-02). */
  intensity?: AmbientIntensity;
  interactive?: boolean;
}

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
  /** Interactive displacement from cursor gravity well */
  ox: number;
  oy: number;
  ovx: number;
  ovy: number;
  energy: number;
}

interface GravityRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

const INTENSITY_SCALE: Record<
  Exclude<AmbientIntensity, 'off'>,
  { plumes: number; particles: number }
> = {
  low: { plumes: 10, particles: 36 },
  medium: { plumes: 16, particles: 72 },
  high: { plumes: 20, particles: 108 },
};

function isLightMode(): boolean {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light') return true;
  if (attr === 'dark') return false;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false;
}

/**
 * Generates an organic multi-lobe smoke puff sprite strictly bounded inside a
 * radial feather mask (destination-in) so rotating sprites never show square edges.
 */
function createSmokeSprite(rgb: string, seed: number): HTMLCanvasElement {
  const size = 256;
  const half = size * 0.5;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const lobes = 7;
  for (let i = 0; i < lobes; i += 1) {
    const a = (i / lobes) * Math.PI * 2 + seed * 1.7;
    // Keep dist + r <= 0.44 * size so no lobe ever touches the square boundary
    const dist = i === 0 ? 0 : size * (0.08 + ((seed * 31 + i * 17) % 10) * 0.008);
    const r = size * (0.22 + ((seed * 13 + i * 19) % 10) * 0.01);
    const cx = half + Math.cos(a) * dist;
    const cy = half + Math.sin(a) * dist;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, `rgba(${rgb}, 0.24)`);
    grad.addColorStop(0.45, `rgba(${rgb}, 0.1)`);
    grad.addColorStop(0.8, `rgba(${rgb}, 0.02)`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft circular feather mask guaranteeing 0.0 alpha well before the square edges
  ctx.globalCompositeOperation = 'destination-in';
  const mask = ctx.createRadialGradient(half, half, half * 0.25, half, half, half * 0.94);
  mask.addColorStop(0, 'rgba(255, 255, 255, 1)');
  mask.addColorStop(0.7, 'rgba(255, 255, 255, 0.55)');
  mask.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = 'source-over';

  return off;
}

function createPlumes(count: number): SmokePlume[] {
  const plumes: SmokePlume[] = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / count;
    plumes.push({
      x: (i * 0.37 + 0.11) % 1,
      y: (i * 0.61 + 0.17) % 1,
      vx: (i % 2 === 0 ? 1 : -1) * (0.004 + (i % 5) * 0.0014),
      vy: (i % 3 === 0 ? -1 : 1) * (0.003 + (i % 4) * 0.0012),
      size: 0.44 + (i % 5) * 0.1,
      angle: t * Math.PI * 2,
      spin: (i % 2 === 0 ? 1 : -1) * (0.025 + (i % 4) * 0.012),
      spriteIndex: i % 3,
      alpha: 0.42 + (i % 4) * 0.1,
      pulsePhase: i * 1.1,
    });
  }
  return plumes;
}

function createParticles(count: number): OrbitParticle[] {
  const particles: OrbitParticle[] = [];
  for (let i = 0; i < count; i += 1) {
    const h1 = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = h1 - Math.floor(h1);
    const h2 = Math.sin(i * 78.233 + 1.5) * 43758.5453;
    const r2 = h2 - Math.floor(h2);
    const h3 = Math.sin(i * 39.425 + 3.1) * 43758.5453;
    const r3 = h3 - Math.floor(h3);

    const radius = 0.1 + r1 * 0.62;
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
      baseAlpha: kind === 'photon' ? 0.35 : 0.34 + r3 * 0.34,
      twinklePhase: r2 * Math.PI * 2,
      twinkleSpeed: 0.8 + r1 * 1.4,
      ox: 0,
      oy: 0,
      ovx: 0,
      ovy: 0,
      energy: 0,
    });
  }
  return particles;
}

export function SingularityAmbientCanvas({
  intensity = 'medium',
  interactive = true,
}: SingularityAmbientCanvasProps) {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (intensity === 'off') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const light = isLightMode();
    const sprites = light
      ? [
          createSmokeSprite('122, 31, 214', 1),
          createSmokeSprite('210, 95, 20', 2),
          createSmokeSprite('95, 76, 165', 3),
        ]
      : [
          createSmokeSprite('138, 66, 230', 1),
          createSmokeSprite('224, 92, 18', 2),
          createSmokeSprite('56, 42, 118', 3),
        ];

    const config = INTENSITY_SCALE[intensity];
    const plumes = createPlumes(config.plumes);
    const particles = createParticles(config.particles);
    const ripples: GravityRipple[] = [];

    // Smoothly interpolated pointer state for gravitational lensing
    const pointer = {
      active: false,
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      strength: 0,
    };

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

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive || prefersReducedMotion || e.pointerType === 'touch') return;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.active = true;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!interactive || prefersReducedMotion || e.pointerType === 'touch') return;
      // Only spawn a subtle gravitational ripple on clicks outside buttons/inputs
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea, select, label')) return;
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 12,
        maxRadius: 240,
        alpha: light ? 0.28 : 0.42,
      });
      if (ripples.length > 4) ripples.shift();
    };

    const drawFrame = (dt: number) => {
      elapsed += dt;
      ctx.clearRect(0, 0, width, height);

      const maxDim = Math.max(width, height);
      const cx = width * 0.54;
      const cy = height * 0.46;

      // Update smoothed cursor gravity well
      if (interactive && !prefersReducedMotion) {
        const lerp = Math.min(1, dt * 8);
        const prevX = pointer.x;
        const prevY = pointer.y;
        pointer.x += (pointer.targetX - pointer.x) * lerp;
        pointer.y += (pointer.targetY - pointer.y) * lerp;
        pointer.vx = dt > 0 ? (pointer.x - prevX) / dt : 0;
        pointer.vy = dt > 0 ? (pointer.y - prevY) / dt : 0;
        const targetStrength = pointer.active ? 1 : 0;
        pointer.strength += (targetStrength - pointer.strength) * Math.min(1, dt * 4);
      }

      // 1. Billowing cosmic smoke layer (gentle parallax + swirl around cursor)
      ctx.save();
      ctx.globalCompositeOperation = light ? 'source-over' : 'screen';
      const smokeStrength = light ? 0.34 : 0.72;

      for (const plume of plumes) {
        if (!prefersReducedMotion) {
          plume.x += plume.vx * dt;
          plume.y += plume.vy * dt;
          plume.angle += plume.spin * dt;

          if (plume.x < -0.3) plume.x = 1.3;
          if (plume.x > 1.3) plume.x = -0.3;
          if (plume.y < -0.3) plume.y = 1.3;
          if (plume.y > 1.3) plume.y = -0.3;
        }

        const sprite = sprites[plume.spriteIndex];
        if (!sprite) continue;

        let px = plume.x * width;
        let py = plume.y * height;

        // Subtle gravitational wake push on smoke near the cursor
        if (pointer.strength > 0.02) {
          const dx = px - pointer.x;
          const dy = py - pointer.y;
          const dist = Math.hypot(dx, dy);
          const influenceR = 320;
          if (dist > 1 && dist < influenceR) {
            const pull = (1 - dist / influenceR) * pointer.strength * 22;
            px += (dx / dist) * pull;
            py += (dy / dist) * pull;
          }
        }

        const drawSize = maxDim * plume.size;
        const breathe = 0.86 + 0.14 * Math.sin(elapsed * 0.35 + plume.pulsePhase);

        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(plume.angle);
        ctx.globalAlpha = plume.alpha * smokeStrength * breathe;
        ctx.drawImage(sprite, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
        ctx.restore();
      }
      ctx.restore();

      // 2. Subtle cursor gravitational lensing halo (soft, easy on the eyes)
      if (pointer.strength > 0.02) {
        const haloR = 170;
        const halo = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, haloR);
        const haloAlpha = (light ? 0.08 : 0.14) * pointer.strength;
        halo.addColorStop(0, `rgba(255, 106, 0, ${haloAlpha})`);
        halo.addColorStop(0.45, `rgba(176, 92, 255, ${haloAlpha * 0.65})`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, haloR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Subtle gravitational void core darkening at the center (circular, zero hard edge)
      const coreRadius = Math.min(width, height) * 0.24;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
      coreGrad.addColorStop(0, light ? 'rgba(244, 242, 249, 0.3)' : 'rgba(6, 5, 11, 0.58)');
      coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();

      // 4. Expanding click gravitational-wave ripples
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        if (!r) continue;
        r.radius += dt * 210;
        const progress = r.radius / r.maxRadius;
        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }
        const a = r.alpha * (1 - progress) * (1 - progress);
        ctx.save();
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = light ? `rgba(122, 31, 214, ${a})` : `rgba(176, 92, 255, ${a})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (r.radius > 14) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius - 10, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 106, 0, ${a * 0.6})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Orbiting purple & orange black-hole accretion particles with cursor swirl physics
      ctx.save();
      const interactRadius = 185;

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.angle += p.speed * dt;
          p.radius -= 0.0022 * dt;
          if (p.radius < 0.08) {
            p.radius = 0.72;
            p.ox = 0;
            p.oy = 0;
            p.ovx = 0;
            p.ovy = 0;
          }
        }

        const rx = maxDim * p.radius * 0.68;
        const ry = rx * p.eccentricity;
        const lx = Math.cos(p.angle) * rx;
        const ly = Math.sin(p.angle) * ry;

        const cosT = Math.cos(p.tilt);
        const sinT = Math.sin(p.tilt);
        const baseX = cx + lx * cosT - ly * sinT;
        const baseY = cy + lx * sinT + ly * cosT;

        let x = baseX + p.ox;
        let y = baseY + p.oy;

        // Gravitational swirl & lensing deflection around the cursor
        if (!prefersReducedMotion) {
          if (pointer.strength > 0.02) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 4 && dist < interactRadius) {
              const factor = (1 - dist / interactRadius) * pointer.strength;
              const nx = dx / dist;
              const ny = dy / dist;
              // Tangential orbital swirl + slight outward lensing deflection + cursor wake
              const swirlForce = factor * 240;
              const deflectForce = factor * 95;
              p.ovx += (-ny * swirlForce + nx * deflectForce + pointer.vx * factor * 0.14) * dt;
              p.ovy += (nx * swirlForce + ny * deflectForce + pointer.vy * factor * 0.14) * dt;
              p.energy = Math.min(1, p.energy + factor * dt * 4.5);
            }
          }

          // Ripple wave nudge
          for (const r of ripples) {
            const dx = x - r.x;
            const dy = y - r.y;
            const dist = Math.hypot(dx, dy);
            if (Math.abs(dist - r.radius) < 26 && dist > 1) {
              const push = (1 - r.radius / r.maxRadius) * 180;
              p.ovx += (dx / dist) * push * dt;
              p.ovy += (dy / dist) * push * dt;
              p.energy = Math.min(1, p.energy + 0.5);
            }
          }

          // Gentle spring return to natural orbit + smooth damping
          const spring = 3.2;
          const damp = Math.exp(-3.6 * dt);
          p.ovx = (p.ovx - p.ox * spring * dt) * damp;
          p.ovy = (p.ovy - p.oy * spring * dt) * damp;
          p.ox += p.ovx * dt;
          p.oy += p.ovy * dt;
          p.energy = Math.max(0, p.energy - dt * 1.4);

          x = baseX + p.ox;
          y = baseY + p.oy;
        }

        if (x < -12 || x > width + 12 || y < -12 || y > height + 12) continue;

        const edgeFade = Math.min(1, (p.radius - 0.08) / 0.08, (0.72 - p.radius) / 0.1);
        const twinkle = 0.65 + 0.35 * Math.sin(elapsed * p.twinkleSpeed + p.twinklePhase);
        const boost = 1 + p.energy * 0.75;
        const alpha = Math.min(
          0.95,
          Math.max(0, p.baseAlpha * edgeFade * twinkle * boost * (light ? 0.65 : 0.9)),
        );

        let rgb: string;
        if (p.kind === 'violet') {
          rgb = light ? '122, 31, 214' : '176, 92, 255';
        } else if (p.kind === 'orange') {
          rgb = light ? '210, 84, 0' : '255, 106, 0';
        } else {
          rgb = light ? '67, 61, 87' : '246, 244, 251';
        }

        // Micro motion streak when energized by cursor gravity
        const speedMag = Math.hypot(p.ovx, p.ovy);
        if (speedMag > 18) {
          const tailScale = Math.min(14, speedMag * 0.075);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - (p.ovx / speedMag) * tailScale, y - (p.ovy / speedMag) * tailScale);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha * 0.55})`;
          ctx.lineWidth = Math.max(1, p.size * 0.8);
          ctx.stroke();
        }

        // Soft halo on larger or energized particles
        if ((p.size > 1.7 || p.energy > 0.25) && !light) {
          ctx.beginPath();
          ctx.arc(x, y, p.size * (2.5 + p.energy * 1.4), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.2})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, p.size * (1 + p.energy * 0.25), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }
      ctx.restore();

      // 6. Calm outer vignette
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
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('pointerdown', handlePointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [intensity, interactive, prefersReducedMotion, theme]);

  if (intensity === 'off') {
    return <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 bg-bg" />;
  }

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
