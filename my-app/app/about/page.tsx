'use client';
/* eslint-disable @next/next/no-img-element */

import { Fragment, useState } from 'react';
import Shell from '../components/site/Shell';
import PhotoBand from '../components/site/PhotoBand';
import { MONO, SANS } from '../components/site/fonts';
import { SectionHead } from '../components/site/ui';
import { MEMBERS } from './members';

const photoFill = { position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover', display: 'block' } as const;

export default function About() {
  // only one card is flipped at a time
  const [open, setOpen] = useState(-1);
  const members = MEMBERS.map((m, i) => ({
    ...m,
    mailto: `mailto:${m.mail}`,
    expanded: i === open,
    toggleLabel: (i === open ? 'Show photo of ' : 'Show contact details for ') + m.n,
    toggle: () => setOpen(i === open ? -1 : i),
  }));
  return (
    <Shell>
<PhotoBand id="ab" label={<>Placement Cell team</>} title={<>About the Placement Cell</>} lede={<>Meet the advisory board and the student committee executing placement drives, training initiatives and corporate relationships at Govt. Model Engineering College.</>} />
<section aria-labelledby="adv" style={{ padding: "96px clamp(20px, 5vw, 80px) 64px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
<SectionHead label={<>Leadership</>} id="adv" title={<>Advisory &amp; Administration</>} lede={<>Providing leadership and corporate vision to the cell.</>} />
<div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
<article className="card" style={{ flex: "1 1 460px", minWidth: "0", padding: "44px 40px", background: "var(--card)", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "28px", boxSizing: "border-box" }}>
<div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
<span aria-hidden="true" style={{ flex: "none", width: "88px", height: "88px", background: "var(--ink)", color: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: "400", fontSize: "30px", letterSpacing: "0.04em", position: "relative", overflow: "hidden" }}>JE<img src="/profilepics/Principal.png" alt="" style={photoFill} /></span>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--red)" }}>Director</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "26px", color: "var(--ink)" }}>Dr. Jayachandran E. S.</h3>
<span style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--muted)" }}>Principal, Govt. Model Engineering College</span>
</div>
</div>
<blockquote style={{ margin: "0", paddingTop: "28px", borderTop: "1px solid var(--line)", fontFamily: SANS, fontSize: "18px", fontStyle: "italic", fontWeight: "400", lineHeight: "1.7", color: "var(--ink2)" }}>“Since the establishment, Govt. Model Engineering College has been recognised as a reputed institution, producing highly competent engineers with significant contributions across industries. The campus nurtures a culture of professionalism and excellence, equipping students to develop advanced technical expertise. Mentorship and guidance provided by the alumni network enables students to navigate real world challenges.”</blockquote>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px" }}><a href="mailto:principal@mec.ac.in" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink)" }}>principal@mec.ac.in</a></div>
</article>
<article className="card" style={{ flex: "1 1 460px", minWidth: "0", padding: "44px 40px", background: "var(--card)", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "28px", boxSizing: "border-box" }}>
<div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
<span aria-hidden="true" style={{ flex: "none", width: "88px", height: "88px", background: "var(--ink)", color: "var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: "400", fontSize: "30px", letterSpacing: "0.04em", position: "relative", overflow: "hidden" }}>AP<img src="/profilepics/TPO.png" alt="" style={photoFill} /></span>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--red)" }}>Operations Head</span>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "26px", color: "var(--ink)" }}>Ms. Aparnadevi P S</h3>
<span style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--muted)" }}>Training & Placement Officer (TPO)</span>
</div>
</div>
<blockquote style={{ margin: "0", paddingTop: "28px", borderTop: "1px solid var(--line)", fontFamily: SANS, fontSize: "18px", fontStyle: "italic", fontWeight: "400", lineHeight: "1.7", color: "var(--ink2)" }}>“Government Model Engineering College focuses on developing technically strong and industry-ready graduates. Students are encouraged to go beyond coursework and build a strong foundation in engineering and science, attracting leading companies to the campus. Corporate partnerships provide early exposure to professional environments, while student-run clubs support practical learning and skill development.”</blockquote>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px 28px" }}><a href="mailto:pc@mec.ac.in" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink)" }}>pc@mec.ac.in</a><a href="tel:+919447249042" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink)" }}>+91 94472 49042</a></div>
</article>
</div>
</div>
</section>
<section aria-labelledby="sec" style={{ padding: "64px clamp(20px, 5vw, 80px) 112px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "48px" }}>
<SectionHead label={<>Students</>} id="sec" title={<>Student Executive Committee</>} lede={<>19 members representing engineering departments, updated annually.</>} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(250px, 100%), 1fr))", gap: "40px 20px", alignItems: "start" }}>
{(members).map((m, m_i) => (<Fragment key={m_i}>
<article style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
<div className="flipwrap" style={{ perspective: "1400px" }}>
<div style={{ position: "relative", aspectRatio: "4 / 5", transformStyle: "preserve-3d", transition: "transform 0.7s cubic-bezier(.2,.75,.25,1)", transform: `rotateY(${m.expanded ? "180" : "0"}deg)` }}>
<button type="button" className="ph glow" onClick={m.toggle} aria-expanded={m.expanded} aria-label={m.toggleLabel} style={{ position: "absolute", inset: "0", padding: "0", border: "0", borderRadius: "0", cursor: "pointer", overflow: "hidden", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: "transparent" }}>
<span aria-hidden="true" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: SANS, fontWeight: "400", fontSize: "64px", letterSpacing: "-0.04em", background: m.ink ? "var(--ink)" : "var(--mist)", color: m.ink ? "var(--bg)" : "var(--ink)" }}>{m.i}{m.photo && <img src={m.photo} alt="" style={photoFill} />}</span>
<span className="phx" aria-hidden="true" style={{ position: "absolute", left: "0", right: "0", bottom: "0", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "linear-gradient(0deg, rgba(0,0,0,0.6), rgba(0,0,0,0))", color: "#FFFFFF", fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase" }}><span>View details</span><span>↻</span></span>
</button>
<div className="glow" style={{ position: "absolute", inset: "0", transform: "rotateY(180deg)", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", background: "var(--ink)", color: "var(--bg)", padding: "22px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "14px", overflow: "hidden" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
<span style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", opacity: "0.6" }}>Contact</span>
<div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}><span style={{ fontFamily: MONO, fontSize: "10px", letterSpacing: "0.06em", textTransform: "uppercase", opacity: "0.55" }}>Email</span><a href={m.mailto} style={{ fontFamily: SANS, fontSize: "15px", color: "var(--bg)", textDecoration: "none", overflowWrap: "anywhere" }}>{m.mail}</a></div>
<div style={{ display: "flex", flexDirection: "column", gap: "4px", minWidth: "0" }}><span style={{ fontFamily: MONO, fontSize: "10px", letterSpacing: "0.06em", textTransform: "uppercase", opacity: "0.55" }}>LinkedIn</span><a href={m.li} style={{ fontFamily: SANS, fontSize: "15px", color: "var(--bg)", textDecoration: "none", overflowWrap: "anywhere" }}>{m.liShort} ↗</a></div>
<div style={{ display: "flex", flexDirection: "column", gap: "4px" }}><span style={{ fontFamily: MONO, fontSize: "10px", letterSpacing: "0.06em", textTransform: "uppercase", opacity: "0.55" }}>Course</span><span style={{ fontFamily: SANS, fontSize: "15px" }}>B.Tech · Govt. Model Engineering College</span></div>
</div>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
<a href={m.mailto} style={{ display: "inline-flex", alignItems: "center", height: "38px", padding: "0 14px", background: "var(--bg)", color: "var(--ink)", fontFamily: SANS, fontSize: "14px", textDecoration: "none" }}>Email</a>
<a href={m.li} style={{ display: "inline-flex", alignItems: "center", height: "38px", padding: "0 14px", boxShadow: "inset 0 0 0 1px var(--bg)", color: "var(--bg)", fontFamily: SANS, fontSize: "14px", textDecoration: "none" }}>LinkedIn</a>
<button type="button" onClick={m.toggle} aria-label={`Back to photo of ${m.n}`} style={{ marginLeft: "auto", height: "38px", padding: "0 4px", border: "0", background: "transparent", color: "var(--bg)", opacity: "0.7", cursor: "pointer", fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase" }}>↻ Back</button>
</div>
</div>
</div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
<h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "20px", letterSpacing: "-0.025em", color: "var(--ink)" }}>{m.n}</h3>
<span style={{ fontFamily: SANS, fontSize: "15px", color: "var(--muted)" }}>{m.r}</span>
</div>
</article>
</Fragment>))}
</div>
</div>
</section>

    </Shell>
  );
}
