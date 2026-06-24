import { PaginatedResponse } from '@/app/highlights/types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export interface Company {
  id: number;
  name: string;
  website?: string;
  logo_url?: string;
  manual_logo?: string;
  logo_source: 'AUTO' | 'MANUAL';
  core: 'CSE' | 'ECE' | 'EEE' | 'EBE' | 'ME';
  logo?: string; // Computed by Django serializer get_logo
}

/**
 * Fetches all companies from the backend, handling pagination automatically.
 */
export async function fetchAllCompanies(): Promise<Company[]> {
  let allCompanies: Company[] = [];
  let page = 1;
  const pageSize = 100; // request max page size
  let hasMore = true;

  while (hasMore) {
    const res = await fetch(`${API_URL}/companies/?page=${page}&pageSize=${pageSize}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch companies: ${res.status}`);
    }
    const data: PaginatedResponse<Company> = await res.json();
    allCompanies = [...allCompanies, ...data.items];

    if (allCompanies.length >= data.total || data.items.length === 0) {
      hasMore = false;
    } else {
      page += 1;
    }
  }

  return allCompanies;
}
