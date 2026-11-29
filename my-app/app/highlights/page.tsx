'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from 'react';
import type { CSSProperties } from 'react';
import Shell from '../components/site/Shell';
import PhotoBand from '../components/site/PhotoBand';
import { MONO, SANS } from '../components/site/fonts';
import { Label } from '../components/site/ui';
import { usePdfThumb } from './usePdfThumb';
import Viewer, { ActionButton } from './Viewer';
import type { ViewItem } from './Viewer';
import { fetchBrochures } from './services/brochures';
import { fetchNewsletters } from './services/newsletters';
import { fetchSnapshots } from './services/snapshots';
import type { MecianIssue, PlacementBrochure, Snapshot } from './types';
import fallback from './highlightsFallback.json';

type Tab = 'B' | 'M' | 'S';
type CoverText = { tag: string; sub: string; lines: string[] };
type Action = { label: string; href: string };
// `full`: full-size image for the viewer when `thumb` is only a preview
type Featured = { cover: CoverText; label: string; title: string; desc: string; actions: Action[]; thumb?: string; pdf?: string; full?: string };
type Item = { cover: CoverText; meta: string; title: string; links: Action[]; thumb?: string; pdf?: string; full?: string };
type Section = { heading: string; featured: Featured | null; items: Item[] };

const TABS: [Tab, string][] = [['B', 'Placement brochures'], ['M', 'The MECian'], ['S', 'Snapshots']];

// The archive as it stood on the live site, with same-origin copies from /public for the covers
// (`pdf` renders page 1, `thumb` is an image); replaced tab by tab once the backend answers.
const FALLBACK = fallback as unknown as Record<Tab, Section>;
const DESC = { B: FALLBACK.B.featured!.desc, M: FALLBACK.M.featured!.desc, S: FALLBACK.S.featured!.desc };

const batchOf = (b: PlacementBrochure) => (b.year.match(/\d{4}(?!.*\d{4})/) ?? [b.title.match(/\d{4}/)?.[0] ?? ''])[0];
const seasonOf = (s: Snapshot) => s.title.match(/(Mid|End|Start)\s+Season/i)?.[0] ?? s.date;
const yearOf = (s: Snapshot) => s.title.match(/\d{4}/)?.[0] ?? s.date.match(/\d{4}/)?.[0] ?? '';

function brochures(featured: PlacementBrochure | undefined, list: PlacementBrochure[]): Section {
  const cover = (b: PlacementBrochure, big: boolean): CoverText => ({ tag: `Batch ${batchOf(b)}`, sub: 'Govt. Model Engineering College', lines: big ? ['Placement', 'Brochure', batchOf(b)] : ['Brochure', batchOf(b)] });
  return {
    heading: FALLBACK.B.heading,
    featured: featured ? { cover: cover(featured, true), label: `Featured · Batch ${batchOf(featured)}`, title: featured.title, desc: DESC.B, actions: [{ label: 'Download PDF ↓', href: featured.pdfUrl }, { label: 'Plan a drive', href: '/contact' }], thumb: featured.thumbnailUrl ?? undefined, pdf: featured.pdfUrl } : null,
    items: list.map((b) => ({ cover: cover(b, false), meta: `Batch ${batchOf(b)}`, title: b.title, links: [{ label: 'Download ↓', href: b.pdfUrl }], thumb: b.thumbnailUrl ?? undefined, pdf: b.pdfUrl })),
  };
}

function mecians(featured: MecianIssue | undefined, list: MecianIssue[]): Section {
  const cover = (m: MecianIssue): CoverText => ({ tag: 'Newsletter', sub: m.date, lines: ['The', 'MECian'] });
  return {
    heading: FALLBACK.M.heading,
    featured: featured ? { cover: cover(featured), label: `Latest issue · ${featured.date}`, title: featured.title, desc: DESC.M, actions: [{ label: 'Read this issue ↓', href: featured.pdfUrl }], thumb: featured.thumbnailUrl ?? undefined, pdf: featured.pdfUrl } : null,
    items: list.map((m) => ({ cover: cover(m), meta: m.date, title: m.title, links: [{ label: 'View edition ↓', href: m.pdfUrl }], thumb: m.thumbnailUrl ?? undefined, pdf: m.pdfUrl })),
  };
}

function snapshots(featured: Snapshot | undefined, list: Snapshot[]): Section {
  const cover = (s: Snapshot): CoverText => ({ tag: 'Placement snapshot', sub: seasonOf(s), lines: ['Snapshot', yearOf(s)] });
  const links = (s: Snapshot, dl: string): Action[] => [...(s.linkedinUrl ? [{ label: 'LinkedIn ↗', href: s.linkedinUrl }] : []), { label: dl, href: s.imageUrl }];
  return {
    heading: FALLBACK.S.heading,
    featured: featured ? { cover: cover(featured), label: `Featured snapshot · ${featured.date}`, title: featured.title, desc: DESC.S, actions: links(featured, 'Download').map((a) => (a.label === 'LinkedIn ↗' ? { ...a, label: 'View on LinkedIn ↗' } : a)), thumb: featured.thumbnailUrl || featured.imageUrl, full: featured.imageUrl } : null,
    items: list.map((s) => ({ cover: cover(s), meta: s.date, title: s.title, links: links(s, 'Download ↓'), thumb: s.thumbnailUrl || s.imageUrl, full: s.imageUrl })),
  };
}

function useSections() {
  const [sections, setSections] = useState<Record<Tab, Section>>(FALLBACK);
  useEffect(() => {
    let live = true;
    const put = (k: Tab, s: Section) => live && (s.featured || s.items.length) && setSections((prev) => ({ ...prev, [k]: s }));
    Promise.all([fetchBrochures({ pageSize: 1, isFeatured: true }), fetchBrochures({ pageSize: 100, isFeatured: false })])
      .then(([f, l]) => put('B', brochures(f.items[0], l.items))).catch(() => {});
    Promise.all([fetchNewsletters({ pageSize: 1, isFeatured: true }), fetchNewsletters({ pageSize: 100, isFeatured: false })])
      .then(([f, l]) => put('M', mecians(f.items[0], l.items))).catch(() => {});
    Promise.all([fetchSnapshots({ pageSize: 1, isFeatured: true }), fetchSnapshots({ pageSize: 100, isFeatured: false })])
      .then(([f, l]) => put('S', snapshots(f.items[0], l.items))).catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return sections;
}

// `wide`: landscape box with the whole image letterboxed inside it (nothing cropped).
function Cover({ c, big, wide, thumb, pdf }: { c: CoverText; big?: boolean; wide?: boolean; thumb?: string; pdf?: string }) {
  const src = usePdfThumb(pdf, thumb);
  const [failed, setFailed] = useState<string | null>(null);
  return (
    <div aria-hidden="true" style={{ position: "relative", aspectRatio: wide ? "4 / 3" : "3 / 4", background: "var(--ink)", color: "var(--bg)", padding: big ? "28px" : "16px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between", overflow: "hidden" }}>
      <span style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: MONO, fontSize: big ? "12px" : "11px", letterSpacing: "0.06em", textTransform: "uppercase", opacity: "0.7" }}><span style={{ width: "7px", height: "7px", background: "var(--red)" }}></span>{c.tag}</span>
      <span style={{ display: "flex", flexDirection: "column", gap: "8px" }}><span style={{ fontFamily: SANS, fontSize: big ? "19px" : "11px", letterSpacing: "-0.01em", opacity: "0.75" }}>{c.sub}</span>
        <span style={{ fontFamily: SANS, fontSize: big ? "52px" : "30px", lineHeight: "0.95", letterSpacing: "-0.05em" }}>{c.lines.map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}</span></span>
      {src && failed !== src && <img src={src} alt="" onError={() => setFailed(src)} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: wide ? "contain" : "cover", display: "block", ...(wide ? { background: "var(--mist)" } : null) }} />}
    </div>
  );
}

// transparent hit area laid over a card or cover that opens the viewer
const openBtn: CSSProperties = { position: 'absolute', inset: '0', zIndex: '1', width: '100%', height: '100%', padding: '0', border: '0', borderRadius: '0', background: 'transparent', cursor: 'zoom-in' };

const tabStyle =(selected: boolean): CSSProperties => ({
  flex: 'none', height: '52px', padding: '0', border: '0', borderRadius: '0', background: 'transparent', cursor: 'pointer',
  whiteSpace: 'nowrap', fontFamily: SANS, fontSize: '16px',
  ...(selected ? { color: 'var(--ink)', boxShadow: 'inset 0 -2px 0 var(--red)' } : { color: 'var(--dim)' }),
});

export default function Highlights() {
  const [tab, setTab] = useState<Tab>('B');
  const sections = useSections();
  const sec = sections[tab];
  const f = sec.featured;
  const [view, setView] = useState<{ item: ViewItem; cover: CoverText; wide: boolean } | null>(null);
  const tabName = TABS.find(([k]) => k === tab)![1];

  return (
    <Shell>
      <PhotoBand id="hlt" label={<>Placement Cell archive</>} title={<>Highlights &amp; Publications</>} lede={<>Official placement brochures, issues of The MECian newsletter and snapshots of each placement season at Govt. Model Engineering College.</>} />
      <section aria-label="Publications" style={{ padding: "72px clamp(20px, 5vw, 80px) 112px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div role="tablist" aria-label="Publication type" style={{ display: "flex", gap: "32px", overflowX: "auto", borderBottom: "1px solid var(--line)" }}>
            {TABS.map(([k, label]) => (
              <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} style={tabStyle(tab === k)}>{label}</button>
            ))}
          </div>
          <div key={tab} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {f && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(300px, 100%), 1fr))", gap: "40px", alignItems: "center", padding: "clamp(24px, 4vw, 48px)", background: "var(--mist)" }} className="depth">
                <div style={{ position: "relative", maxWidth: tab === 'M' ? "480px" : "360px", width: "100%" }}>
                  <Cover c={f.cover} big wide={tab === 'M'} thumb={f.thumb} pdf={f.pdf} />
                  <button type="button" className="hv-open" aria-label={`View ${f.title}`} onClick={() => setView({ item: { label: f.label, title: f.title, meta: tabName, desc: f.desc, thumb: f.thumb, pdf: f.pdf, full: f.full, actions: f.actions }, cover: f.cover, wide: tab === 'M' })} style={openBtn} />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <Label>{f.label}</Label>
                  <h2 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "clamp(34px, 3.8vw, 56px)", lineHeight: "1", letterSpacing: "-0.045em", color: "var(--ink)" }}>{f.title}</h2>
                  <p style={{ margin: "0", maxWidth: "520px", fontFamily: SANS, fontSize: "17px", lineHeight: "1.6", color: "var(--muted)" }}>{f.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {f.actions.map((a, i) => <ActionButton key={a.href + i} a={a} variant={i === 0 ? 'primary' : 'outline'} />)}
                  </div>
                </div>
              </div>
            )}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "16px", paddingBottom: "14px", borderBottom: "1px solid var(--line)" }}><h2 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "28px", letterSpacing: "-0.03em", color: "var(--ink)" }}>{sec.heading}</h2><span style={{ fontFamily: MONO, fontSize: "12px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>{sec.items.length} items</span></div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(200px, 100%), 1fr))", gap: "12px" }}>
                {sec.items.map((it, i) => (
                  <article key={it.title + i} className="card" style={{ position: "relative", background: "var(--card)", display: "flex", flexDirection: "column", gap: "14px", padding: "14px", border: "1px solid var(--line)" }}>
                    {/* whole card opens the viewer; the links below sit above this layer */}
                    <button type="button" className="hv-open" aria-label={`View ${it.title}`} onClick={() => setView({ item: { label: tabName, title: it.title, meta: it.meta, thumb: it.thumb, pdf: it.pdf, full: it.full, actions: it.links }, cover: it.cover, wide: tab === 'M' })} style={openBtn} />
                    <Cover c={it.cover} wide={tab === 'M'} thumb={it.thumb} pdf={it.pdf} />
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "4px 4px 0" }}><span style={{ fontFamily: MONO, fontSize: "11px", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--muted)" }}>{it.meta}</span>
                      <h3 style={{ margin: "0", fontFamily: SANS, fontWeight: "400", fontSize: "18px", letterSpacing: "-0.02em", color: "var(--ink)" }}>{it.title}</h3></div>
                    <div style={{ position: "relative", zIndex: "2", display: "flex", gap: "18px", padding: "2px 4px 4px", fontFamily: SANS, fontSize: "14px" }}>
                      {it.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="tl" style={{ color: "var(--ink)" }}>{l.label}</a>)}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      {view && <Viewer item={view.item} onClose={() => setView(null)} placeholder={<Cover c={view.cover} big wide={view.wide} thumb={view.item.thumb} pdf={view.item.pdf} />} />}
    </Shell>
  );
}
