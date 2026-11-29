'use client';

import Link from 'next/link';
import { useBrochureUrl } from '@/lib/useBrochureUrl';
import { MONO, SANS } from './site/fonts';
import { Button } from './site/ui';

const head = { fontFamily: MONO, fontSize: '12px', fontWeight: '400', letterSpacing: '0.06em', textTransform: 'uppercase', color: '#8E8E8A', marginBottom: '6px' } as const;
const item = { color: '#CFCFCB', fontFamily: SANS, fontSize: '15px', fontWeight: '400' } as const;

const EXPLORE = [
  { href: '/', label: 'Home' },
  { href: '/highlights', label: 'Highlights' },
  { href: '/statistics', label: 'Statistics' },
  { href: '/recruiters', label: 'Recruiters' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  const brochureUrl = useBrochureUrl();
  return (
    <footer style={{ background: 'var(--foot)', color: '#FFFFFF', borderTop: '1px solid var(--line)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '80px clamp(20px, 5vw, 80px) 0', display: 'flex', flexDirection: 'column', gap: '56px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', paddingBottom: '40px', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span style={{ fontFamily: SANS, fontSize: 'clamp(28px, 3vw, 40px)', fontWeight: '400', letterSpacing: '-0.03em' }}>Placement Cell</span>
            <span style={{ fontFamily: SANS, fontSize: '18px', fontWeight: '400', color: '#D6D6D2' }}>Govt. Model Engineering College · Thrikkakara, Kochi, Kerala 682021</span>
          </div>
          <Button href="/contact" variant="red">Recruit from MEC <span aria-hidden="true">→</span></Button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '36px' }}>
          <nav aria-label="Footer" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={head}>Explore</span>
            {EXPLORE.map(({ href, label }) => (
              <Link key={href} href={href} className="tl" style={item}>{label}</Link>
            ))}
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={head}>Resources</span>
            <a href={brochureUrl} target="_blank" rel="noopener noreferrer" className="tl" style={item}>Placement Brochure 2027</a>
            <Link href="/statistics" className="tl" style={item}>Internship Records</Link>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <span style={head}>Training &amp; Placement Officer</span>
            <span style={item}>Ms. Aparnadevi P S</span>
            <a href="mailto:pc@mec.ac.in" className="tl" style={item}>pc@mec.ac.in</a>
            <a href="tel:+919447249042" className="tl" style={item}>+91 94472 49042</a>
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', padding: '22px 0 30px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '12px', fontFamily: SANS, fontSize: '13px', fontWeight: '400', color: '#8E8E8A', letterSpacing: '0.02em' }}>
          <span>© Govt. Model Engineering College — Placement Cell</span><span>pc.mec.ac.in</span>
        </div>
      </div>
      <div aria-hidden="true" style={{ overflow: 'hidden', padding: '0 clamp(20px, 5vw, 80px)' }}>
        <div style={{ maxWidth: '1440px', margin: '0 auto', fontFamily: SANS, fontWeight: '400', fontSize: 'clamp(64px, 15.5vw, 232px)', lineHeight: '0.78', letterSpacing: '-0.06em', color: 'var(--wm)', whiteSpace: 'nowrap', transform: 'translateY(10%)' }}>Placement Cell</div>
      </div>
    </footer>
  );
}
