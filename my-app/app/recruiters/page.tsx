'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import Shell from '../components/site/Shell';
import PhotoBand from '../components/site/PhotoBand';
import { MONO, SANS } from '../components/site/fonts';
import { BTN, SectionHead } from '../components/site/ui';
import { fetchAllCompanies } from './services/companies';
import fallback from './recruitersFallback.json';

type Core = 'CSE' | 'ECE' | 'EEE' | 'EBE' | 'ME';
type Partner = { n: string; b: Core; u: string; logo?: string };

const SECT: [string, Core | 'ALL'][] = [
  ['All sectors', 'ALL'], ['Computer Science & IT', 'CSE'], ['Electronics & Communication', 'ECE'],
  ['Electrical & Electronics', 'EEE'], ['Biomedical Engineering', 'EBE'], ['Mechanical Engineering', 'ME'],
];
const SECTOR_NAME = Object.fromEntries(SECT.slice(1).map(([n, c]) => [c, n])) as Record<Core, string>;

// Scraped partner list from the handoff, used until (or if) the backend answers.
const FALLBACK: Partner[] = Object.values(fallback as unknown as Record<string, { companies: [string, Core, string][] }>)
  .flatMap((g) => g.companies.map(([n, b, u]) => ({ n, b, u })));

const tabStyle = (selected: boolean): CSSProperties => ({
  flex: 'none', height: '52px', padding: '0', border: '0', borderRadius: '0', background: 'transparent', cursor: 'pointer',
  whiteSpace: 'nowrap', fontFamily: SANS, fontSize: '15px',
  ...(selected ? { color: 'var(--ink)', boxShadow: 'inset 0 -2px 0 var(--red)' } : { color: 'var(--dim)' }),
});

export default function Recruiters() {
  const [partners, setPartners] = useState<Partner[]>(FALLBACK);
  const [sector, setSector] = useState<Core | 'ALL'>('ALL');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(36);

  useEffect(() => {
    let live = true;
    fetchAllCompanies()
      .then((list) => {
        if (live && list.length) {
          setPartners(list.map((c) => ({ n: c.name, b: c.core, u: c.website || '#', logo: c.logo || c.logo_url || undefined })));
        }
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const counts = useMemo(() => {
    const m: Record<Core, number> = { CSE: 0, ECE: 0, EEE: 0, EBE: 0, ME: 0 };
    partners.forEach((p) => { m[p.b] = (m[p.b] || 0) + 1; });
    return m;
  }, [partners]);
  const bars = (Object.keys(counts) as Core[]).sort((a, b) => counts[b] - counts[a]);
  const max = Math.max(1, ...Object.values(counts));

  const q = query.trim().toLowerCase();
  const list = partners.filter((c) => (sector === 'ALL' || c.b === sector) && (!q || c.n.toLowerCase().includes(q)));
  const shown = list.slice(0, limit);

  return (
    <Shell>
      <PhotoBand id="rc" label={<>Placement partners</>} title={<>Major Recruiters</>} lede={<>We have the world’s leading companies coming forth to recruit our students, offering lucrative roles and added benefits.</>} />
      <section aria-labelledby="reach" style={{ padding: "96px clamp(20px, 5vw, 80px) 64px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "48px", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            <SectionHead label={<>Our reach</>} id="reach" title={<>A global footprint</>} lede={<>We take pride in our students’ global footprint, as they continue to secure and excel in leadership roles within the world’s most distinguished organisations.</>} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "10px" }}>
              <div className="depth" style={{ padding: "24px", background: "var(--ink)", display: "flex", flexDirection: "column", gap: "18px" }}><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--tilesub)" }}>Recruiting partners</span><span style={{ fontFamily: SANS, fontSize: "52px", lineHeight: "0.9", letterSpacing: "-0.05em", color: "var(--bg)" }}>{partners.length}</span></div>
              <div className="depth" style={{ padding: "24px", background: "var(--mist)", display: "flex", flexDirection: "column", gap: "18px" }}><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Core sectors</span><span style={{ fontFamily: SANS, fontSize: "52px", lineHeight: "0.9", letterSpacing: "-0.05em", color: "var(--ink)" }}>5</span></div>
            </div>
          </div>
          <figure className="glow" style={{ background: "var(--card)", margin: "0", padding: "32px", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "22px", minWidth: "0" }}>
            <figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <span style={{ fontFamily: SANS, fontSize: "22px", letterSpacing: "-0.02em", color: "var(--ink)" }}>Partners by sector</span>
              <span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>Recruiting partners listed for each branch in the placement database.</span>
            </figcaption>
            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
              {bars.map((c, i) => (
                <div key={c} className="bar" title={`${SECTOR_NAME[c]}: ${counts[c]} partners`} style={{ display: "grid", gridTemplateColumns: "230px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
                  <span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{SECTOR_NAME[c]}</span>
                  <span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: `${((counts[c] / max) * 100).toFixed(2)}%`, background: i === 0 ? "var(--red)" : "var(--ink)" }}></span></span>
                  <span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{counts[c]}</span>
                </div>
              ))}
            </div>
          </figure>
        </div>
      </section>
      <section aria-labelledby="rp" style={{ padding: "48px clamp(20px, 5vw, 80px) 112px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
          <SectionHead label={<>Recruiting partners</>} id="rp" title={<>Browse by sector</>} lede={<>Browse our partners from the database, grouped by core sectors.</>} />
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px", borderBottom: "1px solid var(--line)" }}>
            <div role="tablist" aria-label="Sector" style={{ display: "flex", gap: "28px", overflowX: "auto" }}>
              {SECT.map(([label, c]) => (
                <button key={c} type="button" role="tab" aria-selected={sector === c} onClick={() => { setSector(c); setLimit(36); }} style={tabStyle(sector === c)}>
                  {label} ({c === 'ALL' ? partners.length : counts[c]})
                </button>
              ))}
            </div>
            <div style={{ paddingBottom: "10px" }}><label htmlFor="rsearch" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Search partners</label>
              <input id="rsearch" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setLimit(36); }} placeholder="Search partners" style={{ height: "44px", width: "240px", maxWidth: "100%", padding: "0 16px", borderRadius: "0", border: "1px solid var(--line)", background: "transparent", fontFamily: SANS, fontSize: "15px", color: "var(--ink)", boxSizing: "border-box" }} /></div>
          </div>
          <span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Showing {shown.length} of {list.length} partners</span>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(220px, 100%), 1fr))", gap: "10px" }}>
            {shown.map((c) => (
              <a key={`${c.b}-${c.n}`} href={c.u} target="_blank" rel="noopener noreferrer" className="card" aria-label={`Visit ${c.n} website`} style={{ background: "var(--card)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "22px", minHeight: "132px", padding: "20px", border: "1px solid var(--line)", textDecoration: "none", color: "var(--ink)", boxSizing: "border-box" }}>
                <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "14px" }}>
                  {c.logo && <PartnerLogo src={c.logo} />}
                  <span style={{ fontFamily: SANS, fontSize: "18px", letterSpacing: "-0.02em", lineHeight: "1.25" }}>{c.n}</span>
                </span>
                <span style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}><span>{c.b}</span><span>Visit ↗</span></span>
              </a>
            ))}
          </div>
          {list.length > 36 && (
            <div style={{ display: "flex", justifyContent: "center", paddingTop: "8px" }}><button type="button" onClick={() => setLimit(limit >= 9999 ? 36 : 9999)} className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>{limit >= 9999 ? 'Show fewer' : `Show all ${list.length} partners`}</button></div>
          )}
        </div>
      </section>
    </Shell>
  );
}

// Logos come from the backend; a white plate keeps dark marks readable in both themes. Broken URLs just disappear.
function PartnerLogo({ src }: { src: string }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <span style={{ display: "inline-flex", alignItems: "center", height: "36px", padding: "0 8px", background: "var(--logo)" }}>
      <img src={src} alt="" onError={() => setOk(false)} style={{ height: "24px", width: "auto", maxWidth: "120px", objectFit: "contain", display: "block" }} />
    </span>
  );
}
