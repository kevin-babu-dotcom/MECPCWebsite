'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Shell from '../components/site/Shell';
import PhotoBand from '../components/site/PhotoBand';
import { MONO, SANS } from '../components/site/fonts';
import { BTN, Label, SectionHead } from '../components/site/ui';
import { fetchInternshipSummary } from '../components/statisticsService';
import { useBrochureUrl } from '@/lib/useBrochureUrl';
import RecordsTable, { RECORD_TABLES, useRecordYears } from './RecordsTable';

function useInternshipOffers() {
  const [offers, setOffers] = useState({ year: 2025, total: 303 });
  useEffect(() => {
    let live = true;
    fetchInternshipSummary()
      .then((rows) => {
        const latest = [...rows].sort((a, b) => b.year - a.year)[0];
        if (live && latest?.total) setOffers({ year: latest.year, total: latest.total });
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return offers;
}

// Placement and internship company records, one table each; only one year picker is open at a time.
function RecordsSection() {
  const years = useRecordYears();
  const [openKey, setOpenKey] = useState<string | null>(null);
  return (
    <section aria-label="Placement cell records" style={{ padding: "48px clamp(20px, 5vw, 80px) 96px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "88px" }}>
        {RECORD_TABLES.map((t) => (
          <RecordsTable key={t.key} config={t} allYears={years} open={openKey === t.key} onOpenChange={(o) => setOpenKey(o ? t.key : null)} />
        ))}
      </div>
    </section>
  );
}

export default function Statistics() {
  const brochureUrl = useBrochureUrl();
  const offers = useInternshipOffers();
  return (
    <Shell>

<PhotoBand id="st" label={<>For recruiting partners</>} title={<>Placement Statistics</>} lede={<>A snapshot of placement outcomes at Govt. Model Engineering College, and why leading organisations return to recruit here every year.</>} />
<section aria-labelledby="hl" style={{ padding: "88px clamp(20px, 5vw, 80px) 56px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "44px" }}>
<SectionHead label={<>Outcomes</>} id="hl" title={<>Placement at a glance</>} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "10px" }}>
<div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--ink)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--tilesub)" }}>Students placed</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--bg)" }}>5000+</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--tilesub)" }}>Engineers placed through the cell</span>
</div>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Recruiting companies</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--ink)" }}>200+</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>Organisations that have hired from MEC</span>
</div>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Highest package</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--ink)" }}>54 LPA</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>Highest offer to date</span>
</div>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Average package</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--ink)" }}>8 LPA</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>Average offer</span>
</div>
</div>
<div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>{`Internship offers, ${offers.year}`}</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--ink)" }}>{offers.total}</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>{offers.year === 2025 ? "From 73 companies this season" : "Across all five branches this season"}</span>
</div>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "28px", minHeight: "190px", padding: "26px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Engineering disciplines</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(36px, 3.6vw, 56px)", fontWeight: "400", lineHeight: "0.95", letterSpacing: "-0.05em", color: "var(--ink)" }}>5</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>One campus, five talent pools</span>
</div>
</div>
</div>
</div>
</section>
<section aria-labelledby="why" style={{ padding: "56px clamp(20px, 5vw, 80px)" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(480px, 100%), 1fr))", gap: "40px 64px", alignItems: "start" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<SectionHead label={<>Why MEC</>} id="why" title={<>Why recruiters choose MEC</>} />
<div style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", columnGap: "32px" }}><div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "28px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", color: "var(--red)" }}>01</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "24px", letterSpacing: "-0.03em", color: "var(--ink)" }}>Engineering breadth</h3>
<p style={{ margin: "0", fontFamily: SANS, fontSize: "16px", lineHeight: "1.6", color: "var(--muted)" }}>Graduates across Computer Science, Electronics & Communication, Electrical & Electronics, Biomedical and Mechanical engineering.</p>
</div><div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "28px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", color: "var(--red)" }}>02</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "24px", letterSpacing: "-0.03em", color: "var(--ink)" }}>Proven industry fit</h3>
<p style={{ margin: "0", fontFamily: SANS, fontSize: "16px", lineHeight: "1.6", color: "var(--muted)" }}>23 recruiters hired from more than one branch in 2025, building cross-disciplinary teams from a single campus.</p>
</div><div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "28px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", color: "var(--red)" }}>03</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "24px", letterSpacing: "-0.03em", color: "var(--ink)" }}>Returning partners</h3>
<p style={{ margin: "0", fontFamily: SANS, fontSize: "16px", lineHeight: "1.6", color: "var(--muted)" }}>Organisations across software, semiconductors, core engineering, healthcare and finance recruit from MEC year after year.</p>
</div><div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "28px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", color: "var(--red)" }}>04</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "24px", letterSpacing: "-0.03em", color: "var(--ink)" }}>A responsive cell</h3>
<p style={{ margin: "0", fontFamily: SANS, fontSize: "16px", lineHeight: "1.6", color: "var(--muted)" }}>A dedicated Training & Placement Officer and student committee coordinate drives, assessments and logistics end to end.</p>
</div></div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<figure className="glow" style={{ background: "var(--card)", margin: "0", padding: "32px", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "22px", minWidth: "0" }}>
<figcaption style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: SANS, fontSize: "22px", letterSpacing: "-0.02em", color: "var(--ink)" }}>Recruiter interest by discipline</span>
<span style={{ fontFamily: SANS, fontSize: "14px", color: "var(--muted)" }}>Share of 2025 internship recruiters who hired from each branch (%).</span>
</figcaption>
<div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><div className="bar" title="Computer Science: 64 % of recruiters" style={{ display: "grid", gridTemplateColumns: "250px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Computer Science</span>
<span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: "64.00%", background: "var(--ink)" }}></span></span>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>64</span>
</div><div className="bar" title={"Electronics & Communication: 45 % of recruiters"} style={{ display: "grid", gridTemplateColumns: "250px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Electronics & Communication</span>
<span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: "45.00%", background: "var(--ink)" }}></span></span>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>45</span>
</div><div className="bar" title={"Electrical & Electronics: 15 % of recruiters"} style={{ display: "grid", gridTemplateColumns: "250px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Electrical & Electronics</span>
<span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: "15.00%", background: "var(--ink)" }}></span></span>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>15</span>
</div><div className="bar" title={"Electronics & Biomedical: 11 % of recruiters"} style={{ display: "grid", gridTemplateColumns: "250px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Electronics & Biomedical</span>
<span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: "11.00%", background: "var(--ink)" }}></span></span>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>11</span>
</div><div className="bar" title="Mechanical: 8 % of recruiters" style={{ display: "grid", gridTemplateColumns: "250px minmax(0, 1fr) 56px", alignItems: "center", gap: "16px", minHeight: "38px" }}>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Mechanical</span>
<span style={{ display: "block", height: "14px", background: "var(--track)" }}><span style={{ display: "block", height: "14px", width: "8.00%", background: "var(--ink)" }}></span></span>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--ink)", textAlign: "right", fontVariantNumeric: "tabular-nums" }}>8</span>
</div></div>
</figure>
<figure className="glow" style={{ margin: "0", padding: "32px", background: "var(--ink)", display: "flex", flexDirection: "column", gap: "22px" }}>
<span aria-hidden="true" style={{ fontFamily: SANS, fontSize: "44px", lineHeight: "0.6", color: "var(--red)" }}>“</span>
<blockquote style={{ margin: "0", fontFamily: SANS, fontSize: "21px", lineHeight: "1.45", letterSpacing: "-0.02em", color: "var(--bg)" }}>Just amazing. This is by far the best campus interview experience I had. It was very difficult to reject as everybody is good.</blockquote>
<figcaption style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--tilesub)" }}>Philips · Recruiting partner</figcaption>
</figure>
</div>
</div>
</section>
<section aria-labelledby="tr" style={{ padding: "56px clamp(20px, 5vw, 80px)" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
<SectionHead label={<>Trusted by</>} id="tr" title={<>Organisations that recruit from MEC</>} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(180px, 100%), 1fr))", gap: "10px" }}><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Amazon</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Microsoft</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Google</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>NVIDIA</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Intel</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Oracle</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>IBM</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Visa</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Deloitte</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Bosch</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Philips</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Siemens Healthineers</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Cadence</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Synopsys</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Ericsson</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>UST</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Thoughtworks</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Walmart</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>D. E. Shaw</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>L&T</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>GE Healthcare</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>KPIT</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Tata Elxsi</div><div className="glow" style={{ background: "var(--card)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "92px", padding: "0 14px", border: "1px solid var(--line)", fontFamily: SANS, fontSize: "17px", letterSpacing: "-0.02em", color: "var(--ink)", textAlign: "center" }}>Hitachi</div></div>
<div><Link href="/recruiters" className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>See all recruiting partners <span aria-hidden="true">→</span></Link></div>
</div>
</section>
<RecordsSection />
<section aria-labelledby="eng" style={{ padding: "56px clamp(20px, 5vw, 80px) 120px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))", gap: "10px" }}>
<div className="depth" style={{ padding: "clamp(32px, 4vw, 56px)", background: "var(--mist)", display: "flex", flexDirection: "column", gap: "22px" }}>
<Label>Recruit from MEC</Label>
<h2 id="eng" style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.05", letterSpacing: "-0.04em", color: "var(--ink)" }}>Plan your next campus drive</h2>
<p style={{ margin: "0", maxWidth: "520px", fontFamily: SANS, fontSize: "17px", lineHeight: "1.6", color: "var(--muted)" }}>Connect with the Placement Cell for recruitment drives, internships, hackathons and long-term industry collaborations.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}><Link href="/contact" className="bi" style={{ ...BTN, background: "var(--ink)", color: "var(--bg)" }}>Send an inquiry <span aria-hidden="true">→</span></Link><a href={brochureUrl} className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>Download brochure</a></div>
</div>
<div className="depth" style={{ padding: "clamp(32px, 4vw, 56px)", background: "var(--card)", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "22px" }}>
<Label>Detailed records</Label>
<span style={{ fontFamily: SANS, fontSize: "clamp(24px, 2.4vw, 32px)", lineHeight: "1.2", letterSpacing: "-0.03em", color: "var(--ink)" }}>Branch-wise and company-wise placement records are shared with recruiting partners on request.</span>
<div><Link href="/contact" className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>Request detailed records</Link></div>
</div>
</div>
</section>

    </Shell>
  );
}
