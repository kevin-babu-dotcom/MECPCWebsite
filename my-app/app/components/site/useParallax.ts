'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { MouseEvent } from 'react';

// Photo layer motion from DESIGN.md: eased follow of the cursor over the section,
// a slow idle drift when the cursor is outside, nothing under prefers-reduced-motion.
export function useParallax() {
  const layer = useRef<HTMLDivElement | null>(null);
  const tgt = useRef({ x: 0, y: 0 });
  const active = useRef(false);

  useEffect(() => {
    const cur = { x: 0, y: 0 };
    let raf = 0;
    let lastSy = -1;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const el = layer.current;
      if (!el) return;
      const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let tx = tgt.current.x, ty = tgt.current.y;
      if (!active.current) {
        const t = performance.now();
        tx = reduce ? 0 : Math.sin(t * 0.00022) * 0.35;
        ty = reduce ? 0 : Math.sin(t * 0.00017) * 0.25;
      }
      // scroll drift: the photo sinks a little as the page scrolls past it
      const sy = reduce ? 0 : Math.min(window.scrollY, 900) * 0.3;
      const ease = reduce ? 1 : 0.07, dx = tx - cur.x, dy = ty - cur.y;
      if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4 && sy === lastSy) return;
      lastSy = sy;
      cur.x += dx * ease;
      cur.y += dy * ease;
      const x = cur.x, y = cur.y;
      el.style.transform = 'translate3d(' + (-x * 22).toFixed(2) + 'px,' + (-y * 14 + sy).toFixed(2) + 'px,0) rotateY(' + (x * 2.2).toFixed(3) + 'deg) rotateX(' + (-y * 1.6).toFixed(3) + 'deg) scale(1.06)';
    };
    loop();
    return () => cancelAnimationFrame(raf);
  }, []);

  const onMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tgt.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
    active.current = true;
  }, []);
  const onLeave = useCallback(() => {
    active.current = false;
  }, []);

  return { layer, onMove, onLeave };
}
