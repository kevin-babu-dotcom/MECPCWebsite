import React from 'react';
import { X, Download, Calendar, FileText } from 'lucide-react';
import Image from 'next/image';
import { MecianIssue } from '../types';

interface NewsletterModalProps {
  issue: MecianIssue | null;
  onClose: () => void;
}

export const NewsletterModal: React.FC<NewsletterModalProps> = ({
  issue,
  onClose,
}) => {
  if (!issue) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-sm cursor-pointer"
      onClick={onClose}
    >
      <div 
        className="relative bg-white rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] animate-in fade-in zoom-in-95 duration-200 cursor-default"
        onClick={(e) => e.stopPropagation()} // Stop propagation from backdrop close clicks
      >
        {/* Left Side: Large Visual Preview Area */}
        <div className="relative flex-1 bg-gray-950 flex items-center justify-center p-4 min-h-[300px] md:min-h-[500px]">
          {issue.thumbnailUrl ? (
            <div className="relative w-full h-full aspect-[3/4] md:aspect-auto md:h-[60vh] max-h-[550px] overflow-hidden rounded-lg">
              <Image
                src={issue.thumbnailUrl}
                alt={issue.title}
                fill
                className="object-contain"
                sizes="600px"
                priority
                unoptimized={true}
              />
            </div>
          ) : (
            /* PDF Graphic Cover Fallback */
            <div className="flex flex-col items-center justify-center w-full h-full bg-gradient-to-br from-indigo-50 to-blue-50 text-indigo-500 p-8 rounded-lg max-w-[360px] aspect-[3/4] border border-blue-150">
              <FileText className="w-16 h-16 mb-4 stroke-[1.5]" />
              <span className="font-bold text-base text-gray-800 mb-2">PDF Document</span>
              <p className="text-[11px] text-gray-500 text-center leading-relaxed">
                This issue is stored as a high-quality PDF document. Download to read the full pages.
              </p>
            </div>
          )}
        </div>

        {/* Right Side: Meta Details & Action buttons */}
        <div className="w-full md:w-[300px] p-6 bg-white flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 max-h-[40vh] md:max-h-none overflow-y-auto">
          <div className="space-y-4">
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[9px] font-bold uppercase px-2 py-0.5 rounded tracking-wide inline-block">
              The MECian
            </span>
            <h3 className="text-lg font-bold text-gray-950 leading-tight">
              {issue.title}
            </h3>
            <p className="text-gray-400 text-xs font-semibold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Published {issue.date}
            </p>
            <p className="text-gray-500 text-xs leading-relaxed pt-2">
              Access the complete details of student achievements, placement stats, and technical reviews featured in this edition.
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 flex flex-col gap-3">
            <a
              href={issue.pdfUrl}
              download
              className="flex items-center justify-center gap-2 bg-[#0e1d3c] hover:bg-blue-950 text-white px-5 py-3 rounded-lg text-xs font-bold transition shadow-sm active:scale-98"
            >
              <Download className="w-4 h-4" /> Download PDF File
            </a>
            <button
              onClick={onClose}
              className="flex items-center justify-center gap-2 border border-gray-300 text-gray-700 hover:bg-gray-50 px-5 py-3 rounded-lg text-xs font-bold transition cursor-pointer bg-white"
            >
              Close
            </button>
          </div>
        </div>

        {/* Close trigger on top-right for mobile */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-950/80 hover:bg-gray-900 text-white p-2 rounded-full transition shadow-md md:hidden z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
export default NewsletterModal;
