import { useState, useEffect } from 'react';

export function useBrochureUrl() {
  const [brochureUrl, setBrochureUrl] = useState('/PB/PB_PC2K27_1.pdf');

  useEffect(() => {
    let isMounted = true;
    fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'}/placement-brochures/?isFeatured=true&page=1&pageSize=1`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted && data?.items?.[0]?.pdfUrl) {
          setBrochureUrl(data.items[0].pdfUrl);
        }
      })
      .catch(() => {
        // Keep fallback on error
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return brochureUrl;
}
