'use client';

import type { ReactNode } from 'react';
import Header from '../Header';
import { SANS } from './fonts';
import { Label } from './ui';
import { useParallax } from './useParallax';

// Sub-page hero: the campus photo under a dark veil, with the white header laid over it.
export default function PhotoBand({ id, label, title, lede }: { id: string; label: ReactNode; title: ReactNode; lede: ReactNode }) {
  const { layer, onMove, onLeave } = useParallax();
  return (
    <section onMouseMove={onMove} onMouseLeave={onLeave} aria-labelledby={id} style={{ position: 'relative', overflow: 'hidden', background: '#151517', minHeight: '440px', display: 'flex', flexDirection: 'column', perspective: '1400px' }}>
      <div ref={layer} aria-hidden="true" style={{ position: 'absolute', inset: '-6%', willChange: 'transform', transform: 'scale(1.06)' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mec-front-close.jpg" alt="" style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: '50% 40%', filter: 'grayscale(0.25)' }} />
      </div>
      <div aria-hidden="true" style={{ position: 'absolute', inset: '0', background: 'linear-gradient(180deg, rgba(12,12,12,0.72) 0%, rgba(12,12,12,0.6) 45%, rgba(12,12,12,0.86) 100%)', backdropFilter: 'blur(3px)', WebkitBackdropFilter: 'blur(3px)' }}></div>
      <Header variant="photo" />
      <div className="up" style={{ position: 'relative', flex: '1 1 auto', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '20px', maxWidth: '1440px', width: '100%', margin: '0 auto', padding: '150px clamp(20px, 5vw, 80px) 64px', boxSizing: 'border-box' }}>
        <Label onPhoto>{label}</Label>
        <h1 id={id} style={{ margin: '0', fontFamily: SANS, fontWeight: '400', fontSize: 'clamp(52px, 7vw, 112px)', lineHeight: '0.92', letterSpacing: '-0.05em', color: '#FFFFFF' }}>{title}</h1>
        <p style={{ margin: '0', maxWidth: '640px', fontFamily: SANS, fontSize: '18px', fontWeight: '400', lineHeight: '1.65', color: 'rgba(255,255,255,0.8)' }}>{lede}</p>
      </div>
    </section>
  );
}
