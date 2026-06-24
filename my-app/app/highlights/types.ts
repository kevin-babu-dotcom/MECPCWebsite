export interface Publication {
  id: string;
  title: string;
  thumbnailUrl?: string | null;
  createdAt: string;
}

export interface PlacementBrochure extends Publication {
  year: string; // e.g., "2026-2027"
  pdfUrl: string;
  isFeatured: boolean;
}

export interface MecianIssue extends Publication {
  date: string; // e.g., "May 2026"
  pdfUrl: string;
  isFeatured: boolean;
}

export interface Snapshot extends Publication {
  imageUrl: string;
  date: string;
  isFeatured: boolean;
  linkedinUrl?: string | null;
}

// API Response Wrappers for Pagination
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
