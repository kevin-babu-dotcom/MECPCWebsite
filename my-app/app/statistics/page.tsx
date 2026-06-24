'use client';

import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { 
  fetchPlacementSummary, 
  fetchInternshipSummary, 
  fetchDetailedPlacements, 
  fetchDetailedInternships, 
  type PlacementStatItem 
} from '@/app/components/statisticsService';
import { 
  Search, 
  ChevronRight, 
  ChevronDown, 
  Loader2, 
  Building2 
} from 'lucide-react';

const getInitials = (name: string) => {
  const clean = name.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  const words = clean.split(/\s+/);
  if (words.length >= 2 && words[0]?.[0] && words[1]?.[0]) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return clean.substring(0, 2).toUpperCase();
};

const StatRow = ({ item }: { item: PlacementStatItem }) => {
  const [imageError, setImageError] = useState(false);
  const company = item.company;
  const logoSrc = company.logo;

  const companyContent = (
    <div className="col-span-7 flex items-center gap-6 py-3.5 text-left justify-start group border-r border-gray-150 h-full pr-4">
      {/* Rectangular Logo Container for Corporate Logotypes */}
      <div className="w-24 h-8 bg-white flex items-center justify-center shrink-0 overflow-hidden relative p-1 group-hover:scale-105 transition-transform duration-350">
        {logoSrc && !imageError ? (
          <Image
            src={logoSrc}
            alt={`${company.name} logo`}
            fill
            sizes="120px"
            className="object-contain"
            onError={() => setImageError(true)}
            unoptimized={true}
          />
        ) : (
          <div className="flex items-center justify-center px-3 py-1 bg-gradient-to-br from-blue-50/80 to-indigo-100/80 text-blue-700 font-bold text-xs rounded-lg border border-blue-100 select-none">
            {getInitials(company.name)}
          </div>
        )}
      </div>
      <span className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors truncate text-sm md:text-base tracking-tight">
        {company.name}
      </span>
    </div>
  );

  return (
    <div className="bg-white rounded-full border border-gray-150 shadow-[0_8px_25px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.06)] hover:scale-[1.005] hover:-translate-y-0.5 transition-all duration-300 grid grid-cols-12 items-stretch min-h-[64px] overflow-hidden pl-12 md:pl-16 pr-10 md:pr-12">
      {company.website ? (
        <a href={company.website} target="_blank" rel="noopener noreferrer" className="col-span-7 flex items-stretch">
          {companyContent}
        </a>
      ) : (
        <div className="col-span-7 flex items-stretch">
          {companyContent}
        </div>
      )}
      
      <div className="col-span-1 flex items-center justify-center border-r border-gray-150 py-3.5 font-bold text-gray-800 text-base md:text-lg">
        {item.cse}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-150 py-3.5 font-bold text-gray-800 text-base md:text-lg">
        {item.ece}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-150 py-3.5 font-bold text-gray-800 text-base md:text-lg">
        {item.ebe}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-150 py-3.5 font-bold text-gray-800 text-base md:text-lg">
        {item.eee}
      </div>
      <div className="col-span-1 flex items-center justify-center py-3.5 font-bold text-gray-800 text-base md:text-lg">
        {item.me}
      </div>
    </div>
  );
};

export default function Statistics() {
  const [activeTab, setActiveTab] = useState<'placements' | 'internships'>('placements');
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [availableYears, setAvailableYears] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [detailedStats, setDetailedStats] = useState<PlacementStatItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 1. Fetch available years from summary on tab changes
  useEffect(() => {
    let isMounted = true;
    const fetchSummaryFunc = activeTab === 'placements' ? fetchPlacementSummary : fetchInternshipSummary;
    
    fetchSummaryFunc()
      .then((summary) => {
        if (!isMounted) return;
        const yearsList = summary.map((r) => r.year).sort((a, b) => b - a);
        setAvailableYears(yearsList);
        
        if (yearsList.length > 0) {
          // Fallback or update selection if previous selected isn't available
          if (!yearsList.includes(selectedYear)) {
            setSelectedYear(yearsList[0]);
          }
        }
      })
      .catch((err) => {
        console.error("Error fetching years list:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [activeTab]);

  // 2. Fetch detailed company stats for the selected year
  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    const fetchDetailedFunc = activeTab === 'placements' ? fetchDetailedPlacements : fetchDetailedInternships;

    fetchDetailedFunc(selectedYear)
      .then((items) => {
        if (!isMounted) return;
        setDetailedStats(items);
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error("Error fetching detailed stats:", err);
        setError("Failed to load statistics for the selected year.");
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeTab, selectedYear]);

  // Client-side search filtering
  const filteredStats = useMemo(() => {
    return detailedStats.filter((item) =>
      item.company.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [detailedStats, searchQuery]);

  // Calculate column totals for the filtered results
  const totals = useMemo(() => {
    return filteredStats.reduce(
      (acc, item) => {
        acc.cse += item.cse || 0;
        acc.ece += item.ece || 0;
        acc.ebe += item.ebe || 0;
        acc.eee += item.eee || 0;
        acc.me += item.me || 0;
        return acc;
      },
      { cse: 0, ece: 0, ebe: 0, eee: 0, me: 0 }
    );
  }, [filteredStats]);

  const toggleTab = () => {
    setActiveTab((prev) => (prev === 'placements' ? 'internships' : 'placements'));
  };

  const yearsToRender = availableYears.length > 0 ? availableYears : [2026];

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24">
        {/* Hero Section */}
         {/* Background Pattern */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="opacity-10"
        />
        <section className="relative pt-20 pb-16 text-center bg-[#0e1d3c] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-blue-400 uppercase tracking-[0.25em] text-xs font-bold mb-3 block">
              Placement Cell Records
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white [text-shadow:0_2px_4px_rgba(14,29,60,0.04),0_12px_24px_rgba(14,29,60,0.06)]">
              {activeTab === 'placements' ? 'Placement Statistics' : 'Internship Statistics'}
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed opacity-90 mb-8">
              {activeTab === 'placements' 
                ? 'A comprehensive record of recruitment achievements at MEC. Explore branch-wise placement numbers, hiring distributions, and company-wise recruit figures across core engineering and IT disciplines.'
                : 'Track active industry partnerships, student internships, and pre-placement training distributions. Browse branch-specific internship selections and hiring trends across departments.'
              }
            </p>

            {/* Year Selector Dropdown */}
            <div className="flex items-center justify-center gap-2">
              <div className="relative inline-flex items-center bg-blue-950/40 border border-white/20 hover:border-white/30 rounded-2xl shadow-inner transition duration-200 cursor-pointer">
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="appearance-none bg-transparent text-white font-extrabold text-3xl md:text-4xl pl-8 pr-14 py-2.5 focus:outline-none cursor-pointer text-center font-sans tracking-tight"
                >
                  {yearsToRender.map((yr) => (
                    <option key={yr} value={yr} className="text-gray-900 bg-white">
                      {yr}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-6 h-6 text-blue-300 pointer-events-none" />
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />

          {/* Top Control Bar with Toggle */}
          <div className="absolute top-6 right-6 md:right-8 z-20">
            <button
              onClick={toggleTab}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 rounded-full text-xs md:text-sm font-bold transition duration-200 cursor-pointer shadow-xs"
            >
              {activeTab === 'placements' ? 'Internship Statistics' : 'Placement Statistics'}
              <ChevronRight className="w-4 h-4 text-blue-300" />
            </button>
          </div>
        </section>

       

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">

          {/* Search Bar */}
          <div className="mb-8 max-w-md mx-auto">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-250 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-800 transition shadow-xs"
              />
            </div>
          </div>

          {/* Loading, Error, Table States */}
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
              <p className="text-gray-500 font-semibold text-sm">Loading statistics from database...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 bg-red-50/50 rounded-3xl border border-red-100 max-w-2xl mx-auto px-6">
              <p className="text-red-600 font-semibold mb-3">{error}</p>
              <button
                onClick={() => {
                  setLoading(true);
                  setError(null);
                  fetchDetailedPlacements(selectedYear)
                    .then((items) => {
                      setDetailedStats(items);
                      setLoading(false);
                    })
                    .catch(() => {
                      setError("Failed to load statistics.");
                      setLoading(false);
                    });
                }}
                className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
              >
                Retry Load
              </button>
            </div>
          ) : (
            <div className="w-full bg-white rounded-3xl border border-gray-150 p-4 md:p-6 shadow-xs overflow-x-auto">
              {/* Responsive Container for horizontal scrolling on mobile */}
              <div className="min-w-[760px] space-y-4">
                
                {/* Table Header Bar - Capsule style */}
                <div className="bg-[#0e1d3c] text-white rounded-full grid grid-cols-12 items-stretch font-bold text-sm shadow-md min-h-[56px] select-none overflow-hidden pl-12 md:pl-16 pr-10 md:pr-12">
                  <div className="col-span-7 flex items-center text-left text-blue-200 border-r border-white/10 py-3">Company</div>
                  <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">CSE</div>
                  <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">ECE</div>
                  <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">EBE</div>
                  <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">EEE</div>
                  <div className="col-span-1 flex items-center justify-center text-blue-200 py-3">ME</div>
                </div>

                 {/* Table Rows - Capsule style cards */}
                {filteredStats.length > 0 ? (
                  <div className="space-y-4">
                    {filteredStats.map((item) => (
                      <StatRow key={item.id} item={item} />
                    ))}

                    {/* Total Row */}
                    <div className="bg-blue-50/50 rounded-full border border-blue-200 shadow-[0_8px_25px_rgba(25,95,255,0.02)] grid grid-cols-12 items-stretch min-h-[64px] overflow-hidden pl-12 md:pl-16 pr-10 md:pr-12 mt-6">
                      <div className="col-span-7 flex items-center py-3.5 text-left justify-start border-r border-blue-200 h-full pr-4">
                        <span className="font-extrabold text-blue-900 text-sm md:text-base tracking-tight uppercase">
                          Total
                        </span>
                      </div>
                      
                      <div className="col-span-1 flex items-center justify-center border-r border-blue-200 py-3.5 font-extrabold text-blue-900 text-base md:text-lg">
                        {totals.cse}
                      </div>
                      <div className="col-span-1 flex items-center justify-center border-r border-blue-200 py-3.5 font-extrabold text-blue-900 text-base md:text-lg">
                        {totals.ece}
                      </div>
                      <div className="col-span-1 flex items-center justify-center border-r border-blue-200 py-3.5 font-extrabold text-blue-900 text-base md:text-lg">
                        {totals.ebe}
                      </div>
                      <div className="col-span-1 flex items-center justify-center border-r border-blue-200 py-3.5 font-extrabold text-blue-900 text-base md:text-lg">
                        {totals.eee}
                      </div>
                      <div className="col-span-1 flex items-center justify-center py-3.5 font-extrabold text-blue-900 text-base md:text-lg">
                        {totals.me}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-20 bg-gray-50/50 rounded-3xl border border-dashed border-gray-200">
                    <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 font-bold text-base">No statistics found</p>
                    <p className="text-xs text-gray-450 mt-1">
                      {searchQuery ? "Try checking spelling or updating your search query." : "Add statistics via Django Admin for the selected year."}
                    </p>
                  </div>
                )}

              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  );
}
