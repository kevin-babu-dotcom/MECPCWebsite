const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export type YearlyBranchSummary = {
  year: number;
  cse: number;
  ece: number;
  eee: number;
  ebe: number;
  me: number;
  total: number;
};

export interface CompanyData {
  id: number;
  name: string;
  website?: string;
  logo?: string;
  core: string;
}

export interface PlacementStatItem {
  id: number;
  year: number;
  company: CompanyData;
  cse: number;
  ece: number;
  eee: number;
  ebe: number;
  me: number;
}

export async function fetchPlacementSummary(): Promise<YearlyBranchSummary[]> {
  const res = await fetch(`${API_URL}/placement-statistics/summary/`);
  if (!res.ok) {
    throw new Error(`Failed to fetch placement summary: ${res.status}`);
  }
  return res.json();
}

export async function fetchInternshipSummary(): Promise<YearlyBranchSummary[]> {
  const res = await fetch(`${API_URL}/internship-statistics/summary/`);
  if (!res.ok) {
    throw new Error(`Failed to fetch internship summary: ${res.status}`);
  }
  return res.json();
}

export async function fetchDetailedPlacements(year: number): Promise<PlacementStatItem[]> {
  const res = await fetch(`${API_URL}/placement-statistics/?year=${year}&pageSize=100`);
  if (!res.ok) {
    throw new Error(`Failed to fetch detailed placements: ${res.status}`);
  }
  const data = await res.json();
  return data.items;
}

export async function fetchDetailedInternships(year: number): Promise<PlacementStatItem[]> {
  const res = await fetch(`${API_URL}/internship-statistics/?year=${year}&pageSize=100`);
  if (!res.ok) {
    throw new Error(`Failed to fetch detailed internships: ${res.status}`);
  }
  const data = await res.json();
  return data.items;
}
