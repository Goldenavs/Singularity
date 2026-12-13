import { useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/app/providers';

interface CloudOrb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  hue: 'accent' | 'primary' | 'deep';
  alpha: number;
}

function createOrbs(): CloudOrb[] {
  return [
    { x: 0.22, y: 0.25, vx: 0.008, vy: 0.005, radius: 0.52, hue: 'accent', alpha: 0.09 },
    { x: 0.78, y: 0.3, vx: -0.006, vy: 0.007, radius: 0.48, hue: 'primary', alpha: 0.075 },
    { x: 0.52, y: 0.76, vx: 0.005, vy: -0.006, radius: 0.56, hue: 'deep', alpha: 0.11 },
    { x: 0.16, y: 0.82, vx: 0.007, vy: -0.004, radius: 0.42, hue: 'accent', alpha: 0.06 },
  ];
}

function isLightMode(): boolean {
  const attr = document.documentElement.dataset.theme;
  if (attr === 'light') return true;
  if (attr === 'dark') return false;
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ?? false;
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

    const orbs = createOrbs();
    let rafId = 0;
    let width = 0;
    let height = 0;
    let lastTime = performance.now();

    const resize = () => {
      // Render at half resolution for ultra-smooth, low-CPU blurred nebula feel
      const scale = 0.5;
      width = Math.max(1, Math.floor(window.innerWidth * scale));
      height = Math.max(1, Math.floor(window.innerHeight * scale));
      canvas.width = width;
      canvas.height = height;
    };

    const drawFrame = (dtSec: number) => {
      const light = isLightMode();
      ctx.clearRect(0, 0, width, height);

      const minDim = Math.min(width, height);

      for (const orb of orbs) {
        if (!prefersReducedMotion) {
          orb.x += orb.vx * dtSec;
          orb.y += orb.vy * dtSec;
          if (orb.x < 0.05 || orb.x > 0.95) orb.vx *= -1;
          if (orb.y < 0.05 || orb.y > 0.95) orb.vy *= -1;
        }

        const cx = orb.x * width;
        const cy = orb.y * height;
        const r = Math.max(width, height) * orb.radius;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        const alphaScale = light ? 0.65 : 1;
        const a = orb.alpha * alphaScale;

        if (orb.hue === 'accent') {
          grad.addColorStop(0, light ? `rgba(122, 31, 214, ${a})` : `rgba(162, 75, 255, ${a})`);
        } else if (orb.hue === 'primary') {
          grad.addColorStop(0, light ? `rgba(255, 106, 0, ${a * 0.8})` : `rgba(255, 106, 0, ${a})`);
        } else {
          grad.addColorStop(0, light ? `rgba(91, 53, 213, ${a * 0.7})` : `rgba(54, 42, 112, ${a})`);
        }
        grad.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Soft outer vignette to keep focus calm toward the center
      const vignette = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        minDim * 0.2,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.75,
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, light ? 'rgba(11, 9, 18, 0.05)' : 'rgba(4, 3, 8, 0.55)');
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
