import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { MONO, SANS } from './fonts';

// Base of every button in the design: 48px tall, 0 22px padding, 15px / 500.
export const BTN: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', height: '48px', padding: '0 22px',
  boxSizing: 'border-box', fontFamily: SANS, fontSize: '15px', fontWeight: '500', letterSpacing: '-0.005em',
  textDecoration: 'none', border: '0', borderRadius: '0', cursor: 'pointer', whiteSpace: 'nowrap',
};

// variant -> hover class from globals.css + resting colours
export const BUTTONS = {
  primary: { className: 'bi', style: { background: 'var(--ink)', color: 'var(--bg)' } },
  red: { className: 'br', style: { background: 'var(--red)', color: '#FFFFFF' } },
  outline: { className: 'bo', style: { background: 'transparent', color: 'var(--ink)', boxShadow: 'inset 0 0 0 1px var(--ink)' } },
  inverse: { className: 'bw', style: { background: 'var(--bg)', color: 'var(--ink)' } },
  photo: { className: 'bwo', style: { background: 'transparent', color: '#FFFFFF', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.7)' } },
} satisfies Record<string, { className: string; style: CSSProperties }>;
export type ButtonVariant = keyof typeof BUTTONS;

// header-sized buttons (Brochure): 42px tall, 0 20px, 12px text
export const BTN_SMALL: CSSProperties = { height: '42px', padding: '0 20px', fontSize: '12px' };

type ButtonProps = {
  href: string;
  variant?: ButtonVariant;
  small?: boolean;
  style?: CSSProperties;
  children: ReactNode;
  external?: boolean;
  download?: boolean;
};

export function Button({ href, variant = 'primary', small, style, children, external, download }: ButtonProps) {
  const v = BUTTONS[variant];
  const s = { ...BTN, ...v.style, ...(small ? BTN_SMALL : null), ...style };
  if (external || download || /^(https?:|mailto:|tel:)/.test(href) || href.endsWith('.pdf')) {
    return (
      <a href={href} className={v.className} style={s} target={external || href.endsWith('.pdf') ? '_blank' : undefined} rel="noopener noreferrer" download={download || undefined}>
        {children}
      </a>
    );
  }
  return <Link href={href} className={v.className} style={s}>{children}</Link>;
}

// 7x7 red square + mono label. `onPhoto` is the white variant used inside photo bands.
export function Label({ children, onPhoto, style }: { children: ReactNode; onPhoto?: boolean; style?: CSSProperties }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '10px', ...style }}>
      <span aria-hidden="true" style={{ width: '7px', height: '7px', background: 'var(--red)' }}></span>
      <span style={{ fontFamily: MONO, fontSize: '12px', fontWeight: '400', letterSpacing: '0.06em', textTransform: 'uppercase', color: onPhoto ? 'rgba(255,255,255,0.8)' : 'var(--label)' }}>{children}</span>
    </div>
  );
}

export const H2: CSSProperties = {
  margin: '0', fontFamily: SANS, fontWeight: '400', fontSize: 'clamp(38px, 4.6vw, 68px)', lineHeight: '1.02',
  letterSpacing: '-0.04em', color: 'var(--ink)', textAlign: 'left', textWrap: 'balance',
};

export function SectionHead({ label, title, id, lede }: { label: ReactNode; title: ReactNode; id?: string; lede?: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start', textAlign: 'left' }}>
      <Label>{label}</Label>
      <h2 id={id} style={H2}>{title}</h2>
      {lede && (
        <p style={{ margin: '0', maxWidth: '620px', fontFamily: SANS, fontSize: '18px', fontWeight: '400', lineHeight: '1.65', color: 'var(--muted)' }}>{lede}</p>
      )}
    </div>
  );
}
