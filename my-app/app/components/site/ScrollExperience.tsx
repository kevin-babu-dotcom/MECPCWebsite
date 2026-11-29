'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { useTheme } from '@/lib/theme';
import Header from '../Header';

// Site-wide scroll layer, mounted once in the root layout: reveal-on-scroll, stat count-up,
// the floating header, the progress bar and back-to-top. Motion is transform/opacity only.
const TARGETS = 'h2, .glow, .card, .glowvm, figure, article, table, [data-reveal]';
const IO_OPTS: IntersectionObserverInit = { threshold: 0.12, rootMargin: '0px 0px -6% 0px' };
const COUNT_MS = 1400;

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const measureHero = () => (document.querySelector('main')?.firstElementChild as HTMLElement | null)?.offsetHeight ?? 0;

// Targets inside <main>, minus the hero (first section), anything in a <header>, nested targets,
// anything not rendered right now (hidden tabs show up later and are just visible), and anything
// so tall it could never reach the 12% threshold.
function findTargets(main: HTMLElement) {
  const hero = main.firstElementChild;
  const tall = window.innerHeight * 7;
  return Array.from(main.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => {
    if (hero?.contains(el) || el.closest('header')) return false;
    const outer = el.parentElement?.closest(TARGETS);
    if (outer && main.contains(outer)) return false;
    return el.getClientRects().length > 0 && el.offsetHeight < tall;
  });
}

// Animate the first number in .cnt from 0, keeping prefix/suffix ("5000+", "54 LPA").
function countUp(el: HTMLElement) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node: Text | null = null;
  while (walker.nextNode()) {
    if (/\d/.test(walker.currentNode.nodeValue ?? '')) {
      node = walker.currentNode as Text;
      break;
    }
  }
  if (!node) return null;
  const text = node.nodeValue!;
  const m = text.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)([\s\S]*)$/);
  if (!m) return null;
  const [, pre, raw, post] = m;
  const target = parseFloat(raw.replace(/,/g, ''));
  const decimals = raw.split('.')[1]?.length ?? 0;
  const fmt = (v: number) => (raw.includes(',') ? v.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) : v.toFixed(decimals));
  const textNode = node;
  // hold the final height so a value that wraps when full ("54 LPA") doesn't shift the page mid-count
  el.style.minHeight = `${el.offsetHeight}px`;
  let written = pre + fmt(0) + post;
  textNode.nodeValue = written;
  return () => {
    const start = performance.now();
    const step = (now: number) => {
      // React re-rendered the value (e.g. live data arrived); leave it alone
      if (textNode.nodeValue !== written) {
        el.style.minHeight = '';
        return;
      }
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      written = t < 1 ? pre + fmt(target * eased) + post : text;
      textNode.nodeValue = written;
      if (t < 1) requestAnimationFrame(step);
      else el.style.minHeight = '';
    };
    requestAnimationFrame(step);
  };
}

export default function ScrollExperience() {
  const pathname = usePathname();
  const { theme } = useTheme();
  const bar = useRef<HTMLDivElement>(null);
  const fhdr = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLButtonElement>(null);
  const heroH = useRef(0);
  const shown = useRef(false);

  // Reveal + count-up: re-scan on every route change.
  useEffect(() => {
    if (reducedMotion()) return;
    const root = document.documentElement;
    let io: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      const main = document.querySelector('main');
      if (!main) return;
      const targets = findTargets(main);
      const set = new Set(targets);
      const counters = new Map<Element, () => void>();
      main.querySelectorAll<HTMLElement>('.cnt').forEach((el) => {
        const run = countUp(el);
        if (run) counters.set(el, run);
      });
      root.classList.add('rv-on');
      targets.forEach((el) => {
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => set.has(c as HTMLElement)) : [el];
        el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 70}ms`;
        // drop the stagger once revealed so hover transitions aren't delayed
        const clear = (e: TransitionEvent) => {
          if (e.target !== el) return;
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', clear);
        };
        el.addEventListener('transitionend', clear);
        el.classList.add('rv');
      });
      io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io!.unobserve(e.target);
          if (set.has(e.target as HTMLElement)) e.target.classList.add('in');
          counters.get(e.target)?.();
        }
      }, IO_OPTS);
      targets.forEach((el) => io!.observe(el));
      counters.forEach((_, el) => io!.observe(el));
    });
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
    };
  }, [pathname]);

  // One passive, rAF-throttled scroll listener drives the bar, the floating header and back-to-top.
  useEffect(() => {
    let lastY = window.scrollY;
    let queued = false;
    const setHeader = (on: boolean) => {
      if (on === shown.current || !fhdr.current) return;
      shown.current = on;
      fhdr.current.classList.toggle('on', on);
      fhdr.current.inert = !on;
    };
    const update = () => {
      queued = false;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      const dy = y - lastY;
      if (y <= heroH.current - 60) setHeader(false);
      else if (dy < -4) setHeader(true);
      else if (dy > 4) setHeader(false);
      if (Math.abs(dy) > 4 || y <= heroH.current - 60) lastY = y;
      const t = top.current;
      if (t) {
        const on = y > vh * 1.2;
        if (t.classList.contains('on') !== on) {
          t.classList.toggle('on', on);
          t.tabIndex = on ? 0 : -1;
        }
      }
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };
    const onResize = () => {
      heroH.current = measureHero();
      onScroll();
    };
    heroH.current = measureHero();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // New route: new hero height, and the floating header starts hidden.
  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      heroH.current = measureHero();
      shown.current = false;
      fhdr.current?.classList.remove('on');
      if (fhdr.current) fhdr.current.inert = true;
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return (
    <div data-theme={theme}>
      <div ref={bar} className="sprog" aria-hidden="true" />
      <div ref={fhdr} className="fhdr" inert>
        <Header variant="home" floating />
      </div>
      <button
        ref={top}
        type="button"
        className="totop"
        aria-label="Back to top"
        tabIndex={-1}
        onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })}
      >
        ↑
      </button>
    </div>
  );
}
