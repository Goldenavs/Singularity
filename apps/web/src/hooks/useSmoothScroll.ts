import { useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';

function hasScrollableAncestor(el: HTMLElement | null, deltaY: number): boolean {
  let node = el;
  while (node && node !== document.body && node !== document.documentElement) {
    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable = overflowY === 'auto' || overflowY === 'scroll';
    if (isScrollable && node.scrollHeight > node.clientHeight + 2) {
      const canScrollDown =
        deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1;
      const canScrollUp = deltaY < 0 && node.scrollTop > 1;
      if (canScrollDown || canScrollUp) return true;
    }
    node = node.parentElement;
  }
  return false;
}

/**
 * Adds a smooth inertia/drift glide to desktop mouse-wheel scrolling and
 * in-page anchor links (`#section`). Respects prefers-reduced-motion, nested
 * scrollable containers, and native scrollbar dragging.
 */
export function useSmoothScroll() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId = 0;
    let lastTime = performance.now();
    let active = false;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const clamp = (v: number) => Math.max(0, Math.min(maxScroll(), v));

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      // Exponential inertia damping: silky ~250ms drift to a stop
      const ease = 1 - Math.exp(-9.5 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        active = false;
        rafId = 0;
        return;
      }

      currentY += diff * ease;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(step);
    };

    const startLoop = () => {
      if (active) return;
      active = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(step);
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (hasScrollableAncestor(e.target as HTMLElement | null, e.deltaY)) return;

      e.preventDefault();
      // Sync with actual scrollY if user dragged the scrollbar or pressed Home/End
      if (!active) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetY = clamp(targetY + delta * 0.92);
      startLoop();
    };

    // Keep synced when user drags the native scrollbar or uses keyboard PageUp/PageDown
    const handleNativeScroll = () => {
      if (!active) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const glideToElement = (el: Element) => {
      currentY = window.scrollY;
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      targetY = clamp(top);
      startLoop();
    };

    // Smoothly glide on in-page anchor links (#hero, #mission, #modes, #engine, #ranks)
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash);
      if (!dest) return;

      e.preventDefault();
      glideToElement(dest);
    };

    const handleCustomScrollTo = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id) return;
      const dest = document.getElementById(id);
      if (dest) glideToElement(dest);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleNativeScroll, { passive: true });
    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('singularity:scrollto', handleCustomScrollTo);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleNativeScroll);
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('singularity:scrollto', handleCustomScrollTo);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);
}
