'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { CSSProperties } from 'react';
import { useBrochureUrl } from '@/lib/useBrochureUrl';
import { useTheme } from '@/lib/theme';
import { MONO, SANS } from './site/fonts';
import { BTN, BTN_SMALL, BUTTONS } from './site/ui';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/highlights', label: 'Highlights' },
  { href: '/statistics', label: 'Statistics' },
  { href: '/about', label: 'About Us' },
  { href: '/recruiters', label: 'Recruiters' },
  { href: '/contact', label: 'Contact' },
];

// 'home' overlays the hero in theme colours; 'photo' overlays a dark photo band in white.
const PALETTE = {
  home: {
    border: 'var(--overline)', fg: 'var(--ink)', divider: 'var(--line)', ring: 'var(--line)',
    panelBg: 'var(--bg)', panelTop: 'var(--line)', panelRule: 'var(--line)', brochure: BUTTONS.primary,
  },
  photo: {
    border: 'rgba(255,255,255,0.16)', fg: '#FFFFFF', divider: 'rgba(255,255,255,0.35)', ring: 'rgba(255,255,255,0.5)',
    panelBg: '#151517', panelTop: 'rgba(255,255,255,0.14)', panelRule: 'rgba(255,255,255,0.12)', brochure: BUTTONS.photo,
  },
};

const iconBtn: CSSProperties = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0', border: '0', borderRadius: '0',
  cursor: 'pointer', background: 'transparent',
};

// `floating` is the copy ScrollExperience pins to the top: in flow, no own border, its own menu id.
export default function Header({ variant = 'photo', floating = false }: { variant?: 'home' | 'photo'; floating?: boolean }) {
  const p = PALETTE[variant];
  const menuId = floating ? 'mnav-float' : 'mnav';
  const pathname = usePathname();
  const brochureUrl = useBrochureUrl();
  const { isDark, themeLabel, toggleTheme } = useTheme();
  const [menu, setMenu] = useState(false);

  const brochure = (
    <a href={brochureUrl} target="_blank" rel="noopener noreferrer" className={p.brochure.className} style={{ ...BTN, ...p.brochure.style, ...BTN_SMALL }}>
      Brochure
    </a>
  );

  return (
    <header style={floating ? { position: 'relative' } : { position: 'absolute', top: '0', left: '0', right: '0', zIndex: '4', borderBottom: `1px solid ${p.border}` }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '14px clamp(20px, 5vw, 80px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px 32px' }}>
        <Link href="/" className="brand" style={{ display: 'flex', alignItems: 'center', gap: '16px', textDecoration: 'none', color: p.fg }}>
          <span style={{ fontFamily: SANS, fontSize: '17px', fontWeight: '500', letterSpacing: '-0.02em' }}>Placement Cell</span>
          <span className="bdiv" aria-hidden="true" style={{ width: '1px', height: '26px', background: p.divider }}></span>
          <span style={{ fontFamily: SANS, fontSize: '13px', fontWeight: '400', letterSpacing: '0.02em', opacity: '0.8' }}>Govt. Model Engineering College</span>
        </Link>
        <button
          type="button"
          className="menubtn"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls={menuId}
          aria-label={menu ? 'Close menu' : 'Open menu'}
          style={{ ...iconBtn, display: 'none', width: '44px', height: '44px', color: p.fg, boxShadow: `inset 0 0 0 1px ${p.ring}` }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
            <path d={menu ? 'M5 5l14 14M19 5L5 19' : 'M3 7h18M3 12h18M3 17h18'} />
          </svg>
        </button>
        <nav className="navlinks" aria-label="Primary" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '4px 30px' }}>
          {NAV.map(({ href, label }) => {
            const current = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="nl"
                aria-current={current ? 'page' : undefined}
                style={{
                  display: 'inline-flex', alignItems: 'center', height: '44px', fontFamily: SANS, fontSize: '14px', fontWeight: current ? '500' : '400',
                  letterSpacing: '-0.005em', color: p.fg, textDecoration: 'none', ...(current ? { boxShadow: 'inset 0 -2px 0 var(--red)' } : null),
                }}
              >
                {label}
              </Link>
            );
          })}
          <button type="button" className="tt" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} style={{ ...iconBtn, width: '42px', height: '42px', color: p.fg, boxShadow: `inset 0 0 0 1px ${p.ring}` }}>
            {isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" aria-hidden="true">
                <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
              </svg>
            )}
          </button>
          {brochure}
        </nav>
      </div>
      {menu && (
        <nav id={menuId} className="mpanel" aria-label="Primary" style={{ display: 'flex', flexDirection: 'column', padding: '8px clamp(20px, 5vw, 80px) 24px', background: p.panelBg, borderTop: `1px solid ${p.panelTop}` }}>
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenu(false)}
              aria-current={pathname === href ? 'page' : undefined}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px', borderBottom: `1px solid ${p.panelRule}`, fontFamily: SANS, fontSize: '22px', letterSpacing: '-0.03em', color: p.fg, textDecoration: 'none' }}
            >
              {label}
              <span style={{ fontFamily: MONO, fontSize: '12px', color: pathname === href ? 'var(--red)' : 'transparent' }}>●</span>
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '10px', paddingTop: '20px' }}>
            <button type="button" onClick={toggleTheme} style={{ display: 'inline-flex', alignItems: 'center', height: '44px', padding: '0 16px', border: '0', borderRadius: '0', background: 'transparent', cursor: 'pointer', color: p.fg, fontFamily: SANS, fontSize: '14px', boxShadow: `inset 0 0 0 1px ${p.ring}` }}>
              {themeLabel}
            </button>
            {brochure}
          </div>
        </nav>
      )}
    </header>
  );
}
