'use client';

import type { ReactNode } from 'react';
import { useTheme } from '@/lib/theme';
import Footer from '../Footer';
import { SANS } from './fonts';

// Page root: carries data-theme for the token blocks in globals.css, then the page's <main> and the footer.
export default function Shell({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  return (
    <div data-theme={theme} className="themed" style={{ background: 'var(--bg)', fontFamily: SANS, fontWeight: '400', color: 'var(--ink)' }}>
      <main>{children}</main>
      <Footer />
    </div>
  );
}
