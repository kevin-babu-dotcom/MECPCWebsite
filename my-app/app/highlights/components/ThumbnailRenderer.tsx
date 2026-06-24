import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { FileText, Loader2 } from 'lucide-react';

interface ThumbnailRendererProps {
  id: string;
  title: string;
  thumbnailUrl?: string | null;
  pdfUrl?: string | null;
  onThumbnailGenerated?: (id: string, dataUrl: string) => void;
  className?: string;
}

export const ThumbnailRenderer: React.FC<ThumbnailRendererProps> = ({
  id,
  title,
  thumbnailUrl,
  pdfUrl,
  onThumbnailGenerated,
  className = '',
}) => {
  const [displayUrl, setDisplayUrl] = useState<string | null>(thumbnailUrl || null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // If we already have a thumbnail URL, use it
    if (thumbnailUrl) {
      setTimeout(() => {
        if (isMounted) {
          setDisplayUrl(thumbnailUrl);
          setError(false);
        }
      }, 0);
      return;
    }

    // If no PDF URL is available, we cannot generate a thumbnail
    if (!pdfUrl) {
      return;
    }

    // If pdfUrl is actually an image (e.g. .jpg, .png), use it directly
    const cleanUrl = pdfUrl.split('?')[0].toLowerCase();
    if (cleanUrl.endsWith('.jpg') || cleanUrl.endsWith('.jpeg') || cleanUrl.endsWith('.png') || cleanUrl.endsWith('.webp')) {
      setTimeout(() => {
        if (isMounted) {
          setDisplayUrl(pdfUrl);
        }
      }, 0);
      return;
    }

    // Only process PDFs
    if (!cleanUrl.endsWith('.pdf')) {
      return;
    }

    async function generateThumbnail() {
      if (!isMounted) return;
      setGenerating(true);
      setError(false);

      try {
        // Fetch the PDF file
        const response = await fetch(pdfUrl!);
        if (!response.ok) {
          throw new Error(`Failed to fetch PDF file: ${response.statusText}`);
        }
        const arrayBuffer = await response.arrayBuffer();

        // Dynamically import pdfjs-dist to prevent SSR failures
        const pdfjs = await import('pdfjs-dist');
        
        // Configure the worker from a public CDN matching the library version
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

        // Load the document
        const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;

        // Fetch page 1
        const page = await pdf.getPage(1);
        const originalViewport = page.getViewport({ scale: 1.0 });

        // Calculate scale for target ~300px width
        const scale = 300 / originalViewport.width;
        const viewport = page.getViewport({ scale });

        // Create an offscreen canvas
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (!context) {
          throw new Error('Could not create 2D canvas context');
        }

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        // Render to canvas
        await page.render({
          canvasContext: context,
          viewport: viewport,
          canvas: canvas, // Required key in pdfjs-dist v6 type declarations
        }).promise;

        if (!isMounted) return;

        // Export data URL as WebP (fallback to PNG)
        const dataUrl = canvas.toDataURL('image/webp') || canvas.toDataURL('image/png');
        
        setDisplayUrl(dataUrl);
        
        // Trigger parent callback to save the generated URL to backend/state
        if (onThumbnailGenerated) {
          onThumbnailGenerated(id, dataUrl);
        }
      } catch (err) {
        console.error(`Error generating thumbnail for ${title}:`, err);
        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setGenerating(false);
        }
      }
    }

    generateThumbnail();

    return () => {
      isMounted = false;
    };
  }, [id, pdfUrl, thumbnailUrl, title, onThumbnailGenerated]);

  // Case 1: Has a valid thumbnail/display URL
  if (displayUrl) {
    return (
      <div className={`relative w-full h-full overflow-hidden ${className}`}>
        <Image
          src={displayUrl}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 300px"
          className="object-cover group-hover:scale-102 transition-transform duration-500"
          unoptimized={true}
        />
      </div>
    );
  }

  // Case 2: Currently generating
  if (generating) {
    return (
      <div className={`w-full h-full bg-slate-50 flex flex-col items-center justify-center p-6 border border-slate-100 ${className}`}>
        <Loader2 className="w-6 h-6 text-blue-500 animate-spin mb-2" />
        <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
          Generating Thumbnail...
        </span>
      </div>
    );
  }

  // Case 3: Failed generation or No PDF available (Premium Fallback Card)
  return (
    <div className={`w-full h-full bg-gradient-to-br from-indigo-50/50 to-blue-50/50 flex flex-col items-center justify-center p-6 text-indigo-500 border border-indigo-100/50 ${className}`}>
      <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-sm border border-indigo-100/50 mb-3 text-indigo-600">
        <FileText className="w-6 h-6 stroke-[1.5]" />
      </div>
      <span className="text-[10px] font-extrabold tracking-wider bg-indigo-100/80 px-2.5 py-0.5 rounded text-indigo-700 uppercase">
        {error ? 'PDF Document' : 'Brochure'}
      </span>
      <span className="text-[9px] text-gray-500 mt-2.5 text-center px-4 truncate w-full font-medium">
        {title}
      </span>
    </div>
  );
};

export default ThumbnailRenderer;
