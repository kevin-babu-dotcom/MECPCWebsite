import React from 'react';
import { X, Download, Calendar } from 'lucide-react';
import Image from 'next/image';
import { Snapshot } from '../types';

interface SnapshotModalProps {
  snapshot: Snapshot | null;
  onClose: () => void;
  handleDownloadImage: (imageUrl: string, filename: string) => Promise<void>;
}

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export const SnapshotModal: React.FC<SnapshotModalProps> = ({
  snapshot,
  onClose,
  handleDownloadImage,
}) => {
  if (!snapshot) return null;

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
          <div className="relative w-full h-full aspect-[4/3] md:aspect-auto md:h-[60vh] max-h-[550px] overflow-hidden rounded-lg">
            <Image
              src={snapshot.imageUrl}
              alt={snapshot.title}
              fill
              className="object-contain"
              sizes="600px"
              priority
              unoptimized={true}
            />
          </div>
        </div>

        {/* Right Side: Meta Details & Action buttons */}
        <div className="w-full md:w-[300px] p-6 bg-white flex flex-col justify-between border-t md:border-t-0 md:border-l border-gray-100 max-h-[40vh] md:max-h-none overflow-y-auto">
          <div className="space-y-4">
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[9px] font-bold uppercase px-2 py-0.5 rounded tracking-wide inline-block">
              Snapshot View
            </span>
            <h3 className="text-lg font-bold text-gray-950 leading-tight">
              {snapshot.title}
            </h3>
            <p className="text-gray-400 text-xs font-semibold flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" /> Published {new Date(snapshot.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
            </p>
            <p className="text-gray-550 text-xs leading-relaxed pt-2">
              Access the complete visual recap of student achievements, placement statistics, and corporate engagement highlights featured in this snapshot.
            </p>
          </div>

          <div className="pt-6 mt-6 border-t border-gray-100 flex flex-col gap-3">
            {snapshot.linkedinUrl && (
              <a
                href={snapshot.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#0A66C2] hover:bg-[#084d92] text-white px-5 py-3 rounded-lg text-xs font-bold transition shadow-sm active:scale-98"
              >
                <LinkedinIcon className="w-4 h-4" /> View on LinkedIn
              </a>
            )}
            <button
              onClick={() => handleDownloadImage(snapshot.imageUrl, `${snapshot.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png`)}
              className="flex items-center justify-center gap-2 bg-[#0e1d3c] hover:bg-blue-950 text-white px-5 py-3 rounded-lg text-xs font-bold transition shadow-sm active:scale-98 cursor-pointer"
            >
              <Download className="w-4 h-4" /> Download Image
            </button>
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

export default SnapshotModal;
