'use client';
/* eslint-disable @next/next/no-img-element */

import { Fragment } from 'react';
import Link from 'next/link';
import Header from './components/Header';
import Shell from './components/site/Shell';
import { MONO, SANS } from './components/site/fonts';
import { BTN, BUTTONS, SectionHead } from './components/site/ui';
import { useParallax } from './components/site/useParallax';
import { useBrochureUrl } from '@/lib/useBrochureUrl';
import { ROWS as rows, TCOLS as tcols } from './homeData';

export default function Home() {
  const { layer: setLayer, onMove, onLeave } = useParallax();
  const brochureUrl = useBrochureUrl();
  return (
    <Shell>

<section onMouseMove={onMove} onMouseLeave={onLeave} aria-labelledby="hero-title" style={{ position: "relative", overflow: "hidden", background: "var(--bg)", height: "min(100vh, 1000px)", minHeight: "680px", display: "flex", flexDirection: "column", perspective: "1400px" }}>
<div ref={setLayer} style={{ position: "absolute", inset: "-6%", willChange: "transform", transform: "scale(1.06)" }}>
<img src="/images/mec-front-full.jpg" alt="Front view of Govt. Model Engineering College, Thrikkakara: the tiered octagonal entrance block above a fenced lawn" style={{ width: "100%", height: "100%", display: "block", objectFit: "cover", objectPosition: "50% 42%" }} />
</div>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", backdropFilter: "blur(8px) saturate(1.1)", WebkitBackdropFilter: "blur(8px) saturate(1.1)", background: "linear-gradient(180deg, var(--v0) 0%, var(--v1) 40%, var(--v2) 66%, var(--v3) 88%, var(--bg) 100%)" }}></div>
<div aria-hidden="true" style={{ position: "absolute", inset: "0", pointerEvents: "none", background: "radial-gradient(ellipse 60% 55% at 18% 78%, var(--glow), transparent 100%)" }}></div>
<Header variant="home" />
<div style={{ position: "relative", flex: "1 1 auto", width: "100%", maxWidth: "1440px", margin: "0 auto", boxSizing: "border-box", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "40px 64px", padding: "140px clamp(20px, 5vw, 80px) 156px" }}>
<div className="up" style={{ display: "flex", flexDirection: "column", gap: "22px", minWidth: "0" }}>
<p style={{ margin: "0", display: "flex", alignItems: "center", gap: "14px", fontFamily: SANS, fontSize: "clamp(22px, 2.6vw, 38px)", fontWeight: "400", lineHeight: "1.1", letterSpacing: "-0.03em", color: "var(--ink)" }}><span aria-hidden="true" style={{ flex: "none", width: "10px", height: "10px", background: "var(--red)" }}></span>Govt. Model Engineering College</p>
<h1 id="hero-title" style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "clamp(72px, 11vw, 176px)", lineHeight: "0.88", letterSpacing: "-0.055em", color: "var(--ink)" }}>Placement<br />Cell</h1>
<span style={{ fontFamily: MONO, fontSize: "13px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--para)" }}>Thrikkakara, Kochi · Kerala</span>
</div>
<div className="up" style={{ flex: "0 1 420px", display: "flex", flexDirection: "column", gap: "26px", paddingBottom: "10px" }}>
<p style={{ margin: "0", fontFamily: SANS, fontSize: "18px", fontWeight: "400", lineHeight: "1.6", color: "var(--para)" }}>Guided by the institution’s vision of academic excellence and its commitment to innovation, the Placement Cell facilitates meaningful industry engagement and career opportunities.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
<Link href="/contact" className={BUTTONS.red.className} style={{ ...BTN, ...BUTTONS.red.style }}>Recruit from MEC <span aria-hidden="true">→</span></Link>
<Link href="/statistics" className="bo" style={{ ...BTN, color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)", background: "var(--ghost)" }}>Placement statistics</Link>
</div>
</div>
</div>
</section><section aria-labelledby="vm" style={{ position: "relative", zIndex: "2", padding: "0 clamp(20px, 5vw, 80px) 96px" }}>
<div className="glowvm" style={{ maxWidth: "1160px", margin: "-96px auto 0", background: "var(--card)", border: "1px solid var(--line)", boxShadow: "0 30px 90px var(--shadow)", padding: "clamp(36px, 5vw, 72px)" }}>
<SectionHead label={<>Institutional focus</>} id="vm" title={<>Vision and Mission</>} />
<div style={{ marginTop: "48px", display: "flex", flexDirection: "column" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px 48px", padding: "36px 0", borderTop: "1px solid var(--ink)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>(01) Our Vision</span>
<p style={{ gridColumn: "span 2", margin: "0", fontFamily: SANS, fontSize: "clamp(26px, 2.8vw, 38px)", fontWeight: "400", lineHeight: "1.2", letterSpacing: "-0.025em", color: "var(--ink)" }}>Evolve into an academy of excellence to serve the knowledge society.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "16px 48px", padding: "36px 0 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>(02) Our Mission</span>
<ol style={{ gridColumn: "span 2", listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column" }}>
<li style={{ display: "flex", gap: "24px", padding: "0 0 20px", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.55", color: "var(--ink)" }}><span style={{ flex: "none", width: "28px", color: "var(--red)", fontSize: "14px", fontWeight: "400", paddingTop: "4px" }}>01</span>Implement quality education through an effective teaching–learning process.</li>
<li style={{ display: "flex", gap: "24px", padding: "20px 0", borderTop: "1px solid var(--line)", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.55", color: "var(--ink)" }}><span style={{ flex: "none", width: "28px", color: "var(--red)", fontSize: "14px", fontWeight: "400", paddingTop: "4px" }}>02</span>Inculcate a culture of technical innovation and creativity.</li>
<li style={{ display: "flex", gap: "24px", padding: "20px 0 0", borderTop: "1px solid var(--line)", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.55", color: "var(--ink)" }}><span style={{ flex: "none", width: "28px", color: "var(--red)", fontSize: "14px", fontWeight: "400", paddingTop: "4px" }}>03</span>Instil high standards of professional ethics and social values.</li>
</ol>
</div>
</div>
</div>
</section><section aria-labelledby="hire" style={{ padding: "0 clamp(20px, 5vw, 80px) 112px" }}>
<div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
<SectionHead label={<>For recruiters</>} id="hire" title={<>Recruit from MEC in three steps</>} lede={<>Everything a recruiting team needs to plan a drive with Govt. Model Engineering College.</>} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "10px" }}>
<div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "32px", padding: "30px", background: "var(--ink)", minHeight: "260px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", color: "var(--tilesub)" }}>01</span>
<span style={{ fontFamily: SANS, fontSize: "26px", lineHeight: "1.15", letterSpacing: "-0.03em", color: "var(--bg)" }}>Review the 2027 placement brochure</span>
<span style={{ fontFamily: SANS, fontSize: "15px", lineHeight: "1.55", color: "var(--tilesub)" }}>Candidate pools, core engineering courses, lab facilities and the placement schedule.</span></div>
<div><a href={brochureUrl} className="bw" style={{ ...BTN, background: "var(--bg)", color: "var(--ink)" }}>Download brochure <span aria-hidden="true">↓</span></a></div>
</div>
<div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "32px", padding: "30px", background: "var(--mist)", minHeight: "260px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", color: "var(--muted)" }}>02</span>
<span style={{ fontFamily: SANS, fontSize: "26px", lineHeight: "1.15", letterSpacing: "-0.03em", color: "var(--ink)" }}>Send an engagement inquiry</span>
<span style={{ fontFamily: SANS, fontSize: "15px", lineHeight: "1.55", color: "var(--muted)" }}>Tell us the roles, eligibility and timeline for your recruitment drive or internship.</span></div>
<div><Link href="/contact" className="bi" style={{ ...BTN, background: "var(--ink)", color: "var(--bg)" }}>Send inquiry <span aria-hidden="true">→</span></Link></div>
</div>
<div className="glow" style={{ background: "var(--card)", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "32px", padding: "30px", border: "1px solid var(--line)", minHeight: "260px", boxSizing: "border-box" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "14px" }}><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", color: "var(--muted)" }}>03</span>
<span style={{ fontFamily: SANS, fontSize: "26px", lineHeight: "1.15", letterSpacing: "-0.03em", color: "var(--ink)" }}>Speak with the Training &amp; Placement Officer</span>
<span style={{ fontFamily: SANS, fontSize: "15px", lineHeight: "1.55", color: "var(--muted)" }}>Ms. Aparnadevi P S coordinates campus drives for MEC.</span></div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px", fontFamily: SANS, fontSize: "17px" }}><a href="tel:+919447249042" className="tl" style={{ color: "var(--ink)" }}>+91 94472 49042</a><a href="mailto:pc@mec.ac.in" className="tl" style={{ color: "var(--ink)" }}>pc@mec.ac.in</a></div>
</div>
</div>
</div>
</section><section id="recruiters" aria-labelledby="mr" style={{ background: "var(--bg)", padding: "120px 0", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "56px" }}>
<div style={{ padding: "0 clamp(20px, 5vw, 80px)" }}><SectionHead label={<>Our partners</>} id="mr" title={<>Major Recruiters</>} lede={<>Organisations across software, semiconductors, core engineering, healthcare and finance recruit from MEC every year.</>} /></div>
<div className="mq" style={{ display: "flex", flexDirection: "column", gap: "18px", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)", maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }}>
<div style={{ display: "flex", width: "100%", overflow: "hidden" }}>
<div style={{ display: "flex", flex: "none", alignItems: "center", animation: "mqL 90s linear infinite" }}>
{(rows.r0).map((c, c_i) => (<Fragment key={c_i}>
<span className="co" style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: "36px", paddingRight: "36px", fontFamily: SANS, fontSize: "clamp(32px, 3.4vw, 52px)", fontWeight: "400", letterSpacing: "-0.04em", color: "var(--dim)", whiteSpace: "nowrap" }}>{c}<span aria-hidden="true" style={{ width: "8px", height: "8px", background: "var(--red)" }}></span></span>
</Fragment>))}
</div>
</div>
<div style={{ display: "flex", width: "100%", overflow: "hidden" }}>
<div style={{ display: "flex", flex: "none", alignItems: "center", animation: "mqR 100s linear infinite" }}>
{(rows.r1).map((c, c_i) => (<Fragment key={c_i}>
<span className="co" style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: "36px", paddingRight: "36px", fontFamily: SANS, fontSize: "clamp(32px, 3.4vw, 52px)", fontWeight: "400", letterSpacing: "-0.04em", color: "var(--dim)", whiteSpace: "nowrap" }}>{c}<span aria-hidden="true" style={{ width: "8px", height: "8px", background: "var(--red)" }}></span></span>
</Fragment>))}
</div>
</div>
</div>
<div style={{ display: "flex", justifyContent: "center" }}><Link href="/statistics" className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>View placement records <span aria-hidden="true">→</span></Link></div>
</div>
</section><section aria-labelledby="oi" style={{ padding: "112px clamp(20px, 5vw, 80px)" }}>
<div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
<SectionHead label={<>By the numbers</>} id="oi" title={<>Our Impact</>} />
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "10px" }}>
<div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px", minHeight: "230px", padding: "28px", background: "var(--ink)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--tilesub)" }}>Students placed</span>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(52px, 5.4vw, 84px)", fontWeight: "400", lineHeight: "0.9", letterSpacing: "-0.055em", color: "var(--bg)" }}>5000+</span>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px", minHeight: "230px", padding: "28px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Recruiting companies</span>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(52px, 5.4vw, 84px)", fontWeight: "400", lineHeight: "0.9", letterSpacing: "-0.055em", color: "var(--ink)" }}>200+</span>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px", minHeight: "230px", padding: "28px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Highest package</span>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(52px, 5.4vw, 84px)", fontWeight: "400", lineHeight: "0.9", letterSpacing: "-0.055em", color: "var(--ink)" }}>54 LPA</span>
</div><div className="glow" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "40px", minHeight: "230px", padding: "28px", background: "var(--mist)", boxSizing: "border-box" }}>
<span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>Average package</span>
<span className="cnt" style={{ fontFamily: SANS, fontSize: "clamp(52px, 5.4vw, 84px)", fontWeight: "400", lineHeight: "0.9", letterSpacing: "-0.055em", color: "var(--ink)" }}>8 LPA</span>
</div>
</div>
</div>
</section><section aria-labelledby="it" style={{ background: "var(--mist)", borderTop: "1px solid var(--line)", padding: "112px clamp(20px, 5vw, 80px)" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "56px" }}>
<SectionHead label={<>What they say</>} id="it" title={<>Industry Testimonials</>} />
<div className="mq" data-reveal style={{ display: "flex", justifyContent: "center", gap: "16px", height: "560px", overflow: "hidden", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)", maskImage: "linear-gradient(180deg, transparent, #000 14%, #000 86%, transparent)" }}>
<div style={{ flex: "1 1 300px", minWidth: "0", maxWidth: "380px", overflow: "hidden" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "16px", animation: "mqU 46s linear infinite" }}>
{(tcols.c0).map((q, q_i) => (<Fragment key={q_i}>
<figure className="glow" style={{ margin: "0", padding: "30px 28px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "22px" }}>
<span aria-hidden="true" style={{ fontFamily: SANS, fontSize: "44px", lineHeight: "0.6", fontWeight: "400", color: "var(--red)" }}>“</span>
<blockquote style={{ margin: "0", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.5", letterSpacing: "-0.015em", color: "var(--ink)" }}>{q.t}</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink)" }}>{q.c}</span>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "400", color: "var(--muted)" }}>Recruiting partner</span>
</figcaption>
</figure>
</Fragment>))}
</div>
</div>
<div style={{ flex: "1 1 300px", minWidth: "0", maxWidth: "380px", overflow: "hidden" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "16px", animation: "mqD 54s linear infinite" }}>
{(tcols.c1).map((q, q_i) => (<Fragment key={q_i}>
<figure className="glow" style={{ margin: "0", padding: "30px 28px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "22px" }}>
<span aria-hidden="true" style={{ fontFamily: SANS, fontSize: "44px", lineHeight: "0.6", fontWeight: "400", color: "var(--red)" }}>“</span>
<blockquote style={{ margin: "0", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.5", letterSpacing: "-0.015em", color: "var(--ink)" }}>{q.t}</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink)" }}>{q.c}</span>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "400", color: "var(--muted)" }}>Recruiting partner</span>
</figcaption>
</figure>
</Fragment>))}
</div>
</div>
<div style={{ flex: "1 1 300px", minWidth: "0", maxWidth: "380px", overflow: "hidden" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingBottom: "16px", animation: "mqU 60s linear infinite" }}>
{(tcols.c2).map((q, q_i) => (<Fragment key={q_i}>
<figure className="glow" style={{ margin: "0", padding: "30px 28px", background: "var(--card)", display: "flex", flexDirection: "column", gap: "22px" }}>
<span aria-hidden="true" style={{ fontFamily: SANS, fontSize: "44px", lineHeight: "0.6", fontWeight: "400", color: "var(--red)" }}>“</span>
<blockquote style={{ margin: "0", fontFamily: SANS, fontSize: "19px", fontWeight: "400", lineHeight: "1.5", letterSpacing: "-0.015em", color: "var(--ink)" }}>{q.t}</blockquote>
<figcaption style={{ display: "flex", alignItems: "center", gap: "12px", paddingTop: "16px", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--ink)" }}>{q.c}</span>
<span style={{ fontFamily: SANS, fontSize: "13px", fontWeight: "400", color: "var(--muted)" }}>Recruiting partner</span>
</figcaption>
</figure>
</Fragment>))}
</div>
</div>
</div>
</div>
</section>

    </Shell>
  );
}
