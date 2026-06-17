import React from 'react';
import { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  actionText?: string;
  onActionClick?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon,
  title,
  description,
  actionText,
  onActionClick,
}) => {
  return (
    <div className="text-center py-20 bg-gray-50/50 rounded-3xl border border-dashed border-gray-200 max-w-2xl mx-auto flex flex-col items-center p-6 transition-all duration-300">
      <div className="w-16 h-16 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-500 mb-4 shadow-sm">
        <Icon className="w-8 h-8 stroke-[1.5]" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-500 text-xs max-w-sm leading-relaxed mb-6">{description}</p>
      
      {actionText && onActionClick && (
        <button
          onClick={onActionClick}
          className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
export default EmptyState;
