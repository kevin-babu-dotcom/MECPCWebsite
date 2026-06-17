import { Snapshot, PaginatedResponse } from '../types';

// Snapshots empty by default (as per requirements)
const mockSnapshots: Snapshot[] = [];

interface FetchParams {
  page?: number;
  pageSize?: number;
  search?: string;
}

export async function fetchSnapshots({
  page = 1,
  pageSize = 12,
  search = '',
}: FetchParams = {}): Promise<PaginatedResponse<Snapshot>> {
  // Simulate quick API network response
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...mockSnapshots];

  if (search.trim() !== '') {
    const query = search.toLowerCase();
    filtered = filtered.filter((s) => s.title.toLowerCase().includes(query));
  }

  const total = filtered.length;
  const startIndex = (page - 1) * pageSize;
  const items = filtered.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(total / pageSize);

  return {
    items,
    total,
    page,
    pageSize,
    totalPages,
  };
}
