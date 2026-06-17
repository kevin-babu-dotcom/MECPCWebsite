import { PlacementBrochure, PaginatedResponse } from '../types';

const mockBrochures: PlacementBrochure[] = [
  {
    id: 'pb-2k27',
    title: 'Placement Brochure 2027',
    year: '2026-2027',
    pdfUrl: '/PB/PB_PC2K27_1.pdf',
    thumbnailUrl: '/logos/aboutmec.png', // Demo thumbnail URL
    isFeatured: true,
    createdAt: '2026-05-15T00:00:00Z',
  },
  {
    id: 'pb-2k26',
    title: 'Placement Brochure 2026',
    year: '2025-2026',
    pdfUrl: '/PB/PB_PC2K26.pdf',
    thumbnailUrl: null, // Test fallback card
    isFeatured: false,
    createdAt: '2025-05-10T00:00:00Z',
  },
  {
    id: 'pb-2k25',
    title: 'Placement Brochure 2025',
    year: '2024-2025',
    pdfUrl: '/PB/PB2k25.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2024-05-12T00:00:00Z',
  },
  {
    id: 'pb-2k24',
    title: 'Placement Brochure 2024',
    year: '2023-2024',
    pdfUrl: '/PB/PlacementBrochure2k24.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2023-05-10T00:00:00Z',
  },
  {
    id: 'pb-2k23',
    title: 'Placement Brochure 2023',
    year: '2022-2023',
    pdfUrl: '/PB/Placement_Brochure_2k23.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2022-05-14T00:00:00Z',
  },
  {
    id: 'pb-2022',
    title: 'Placement Brochure 2022',
    year: '2021-2022',
    pdfUrl: '/PB/brochure2022_pNPiQGm.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2021-05-11T00:00:00Z',
  },
  {
    id: 'pb-2021',
    title: 'Placement Brochure 2021',
    year: '2020-2021',
    pdfUrl: '/PB/brochure2021_0G3pONQ.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2020-05-10T00:00:00Z',
  },
  {
    id: 'pb-2020',
    title: 'Placement Brochure 2020',
    year: '2019-2020',
    pdfUrl: '/PB/brochure2020_5jBdWHj.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2019-05-09T00:00:00Z',
  },
  {
    id: 'pb-2019',
    title: 'Placement Brochure 2019',
    year: '2018-2019',
    pdfUrl: '/PB/brochure2019_NgwjbeB.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2018-05-08T00:00:00Z',
  },
  {
    id: 'pb-2018',
    title: 'Placement Brochure 2018',
    year: '2017-2018',
    pdfUrl: '/PB/brochure2018_C83RdZb.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2017-05-07T00:00:00Z',
  },
  {
    id: 'pb-2017',
    title: 'Placement Brochure 2017',
    year: '2016-2017',
    pdfUrl: '/PB/brochure2017_TEtBNRj.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2016-05-06T00:00:00Z',
  },
  {
    id: 'pb-2016',
    title: 'Placement Brochure 2016',
    year: '2015-2016',
    pdfUrl: '/PB/brochure2016_fYXeswi.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2015-05-05T00:00:00Z',
  },
  {
    id: 'pb-2015',
    title: 'Placement Brochure 2015',
    year: '2014-2015',
    pdfUrl: '/PB/brochure2015_Jy1HbcP.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2014-05-04T00:00:00Z',
  },
  {
    id: 'pb-2014',
    title: 'Placement Brochure 2014',
    year: '2013-2014',
    pdfUrl: '/PB/brochure2014_Rjcw3GN.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2013-05-03T00:00:00Z',
  },
  {
    id: 'pb-2013',
    title: 'Placement Brochure 2013',
    year: '2012-2013',
    pdfUrl: '/PB/brochure2013_sw9qhxz.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2012-05-02T00:00:00Z',
  },
  {
    id: 'pb-2012',
    title: 'Placement Brochure 2012',
    year: '2011-2012',
    pdfUrl: '/PB/brochure2012_OEOYlOh.pdf',
    thumbnailUrl: null,
    isFeatured: false,
    createdAt: '2011-05-01T00:00:00Z',
  },
];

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
  // Simulate quick API network response
  await new Promise((resolve) => setTimeout(resolve, 300));

  let filtered = [...mockBrochures];

  if (isFeatured !== undefined) {
    filtered = filtered.filter((b) => b.isFeatured === isFeatured);
  }

  if (search.trim() !== '') {
    const query = search.toLowerCase();
    filtered = filtered.filter(
      (b) =>
        b.title.toLowerCase().includes(query) || b.year.toLowerCase().includes(query)
    );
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

export async function saveBrochureThumbnail(id: string, thumbnailUrl: string): Promise<void> {
  console.log(`[Storage/API] Saved generated brochure thumbnail for ${id}:`, thumbnailUrl.substring(0, 80) + '...');
  const brochure = mockBrochures.find((b) => b.id === id);
  if (brochure) {
    brochure.thumbnailUrl = thumbnailUrl;
  }
}
