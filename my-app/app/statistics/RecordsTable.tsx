'use client';
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { MONO, SANS } from '../components/site/fonts';
import { BTN, BUTTONS, Label } from '../components/site/ui';
import type { RecordRow } from '../api/records/route';

export type RecordTableConfig = { key: string; title: string; unit: string; years: (y: number) => boolean };

// Which summary years belong to which table.
export const RECORD_TABLES: RecordTableConfig[] = [
  { key: 'placement', title: 'Placement Records', unit: 'placements', years: (y) => y <= 2024 },
  { key: 'internship', title: 'Internship Records', unit: 'internship offers', years: (y) => y >= 2025 },
];

// UI column order; the API sends eee before ebe, so rows are read by name.
const BRANCHES = [['cse', 'CSE'], ['ece', 'ECE'], ['ebe', 'EBE'], ['eee', 'EEE'], ['me', 'ME']] as const;
type Branch = (typeof BRANCHES)[number][0];
const VISIBLE = 20;

// One request per year for the whole session; the route handler caches upstream as well.
const rowsCache = new Map<number, Promise<RecordRow[]>>();
function loadYear(year: number) {
  let p = rowsCache.get(year);
  if (!p) {
    p = fetch(`/api/records?year=${year}`).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((d) => d.rows as RecordRow[]);
    p.catch(() => rowsCache.delete(year));
    rowsCache.set(year, p);
  }
  return p;
}

function useYearRows(year: number | null) {
  const [state, setState] = useState<{ year: number; rows: RecordRow[] | null } | null>(null);
  useEffect(() => {
    if (year == null) return;
    let live = true;
    loadYear(year).then(
      (rows) => live && setState({ year, rows }),
      () => live && setState({ year, rows: null }),
    );
    return () => {
      live = false;
    };
  }, [year]);
  if (year == null || state?.year !== year) return { loading: true, rows: null };
  return { loading: false, rows: state.rows };
}

export function useRecordYears() {
  const [years, setYears] = useState<number[] | null>(null);
  useEffect(() => {
    let live = true;
    fetch('/api/records')
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((d) => live && setYears([...(d.years as number[])].sort((a, b) => b - a)))
      .catch(() => live && setYears([]));
    return () => {
      live = false;
    };
  }, []);
  return years;
}

const initials = (name: string) => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const num: CSSProperties = { textAlign: 'center', padding: '12px', fontVariantNumeric: 'tabular-nums' };
const headCell: CSSProperties = { fontFamily: MONO, fontSize: '12px', fontWeight: '400', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)', padding: '20px', borderBottom: '1px solid var(--line)' };
// First column stays put when the table scrolls sideways on narrow screens.
const stick: CSSProperties = { position: 'sticky', left: '0', zIndex: '1' };
const cardBox: CSSProperties ={ background: 'var(--card)', border: '1px solid var(--line)', boxShadow: 'var(--depth)' };

type Props = {
  config: RecordTableConfig;
  allYears: number[] | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function RecordsTable({ config, allYears, open, onOpenChange }: Props) {
  const years = allYears?.filter(config.years) ?? null; // newest first
  const [picked, setPicked] = useState<number | null>(null);
  const year = picked ?? years?.[0] ?? null;
  const [showAll, setShowAll] = useState(false);
  const { loading, rows } = useYearRows(year);

  const totals = BRANCHES.reduce((t, [k]) => ({ ...t, [k]: (rows ?? []).reduce((s, r) => s + r[k], 0) }), {} as Record<Branch, number>);
  const grand = BRANCHES.reduce((s, [k]) => s + totals[k], 0);
  const shown = rows ? (showAll ? rows : rows.slice(0, VISIBLE)) : [];

  const pick = (y: number) => {
    setPicked(y);
    setShowAll(false);
    onOpenChange(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="rt-head" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <Label>Placement cell records</Label>
          <h2 id={`rt-${config.key}`} style={{ margin: '0', fontFamily: SANS, fontSize: 'clamp(34px, 4vw, 56px)', fontWeight: '400', lineHeight: '1.02', letterSpacing: '-0.04em', color: 'var(--ink)' }}>
            {config.title} {year != null && <span style={{ color: 'var(--muted)' }}>{year}</span>}
          </h2>
          <span style={{ fontFamily: SANS, fontSize: '15px', color: 'var(--muted)' }}>
            {loading ? 'Loading records…' : rows ? `${rows.length} companies · ${grand} ${config.unit}` : `0 companies · 0 ${config.unit}`}
          </span>
        </div>
        {years && years.length > 0 && year != null && (
          <YearPicker years={years} year={year} open={open} onOpenChange={onOpenChange} onPick={pick} />
        )}
      </div>

      {loading ? (
        <Skeleton />
      ) : !rows || rows.length === 0 ? (
        <div style={{ ...cardBox, padding: '64px', textAlign: 'center', fontFamily: SANS, fontSize: '16px', color: 'var(--muted)' }}>No records available for {year}.</div>
      ) : (
        <>
          <div style={{ ...cardBox, overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: '760px', borderCollapse: 'collapse', fontFamily: SANS, fontSize: '16px', color: 'var(--ink)' }}>
              <caption className="sr-only">{config.title} {year}, {config.unit} per company by branch</caption>
              <thead>
                <tr>
                  <th scope="col" style={{ ...headCell, ...stick, background: 'var(--card)', textAlign: 'left', paddingLeft: '28px' }}>Company Name</th>
                  {BRANCHES.map(([k, label]) => <th key={k} scope="col" style={{ ...headCell, textAlign: 'center', width: '92px' }}>{label}</th>)}
                  <th scope="col" style={{ ...headCell, textAlign: 'center', width: '100px', color: 'var(--ink)', paddingRight: '28px' }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((r, i) => {
                  const total = BRANCHES.reduce((s, [k]) => s + r[k], 0);
                  return (
                    <tr key={`${r.name}-${i}`} className="rt-row" style={{ borderTop: i ? '1px solid var(--line)' : undefined }}>
                      <th scope="row" className="rt-stick" style={{ ...stick, padding: '12px 16px 12px 28px', fontWeight: '400', textAlign: 'left' }}><Company row={r} /></th>
                      {BRANCHES.map(([k]) => <td key={k} style={{ ...num, color: r[k] === 0 ? 'var(--zero)' : 'var(--ink2)' }}>{r[k]}</td>)}
                      <td style={{ ...num, fontWeight: '500', paddingRight: '28px', color: total === 0 ? 'var(--zero)' : 'var(--ink)' }}>{total}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr style={{ background: 'var(--ink)', color: 'var(--bg)' }}>
                  <th scope="row" style={{ ...stick, background: 'var(--ink)', fontFamily: MONO, fontSize: '12px', fontWeight: '400', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '22px 16px 22px 28px', textAlign: 'left' }}>Total metrics summary</th>
                  {BRANCHES.map(([k]) => <td key={k} style={{ textAlign: 'center', padding: '22px 12px', fontSize: '18px', fontVariantNumeric: 'tabular-nums' }}>{totals[k]}</td>)}
                  <td style={{ textAlign: 'center', padding: '22px 28px 22px 12px', fontSize: '22px', fontWeight: '500', letterSpacing: '-0.02em', fontVariantNumeric: 'tabular-nums' }}>{grand}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          {rows.length > VISIBLE && (
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button type="button" onClick={() => setShowAll(!showAll)} className={BUTTONS.outline.className} style={{ ...BTN, ...BUTTONS.outline.style }}>
                {showAll ? 'Show fewer' : `Show all ${rows.length} companies`}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function Company({ row }: { row: RecordRow }) {
  const [failed, setFailed] = useState(false);
  const body = (
    <>
      <span style={{ flex: 'none', width: '48px', height: '48px', boxSizing: 'border-box', background: 'var(--logo)', border: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        {row.logo && !failed ? (
          <img
            src={row.logo}
            alt=""
            onError={() => setFailed(true)}
            // Brandfetch answers unknown domains with a blank 40x40 image; show initials instead
            onLoad={(e) => /brandfetch\.io/.test(row.logo!) && e.currentTarget.naturalWidth === 40 && e.currentTarget.naturalHeight === 40 && setFailed(true)}
            style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px', boxSizing: 'border-box', display: 'block' }} />
        ) : (
          <span aria-hidden="true" style={{ fontFamily: MONO, fontSize: '14px', color: 'var(--logofg)' }}>{initials(row.name)}</span>
        )}
      </span>
      <span className="rt-name" style={{ fontSize: '17px', fontWeight: '500', letterSpacing: '-0.01em', color: 'var(--ink)' }}>{row.name}</span>
      {row.website && <span className="rt-ext" aria-hidden="true" style={{ fontSize: '13px', color: 'var(--muted)' }}>↗</span>}
    </>
  );
  const style: CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: '16px', color: 'var(--ink)', textDecoration: 'none' };
  return row.website ? (
    <a href={row.website} target="_blank" rel="noopener noreferrer" className="rt-co" style={style}>{body}</a>
  ) : (
    <span style={style}>{body}</span>
  );
}

function Skeleton() {
  return (
    <div aria-busy="true" aria-label="Loading records" style={cardBox}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 28px', borderTop: i ? '1px solid var(--line)' : undefined }}>
          <span style={{ width: '44px', height: '44px', background: 'var(--mist)' }} />
          <span style={{ width: `${32 + ((i * 17) % 24)}%`, height: '14px', background: 'var(--mist)' }} />
          <span style={{ marginLeft: 'auto', width: '38%', height: '14px', background: 'var(--mist)' }} />
        </div>
      ))}
    </div>
  );
}

function YearPicker({ years, year, open, onOpenChange, onPick }: { years: number[]; year: number; open: boolean; onOpenChange: (o: boolean) => void; onPick: (y: number) => void }) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const opts = useRef<(HTMLButtonElement | null)[]>([]);
  const close = useRef(onOpenChange);
  useEffect(() => {
    close.current = onOpenChange;
  });
  const selectedIndex = Math.max(0, years.indexOf(year));

  // focus the selected year on open; close on outside click
  useEffect(() => {
    if (!open) return;
    opts.current[selectedIndex]?.focus();
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) close.current(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, selectedIndex]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onOpenChange(false);
      trigger.current?.focus();
      return;
    }
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 4, ArrowUp: -4 }[e.key];
    if (!step) return;
    e.preventDefault();
    const at = opts.current.findIndex((b) => b === document.activeElement);
    const next = Math.min(years.length - 1, Math.max(0, (at < 0 ? 0 : at) + step));
    opts.current[next]?.focus();
  };

  return (
    <div ref={root} className="rt-pick" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} onKeyDown={onKey}>
      <span style={{ fontFamily: MONO, fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--muted)' }}>Academic year</span>
      <div style={{ position: 'relative' }}>
        <button
          ref={trigger}
          type="button"
          className="rt-trigger"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-label={`Academic year: ${year}`}
          onClick={() => onOpenChange(!open)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', height: '48px', minWidth: '200px', padding: '0 18px', border: '1px solid var(--line)', borderRadius: '0', background: 'var(--card)', boxShadow: 'var(--depth)', fontFamily: SANS, fontSize: '16px', color: 'var(--ink)', cursor: 'pointer', fontVariantNumeric: 'tabular-nums' }}
        >
          <span>{year}</span>
          <span className="rt-chev" aria-hidden="true" style={{ color: 'var(--muted)', lineHeight: '1' }}>⌄</span>
        </button>
        {open && (
          <div role="listbox" aria-label="Academic year" className="rt-panel" style={{ position: 'absolute', right: '0', top: '56px', zIndex: '30', width: '296px', padding: '8px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', background: 'var(--card)', border: '1px solid var(--line)', boxShadow: 'var(--depth), 0 24px 60px var(--shadow)' }}>
            {years.map((y, i) => (
              <button
                key={y}
                ref={(el) => { opts.current[i] = el; }}
                type="button"
                role="option"
                aria-selected={y === year}
                className="rt-opt"
                onClick={() => onPick(y)}
                style={{ height: '40px', border: '0', borderRadius: '0', cursor: 'pointer', fontFamily: SANS, fontSize: '15px', fontVariantNumeric: 'tabular-nums', ...(y === year ? { background: 'var(--ink)', color: 'var(--bg)' } : { background: 'transparent', color: 'var(--ink)' }) }}
              >
                {y}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
