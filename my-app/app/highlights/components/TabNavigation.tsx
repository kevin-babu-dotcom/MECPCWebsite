import React from 'react';
import { LucideIcon } from 'lucide-react';

interface TabOption {
  id: string;
  label: string;
  icon: LucideIcon;
}

interface TabNavigationProps {
  options: TabOption[];
  activeTabId: string;
  onChange: (id: string) => void;
}

export const TabNavigation: React.FC<TabNavigationProps> = ({
  options,
  activeTabId,
  onChange,
}) => {
  return (
    <div className="flex justify-center py-10 mb-10 relative z-10 px-4">
      <div className="bg-gray-100 p-1.5 rounded-2xl flex border border-gray-200 overflow-x-auto max-w-full shadow-inner scrollbar-none">
        {options.map((tab) => {
          const Icon = tab.icon;
          const active = activeTabId === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm transition-all whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#0e1d3c] text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default TabNavigation;
