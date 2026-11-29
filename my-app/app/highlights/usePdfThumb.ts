'use client';

import { useEffect, useState } from 'react';

// Renders page 1 of a PDF at `width` px when there is no stored thumbnail.
// Cross-origin failures return undefined so callers keep their fallback.
export function usePdfThumb(pdf?: string, thumb?: string, width = 400) {
  const [generated, setGenerated] = useState<{ key: string; url: string } | null>(null);
  const key = `${pdf}@${width}`;
  useEffect(() => {
    if (thumb || !pdf || !/\.pdf($|\?)/i.test(pdf)) return;
    let live = true;
    (async () => {
      try {
        const res = await fetch(pdf);
        if (!res.ok) return;
        const data = await res.arrayBuffer();
        const pdfjs = await import('pdfjs-dist');
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
        const page = await (await pdfjs.getDocument({ data }).promise).getPage(1);
        const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        await page.render({ canvasContext: ctx, viewport, canvas }).promise;
        if (live) setGenerated({ key: `${pdf}@${width}`, url: canvas.toDataURL('image/webp') });
      } catch {}
    })();
    return () => {
      live = false;
    };
  }, [pdf, thumb, width]);
  return thumb || (generated && generated.key === key ? generated.url : undefined);
}
