import { Snapshot, PaginatedResponse } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

interface FetchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  isFeatured?: boolean;
}

export async function fetchSnapshots({
  page = 1,
  pageSize = 12,
  search = '',
  isFeatured,
}: FetchParams = {}): Promise<PaginatedResponse<Snapshot>> {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (search.trim() !== '') params.set('search', search);
  if (isFeatured !== undefined) params.set('isFeatured', String(isFeatured));

  const res = await fetch(`${API_URL}/snapshots/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch snapshots: ${res.status}`);
  }
  return res.json();
}
