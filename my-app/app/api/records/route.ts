// Company-level placement records, proxied from the placement backend and cached on the server.
//   GET /api/records            -> { years: number[] }           (from /placement-statistics/summary/)
//   GET /api/records?year=2024  -> { year, rows: RecordRow[] }   (every page of /placement-statistics/)
import type { NextRequest } from 'next/server';

const API = process.env.RECORDS_API_URL || 'https://pc-backend.mec.ac.in/api';
const REVALIDATE = 3600;

type ApiCompany = { name: string; website?: string | null; logo?: string | null; logo_url?: string | null; manual_logo?: string | null };
type ApiItem = { company: ApiCompany; cse: number; ece: number; eee: number; ebe: number; me: number };
type ApiPage = { items: ApiItem[]; total: number; page: number; pageSize: number; totalPages: number };

export type RecordRow = { name: string; website: string | null; logo: string | null; cse: number; ece: number; ebe: number; eee: number; me: number };

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API}${path}`, { next: { revalidate: REVALIDATE } });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

// pageSize is capped at 100 and some years (2018, 2021) run past one page, so walk them all.
async function allRows(year: number): Promise<RecordRow[]> {
  const items: ApiItem[] = [];
  let page = 1, totalPages = 1;
  do {
    const data = await get<ApiPage>(`/placement-statistics/?year=${year}&page=${page}&pageSize=100`);
    items.push(...data.items);
    totalPages = data.totalPages;
    page += 1;
  } while (page <= totalPages);
  // backend row order is kept as-is; branches are mapped by name, not position
  return items.map(({ company: c, cse, ece, ebe, eee, me }) => ({
    name: c.name,
    website: c.website || null,
    logo: c.manual_logo || c.logo || c.logo_url || null,
    cse, ece, ebe, eee, me,
  }));
}

export async function GET(req: NextRequest) {
  const year = Number(req.nextUrl.searchParams.get('year'));
  try {
    if (!year) {
      const summary = await get<{ year: number }[]>('/placement-statistics/summary/');
      return Response.json({ years: summary.map((s) => s.year) });
    }
    return Response.json({ year, rows: await allRows(year) });
  } catch {
    return Response.json({ error: 'upstream unavailable' }, { status: 502 });
  }
}
