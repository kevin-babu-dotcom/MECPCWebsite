'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import Shell from '../components/site/Shell';
import PhotoBand from '../components/site/PhotoBand';
import { MONO, SANS } from '../components/site/fonts';
import { BTN, Label } from '../components/site/ui';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  const sent = status === 'sent';
  const notSent = !sent;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(`${API_URL}/contact/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error(res.status === 429 ? 'Too many messages sent. Please try again in a minute.' : 'Failed to send message. Please try again.');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
      setStatus('error');
    }
  };
  const reset = () => setStatus('idle');

  return (
    <Shell>
<PhotoBand id="ct" label={<>Placement Cell partnerships</>} title={<>Get in Touch</>} lede={<>Connect with the Placement Cell of Govt. Model Engineering College for recruitment drives, hackathons and long-term industry collaborations.</>} />
<section aria-label="Contact" style={{ padding: "80px clamp(20px, 5vw, 80px) 112px" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "40px", alignItems: "stretch" }}>
<div style={{ flex: "1.5 1 520px", minWidth: "0" }}>
<Label>Official inquiry</Label>
<h2 style={{ margin: "18px 0 0", fontFamily: SANS, fontWeight: "400", fontSize: "clamp(30px, 3vw, 42px)", color: "var(--ink)" }}>Send a message</h2>
<p style={{ margin: "12px 0 0", fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--muted)" }}>Are you an industry partner looking to recruit? Send us an official inquiry.</p>
{(notSent) && (<>
<form onSubmit={onSubmit} style={{ marginTop: "40px", display: "flex", flexDirection: "column", gap: "28px" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "28px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}><label htmlFor="name" style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>Full name</label><input id="name" name="name" type="text" placeholder="Your name" autoComplete="name" required style={{ height: "52px", padding: "0 16px", borderRadius: "0", border: "0", borderBottom: "1px solid var(--strong)", background: "var(--mist)", fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--ink)", boxSizing: "border-box", width: "100%" }} /></div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}><label htmlFor="email" style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>Corporate email</label><input id="email" name="email" type="email" placeholder="name@company.com" autoComplete="email" required style={{ height: "52px", padding: "0 16px", borderRadius: "0", border: "0", borderBottom: "1px solid var(--strong)", background: "var(--mist)", fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--ink)", boxSizing: "border-box", width: "100%" }} /></div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}><label htmlFor="phone" style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>Phone number</label><input id="phone" name="phone" type="tel" placeholder="+91" autoComplete="tel" required style={{ height: "52px", padding: "0 16px", borderRadius: "0", border: "0", borderBottom: "1px solid var(--strong)", background: "var(--mist)", fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--ink)", boxSizing: "border-box", width: "100%" }} /></div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", minWidth: "0" }}><label htmlFor="subject" style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>Subject</label>
<select id="subject" name="subject" required style={{ height: "52px", padding: "0 16px", borderRadius: "0", border: "0", borderBottom: "1px solid var(--strong)", background: "var(--mist)", fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--ink)", boxSizing: "border-box", width: "100%" }}><option value="">Select a subject</option><option>Placement Inquiry</option><option>Recruitment Partnership</option><option>Event Request</option><option>Other</option></select></div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px" }}><label htmlFor="message" style={{ fontFamily: MONO, fontSize: "12px", fontWeight: "400", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink)" }}>Message</label>
<textarea id="message" name="message" rows={5} required placeholder="Roles, eligibility, timelines and the drive format you have in mind" style={{ padding: "16px", borderRadius: "0", border: "0", borderBottom: "1px solid var(--strong)", background: "var(--mist)", fontFamily: SANS, fontSize: "17px", fontWeight: "400", lineHeight: "1.55", color: "var(--ink)", resize: "vertical" }}></textarea></div>
<div><button type="submit" disabled={status === "sending"} className="bi" style={{ ...BTN, background: "var(--ink)", color: "var(--bg)" }}>{status === "sending" ? "Sending…" : "Send engagement inquiry"}</button>{status === "error" && <p role="alert" style={{ margin: "14px 0 0", fontFamily: SANS, fontSize: "15px", color: "var(--red)" }}>{error}</p>}</div>
</form>
</>)}
{(sent) && (<>
<div role="status" style={{ marginTop: "40px", padding: "36px 0", borderTop: "1px solid var(--ink)", borderBottom: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ fontFamily: SANS, fontSize: "28px", fontWeight: "400", color: "var(--ink)" }}>Thank you. Your inquiry has been received.</span>
<span style={{ fontFamily: SANS, fontSize: "17px", fontWeight: "400", color: "var(--muted)" }}>The Placement Cell will respond from pc@mec.ac.in.</span>
<div style={{ paddingTop: "8px" }}><button type="button" onClick={reset} className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>Send another inquiry</button></div>
</div>
</>)}
</div>
<aside style={{ flex: "1 1 360px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
<div className="glow" style={{ padding: "40px 36px 16px", background: "var(--mist)", border: "1px solid var(--line)" }}>
<Label>Contact matrix</Label>
<div style={{ marginTop: "20px" }}><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "12px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--dim)" }}>Training and Placement Officer</span>
<span style={{ fontFamily: SANS, fontSize: "22px", fontWeight: "400", color: "var(--ink)" }}>Ms. Aparnadevi P S</span>
<a href="mailto:pc@mec.ac.in" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)", overflowWrap: "anywhere", paddingTop: "4px" }}>pc@mec.ac.in</a>
<a href="tel:+919447249042" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)" }}>+91 94472 49042</a>
</div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "12px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--dim)" }}>Placement Chairperson</span>
<span style={{ fontFamily: SANS, fontSize: "22px", fontWeight: "400", color: "var(--ink)" }}>Krishnaprasad S</span>
<a href="mailto:krishnaprasads@mec.ac.in" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)", overflowWrap: "anywhere", paddingTop: "4px" }}>krishnaprasads@mec.ac.in</a>
<a href="tel:+917025318654" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)" }}>+91 70253 18654</a>
</div><div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "24px 0", borderTop: "1px solid var(--line)" }}>
<span style={{ fontFamily: SANS, fontSize: "12px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--dim)" }}>Placement Vice Chairperson</span>
<span style={{ fontFamily: SANS, fontSize: "22px", fontWeight: "400", color: "var(--ink)" }}>Sanganidhi Santhosh</span>
<a href="mailto:sanganidhisanthosh@mec.ac.in" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)", overflowWrap: "anywhere", paddingTop: "4px" }}>sanganidhisanthosh@mec.ac.in</a>
<a href="tel:+919447761107" className="tl" style={{ fontFamily: SANS, fontSize: "15px", fontWeight: "400", color: "var(--ink2)" }}>+91 94477 61107</a>
</div></div>
</div>
<div className="glow" style={{ padding: "32px 36px", background: "var(--mist)", border: "1px solid var(--line)", display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ fontFamily: SANS, fontSize: "12px", fontWeight: "500", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--red)" }}>Campus</span>
<span style={{ fontFamily: SANS, fontSize: "20px", fontWeight: "400", lineHeight: "1.45", color: "var(--ink)" }}>Govt. Model Engineering College<br />Thrikkakara, Kochi, Kerala 682021</span>
<div style={{ paddingTop: "6px" }}><a target="_blank" rel="noopener noreferrer" href={"https://www.google.com/maps/search/?api=1&query=Model+Engineering+College+Thrikkakara"} className="bo" style={{ ...BTN, background: "transparent", color: "var(--ink)", boxShadow: "inset 0 0 0 1px var(--ink)" }}>Open in Google Maps</a></div>
</div>
</aside>
</div>
</section>

    </Shell>
  );
}
