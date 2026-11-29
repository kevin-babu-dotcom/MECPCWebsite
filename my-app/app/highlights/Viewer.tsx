'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef } from 'react';
import type { CSSProperties, KeyboardEvent, ReactNode } from 'react';
import Link from 'next/link';
import { MONO, SANS } from '../components/site/fonts';
import { BTN, BUTTONS, Label } from '../components/site/ui';
import { usePdfThumb } from './usePdfThumb';

type Action = { label: string; href: string };
export type ViewItem = { label: string; title: string; meta: string; desc?: string; thumb?: string; pdf?: string; full?: string; actions: Action[] };

// Lightbox for a highlights card: blurred backdrop, the item large on the left, details and actions on the right.
export default function Viewer({ item, placeholder, onClose }: { item: ViewItem; placeholder: ReactNode; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  // full-size image when there is one; otherwise page 1 of the PDF at reading size
  const src = usePdfThumb(item.pdf, item.full, 1400) ?? item.thumb;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const gap = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (gap) html.style.paddingRight = `${gap}px`;
    closeBtn.current?.focus();
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.paddingRight;
      opener?.focus();
    };
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key !== 'Tab' || !panel.current) return;
    const f = Array.from(panel.current.querySelectorAll<HTMLElement>('a[href], button'));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  return (
    <div className="hv-back" onClick={onClose} onKeyDown={onKey} style={{ position: 'fixed', inset: '0', zIndex: '70', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(12px, 3vw, 40px)', background: 'rgba(8,8,9,0.62)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hv-title"
        className="hv-panel"
        onClick={(e) => e.stopPropagation()}
        style={{ position: 'relative', width: '100%', maxWidth: '1120px', maxHeight: '100%', display: 'flex', flexWrap: 'wrap', overflow: 'auto', background: 'var(--card)', border: '1px solid var(--line)', boxShadow: '0 40px 120px rgba(0,0,0,0.5)' }}
      >
        <div style={{ flex: '1 1 480px', minWidth: '0', minHeight: 'min(70vh, 640px)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(16px, 2.4vw, 32px)', background: '#0F0F10', boxSizing: 'border-box' }}>
          {src ? (
            <img src={src} alt={item.title} style={{ display: 'block', maxWidth: '100%', maxHeight: 'min(78vh, 760px)', objectFit: 'contain', boxShadow: '0 12px 40px rgba(0,0,0,0.5)' }} />
          ) : (
            <div style={{ width: 'min(100%, 340px)' }}>{placeholder}</div>
          )}
        </div>
        <div style={{ flex: '1 1 300px', maxWidth: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '32px', padding: 'clamp(24px, 3vw, 36px)', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', paddingRight: '40px' }}>
            <Label>{item.label}</Label>
            <h2 id="hv-title" style={{ margin: '0', fontFamily: SANS, fontWeight: '400', fontSize: 'clamp(26px, 2.6vw, 36px)', lineHeight: '1.05', letterSpacing: '-0.04em', color: 'var(--ink)' }}>{item.title}</h2>
            <span style={{ fontFamily: MONO, fontSize: '12px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>{item.meta}</span>
            {item.desc && <p style={{ margin: '0', fontFamily: SANS, fontSize: '16px', lineHeight: '1.6', color: 'var(--muted)' }}>{item.desc}</p>}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {item.actions.map((a, i) => <ActionButton key={a.href + i} a={a} variant={i === 0 ? 'primary' : 'outline'} />)}
          </div>
        </div>
        <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close viewer" className="bo" style={{ position: 'absolute', top: '14px', right: '14px', width: '40px', height: '40px', padding: '0', border: '0', borderRadius: '0', cursor: 'pointer', background: 'var(--card)', color: 'var(--ink)', boxShadow: 'inset 0 0 0 1px var(--line)', fontSize: '18px', lineHeight: '1' }}>
          ✕
        </button>
      </div>
    </div>
  );
}

// "Label ↓" -> label text + aria-hidden glyph, as the design writes its buttons
export function ActionButton({ a, variant }: { a: Action; variant: 'primary' | 'outline' }) {
  const m = a.label.match(/^(.*?)\s*([↓↗→])$/);
  const body = m ? <>{m[1]} <span aria-hidden="true">{m[2]}</span></> : a.label;
  const v = BUTTONS[variant];
  const style: CSSProperties = { ...BTN, ...v.style };
  if (a.href.startsWith('/') && !a.href.startsWith('//') && !/\.\w+$/.test(a.href)) return <Link href={a.href} className={v.className} style={style}>{body}</Link>;
  return <a href={a.href} target="_blank" rel="noopener noreferrer" className={v.className} style={style}>{body}</a>;
}
