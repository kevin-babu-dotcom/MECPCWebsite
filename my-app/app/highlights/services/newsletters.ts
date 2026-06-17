import { MecianIssue, PaginatedResponse } from '../types';

const mockNewsletters: MecianIssue[] = [
  {
    id: 'mecian-latest',
    title: 'The MECian - May, 2026',
    date: 'May 2026',
    pdfUrl: '/newsletters/latest/The MECian - May, 2026.pdf',
    thumbnailUrl: '/logos/aboutmec.png', // Demo cover page
    isFeatured: true,
    createdAt: '2026-05-30T00:00:00Z',
  },
  {
    id: 'mecian-26-may-2026',
    title: 'The MECian - May, 2026',
    date: 'May 2026',
    pdfUrl: '/newsletters/MECian_26/The MECian - May, 2026.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2026-05-25T00:00:00Z',
  },
  {
    id: 'mecian-26-april-2026',
    title: 'The MECian - April, 2026',
    date: 'April 2026',
    pdfUrl: '/newsletters/MECian_26/The MECian -  April, 2026.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2026-04-20T00:00:00Z',
  },
  {
    id: 'mecian-26-feb-2026',
    title: 'The MECian - February, 2026',
    date: 'February 2026',
    pdfUrl: '/newsletters/MECian_26/The MECian - February, 2026.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2026-02-15T00:00:00Z',
  },
  {
    id: 'mecian-26-nov-2025',
    title: 'The MECian - November, 2025',
    date: 'November 2025',
    pdfUrl: '/newsletters/MECian_26/The MECian - November, 2025.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2025-11-10T00:00:00Z',
  },
  {
    id: 'mecian-25-sept-2025',
    title: 'The MECian - September, 2025',
    date: 'September 2025',
    pdfUrl: '/newsletters/MECian_25/The MECian - September, 2025.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2025-09-15T00:00:00Z',
  },
  {
    id: 'mecian-25-july-2025',
    title: 'The MECian - July, 2025',
    date: 'July 2025',
    pdfUrl: '/newsletters/MECian_25/The MECian - July, 2025.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2025-07-20T00:00:00Z',
  },
  {
    id: 'mecian-25-jan-2025',
    title: 'The MECian - January, 2025',
    date: 'January 2025',
    pdfUrl: '/newsletters/MECian_25/The MECian - January, 2025.jpg',
    thumbnailUrl: '/newsletters/MECian_25/The MECian - January, 2025.jpg',
    isFeatured: false,
    createdAt: '2025-01-15T00:00:00Z',
  },
  {
    id: 'mecian-25-oct-2024',
    title: 'The MECian - October 2024',
    date: 'October 2024',
    pdfUrl: '/newsletters/MECian_25/The MECian - October 2024.png',
    thumbnailUrl: '/newsletters/MECian_25/The MECian - October 2024.png',
    isFeatured: false,
    createdAt: '2024-10-10T00:00:00Z',
  },
  {
    id: 'mecian-24-april-2023',
    title: 'The MECian - April, 2023',
    date: 'April 2023',
    pdfUrl: '/newsletters/MECian_24/The MECian - April, 2023.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2023-04-12T00:00:00Z',
  },
  {
    id: 'mecian-24-dec-2022',
    title: 'The MECian - December, 2022',
    date: 'December 2022',
    pdfUrl: '/newsletters/MECian_24/The MECian - December, 2022 (1).pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2022-12-15T00:00:00Z',
  },
  {
    id: 'mecian-24-nov-2022',
    title: 'The MECian - November, 2022',
    date: 'November 2022',
    pdfUrl: '/newsletters/MECian_24/The MECian - November, 2022.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2022-11-10T00:00:00Z',
  },
  {
    id: 'mecian-24-oct-2022',
    title: 'The MECian - October, 2022',
    date: 'October 2022',
    pdfUrl: '/newsletters/MECian_24/The MECian - October, 2022.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2022-10-15T00:00:00Z',
  },
  {
    id: 'mecian-23-july-2022',
    title: 'The MECian - July, 2022',
    date: 'July 2022',
    pdfUrl: '/newsletters/MECian_23/The MECian - July, 2022.png',
    thumbnailUrl: '/newsletters/MECian_23/The MECian - July, 2022.png',
    isFeatured: false,
    createdAt: '2022-07-20T00:00:00Z',
  },
  {
    id: 'mecian-23-april-2022',
    title: 'The MECian - April, 2022',
    date: 'April 2022',
    pdfUrl: '/newsletters/MECian_23/The MECian - April, 2022.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2022-04-10T00:00:00Z',
  },
  {
    id: 'mecian-23-nov-2021',
    title: 'The MECian - November, 2021',
    date: 'November 2021',
    pdfUrl: '/newsletters/MECian_23/The MECian - November, 2021.png',
    thumbnailUrl: '/newsletters/MECian_23/The MECian - November, 2021.png',
    isFeatured: false,
    createdAt: '2021-11-15T00:00:00Z',
  },
  {
    id: 'mecian-22-april-2021',
    title: 'The MECian - April, 2021',
    date: 'April 2021',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - April, 2021.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - April, 2021.png',
    isFeatured: false,
    createdAt: '2021-04-12T00:00:00Z',
  },
  {
    id: 'mecian-22-may-2021',
    title: 'The MECian - May, 2021',
    date: 'May 2021',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - May, 2021.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - May, 2021.png',
    isFeatured: false,
    createdAt: '2021-05-10T00:00:00Z',
  },
  {
    id: 'mecian-22-feb-2021',
    title: 'The MECian - February, 2021',
    date: 'February 2021',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - February, 2021.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - February, 2021.png',
    isFeatured: false,
    createdAt: '2021-02-15T00:00:00Z',
  },
  {
    id: 'mecian-22-jan-2021',
    title: 'The MECian - January, 2021',
    date: 'January 2021',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - January, 2021.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - January, 2021.png',
    isFeatured: false,
    createdAt: '2021-01-10T00:00:00Z',
  },
  {
    id: 'mecian-22-dec-2020',
    title: 'The MECian - December, 2020',
    date: 'December 2020',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - December, 2020.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - December, 2020.png',
    isFeatured: false,
    createdAt: '2020-12-15T00:00:00Z',
  },
  {
    id: 'mecian-22-oct-2020',
    title: 'The MECian - October, 2020',
    date: 'October 2020',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - October, 2020.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - October, 2020.png',
    isFeatured: false,
    createdAt: '2020-10-10T00:00:00Z',
  },
  {
    id: 'mecian-22-sept-2020',
    title: 'The MECian - September, 2020',
    date: 'September 2020',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - September, 2020.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - September, 2020.png',
    isFeatured: false,
    createdAt: '2020-09-12T00:00:00Z',
  },
  {
    id: 'mecian-22-aug-2020',
    title: 'The MECian - August, 2020',
    date: 'August 2020',
    pdfUrl: '/newsletters/MECian_22/Copy of The MECian - August, 2020.png',
    thumbnailUrl: '/newsletters/MECian_22/Copy of The MECian - August, 2020.png',
    isFeatured: false,
    createdAt: '2020-08-10T00:00:00Z',
  },
  {
    id: 'mecian-21-nov-2019',
    title: 'The MECian - November, 2019',
    date: 'November 2019',
    pdfUrl: '/newsletters/MECian_21/The MECian - November, 2019.png',
    thumbnailUrl: '/newsletters/MECian_21/The MECian - November, 2019.png',
    isFeatured: false,
    createdAt: '2019-11-15T00:00:00Z',
  },
];

interface FetchParams {
  page?: number;
  pageSize?: number;
  search?: string;
  isFeatured?: boolean;
}

export async function fetchNewsletters({
  page = 1,
  pageSize = 12,
  search = '',
  isFeatured,
}: FetchParams = {}): Promise<PaginatedResponse<MecianIssue>> {
  // Simulate quick API network response
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...mockNewsletters];

  if (isFeatured !== undefined) {
    filtered = filtered.filter((n) => n.isFeatured === isFeatured);
  }

  if (search.trim() !== '') {
    const query = search.toLowerCase();
    filtered = filtered.filter((n) => n.title.toLowerCase().includes(query));
  }

  // Sort by date (newest first)
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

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

export async function saveNewsletterThumbnail(id: string, thumbnailUrl: string): Promise<void> {
  console.log(`[Storage/API] Saved generated newsletter thumbnail for ${id}:`, thumbnailUrl.substring(0, 80) + '...');
  const newsletter = mockNewsletters.find((n) => n.id === id);
  if (newsletter) {
    newsletter.thumbnailUrl = thumbnailUrl;
  }
}
