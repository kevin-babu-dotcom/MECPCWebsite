import React from 'react';
import { Download, Eye, Calendar } from 'lucide-react';
import ThumbnailRenderer from './ThumbnailRenderer';
import { Publication } from '../types';

interface ContentCardProps {
  item: Publication;
  metaText: string; // Year or date string
  pdfUrl?: string; // Optional download link
  onCardClick?: () => void;
  onThumbnailGenerated?: (id: string, dataUrl: string) => void;
  actionLabel?: string;
}

export const ContentCard: React.FC<ContentCardProps> = ({
  item,
  metaText,
  pdfUrl,
  onCardClick,
  onThumbnailGenerated,
  actionLabel = 'Download',
}) => {
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card click modal
  };

  return (
    <div
      onClick={onCardClick}
      className={`group bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.04)] hover:border-blue-100 transition-all duration-300 flex flex-col justify-between ${
        onCardClick ? 'cursor-pointer' : ''
      }`}
    >
      <div className="space-y-4">
        {/* Cover Thumbnail Area */}
        <div className="relative aspect-[1.3] bg-gray-50 border-b border-gray-100 flex items-center justify-center overflow-hidden">
          <ThumbnailRenderer 
            id={item.id}
            title={item.title} 
            thumbnailUrl={item.thumbnailUrl} 
            pdfUrl={pdfUrl}
            onThumbnailGenerated={onThumbnailGenerated}
          />
          
          {/* Eye hover overlay for clickable cards */}
          {onCardClick && (
            <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <span className="bg-white/95 text-gray-900 p-2.5 rounded-full shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <Eye className="w-4.5 h-4.5 text-gray-700" />
              </span>
            </div>
          )}
        </div>

        {/* Text Details */}
        <div className="px-5 space-y-2">
          <div className="flex justify-between items-center text-[10px] text-gray-400 font-bold tracking-wide">
            <span className="flex items-center gap-1.5 uppercase">
              <Calendar className="w-3.5 h-3.5 text-gray-300" /> {metaText}
            </span>
          </div>
          <h4 className="font-bold text-gray-800 text-xs md:text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
            {item.title}
          </h4>
        </div>
      </div>

      {/* Action Trigger Box */}
      {pdfUrl && (
        <div className="px-5 pb-5 pt-4 mt-2">
          <a
            href={pdfUrl}
            download
            onClick={handleDownload}
            className="flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-blue-600 hover:text-white border border-gray-200 hover:border-transparent text-gray-700 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" /> {actionLabel}
          </a>
        </div>
      )}
    </div>
  );
};

export default ContentCard;
