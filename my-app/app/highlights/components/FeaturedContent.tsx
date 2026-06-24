import React from 'react';
import { Download, Calendar } from 'lucide-react';
import ThumbnailRenderer from './ThumbnailRenderer';
import { Publication } from '../types';

interface FeaturedContentProps {
  item: Publication;
  categoryLabel: string;
  metaText: string;
  pdfUrl?: string;
  description: string;
  accentColor?: 'blue' | 'indigo';
  onThumbnailGenerated?: (id: string, dataUrl: string) => void;
  children?: React.ReactNode;
}

export const FeaturedContent: React.FC<FeaturedContentProps> = ({
  item,
  categoryLabel,
  metaText,
  pdfUrl,
  description,
  accentColor = 'blue',
  onThumbnailGenerated,
  children,
}) => {
  const bgColors = {
    blue: 'bg-blue-50/50 border-blue-100',
    indigo: 'bg-indigo-50/50 border-indigo-100',
  };
  const badgeColors = {
    blue: 'bg-blue-600',
    indigo: 'bg-indigo-600',
  };

  return (
    <div className={`rounded-3xl border p-6 md:p-8 transition-all shadow-[0_10px_30px_rgba(0,0,0,0.01)] ${bgColors[accentColor]}`}>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Large Thumbnail Cover */}
        <div className="md:col-span-4 aspect-[1.3] relative rounded-2xl overflow-hidden border border-gray-200/50 shadow-sm bg-white flex items-center justify-center">
          <ThumbnailRenderer 
            id={item.id}
            title={item.title} 
            thumbnailUrl={item.thumbnailUrl} 
            pdfUrl={pdfUrl}
            onThumbnailGenerated={onThumbnailGenerated}
          />
        </div>

        {/* Text descriptions and action downloads */}
        <div className="md:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className={`text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded tracking-wider shadow-sm ${badgeColors[accentColor]}`}>
              {categoryLabel}
            </span>
            <span className="text-gray-400 text-xs font-semibold flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-gray-300" /> {metaText}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight leading-tight">
            {item.title}
          </h2>
          
          <p className="text-gray-650 text-sm leading-relaxed max-w-2xl">
            {description}
          </p>

          {pdfUrl && (
            <div className="flex gap-4 pt-2">
              <a
                href={pdfUrl}
                download
                className="flex items-center gap-2 bg-[#0e1d3c] hover:bg-blue-950 text-white px-6 py-3 rounded-xl text-xs font-bold transition-all shadow-sm active:scale-98"
              >
                <Download className="w-4 h-4" /> Download PDF Edition
              </a>
            </div>
          )}

          {children && (
            <div className="flex flex-wrap gap-3 pt-2">
              {children}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeaturedContent;
