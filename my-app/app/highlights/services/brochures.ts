import { PlacementBrochure, PaginatedResponse } from '../types';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

interface FetchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  isFeatured?: boolean;
}

export async function fetchBrochures({
  page = 1,
  pageSize = 12,
  search = '',
  isFeatured,
}: FetchParams = {}): Promise<PaginatedResponse<PlacementBrochure>> {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (search.trim() !== '') params.set('search', search);
  if (isFeatured !== undefined) params.set('isFeatured', String(isFeatured));

  const res = await fetch(`${API_URL}/placement-brochures/?${params.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch brochures: ${res.status}`);
  }
  return res.json();
}

// Backend auto-generates thumbnails server-side on PDF upload, so the client-side
// canvas-rendered fallback (see ThumbnailRenderer) is only ever a display cache, never persisted.
export async function saveBrochureThumbnail(_id: string, _thumbnailUrl: string): Promise<void> {
  return;
}
