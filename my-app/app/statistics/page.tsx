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

  const rowTotal = (item.cse || 0) + (item.ece || 0) + (item.ebe || 0) + (item.eee || 0) + (item.me || 0);

  const companyContent = (
    <div className="col-span-4 md:col-span-5 flex items-center gap-6 py-3.5 text-left justify-start group border-r border-gray-100 h-full pr-4">
      {/* Rectangular Logo Container for Corporate Logotypes */}
      <div className="w-24 h-8 bg-white flex items-center justify-center shrink-0 overflow-hidden relative p-1 group-hover:scale-105 transition-transform duration-300">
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
          <div className="flex items-center justify-center px-3 py-1 bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-700 font-bold text-xs rounded-lg border border-blue-100 select-none">
            {getInitials(company.name)}
          </div>
        )}
      </div>
      <span className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors truncate text-sm md:text-base tracking-tight">
        {company.name}
      </span>
    </div>
  );

  return (
    <div className="bg-white rounded-2xl border border-gray-150 shadow-[0_2px_8px_rgba(14,29,60,0.02)] hover:shadow-[0_12px_24px_rgba(14,29,60,0.05)] hover:border-blue-200 transition-all duration-300 grid grid-cols-12 items-stretch min-h-[64px] overflow-hidden pl-6 md:pl-8 pr-6 md:pr-8">
      {company.website ? (
        <a href={company.website} target="_blank" rel="noopener noreferrer" className="col-span-4 md:col-span-5 flex items-stretch">
          {companyContent}
        </a>
      ) : (
        <div className="col-span-4 md:col-span-5 flex items-stretch">
          {companyContent}
        </div>
      )}
      
      <div className="col-span-1 flex items-center justify-center border-r border-gray-100 py-3.5 font-semibold text-slate-700 text-sm md:text-base">
        {item.cse || 0}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-100 py-3.5 font-semibold text-slate-700 text-sm md:text-base">
        {item.ece || 0}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-100 py-3.5 font-semibold text-slate-700 text-sm md:text-base">
        {item.ebe || 0}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-100 py-3.5 font-semibold text-slate-700 text-sm md:text-base">
        {item.eee || 0}
      </div>
      <div className="col-span-1 flex items-center justify-center border-r border-gray-100 py-3.5 font-semibold text-slate-700 text-sm md:text-base">
        {item.me || 0}
      </div>
      <div className="col-span-3 md:col-span-2 flex items-center justify-center py-3.5 font-bold text-slate-800 text-sm md:text-base">
        {rowTotal}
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

  useEffect(() => {
    let isMounted = true;
    const fetchSummaryFunc = activeTab === 'placements' ? fetchPlacementSummary : fetchInternshipSummary;
    
    fetchSummaryFunc()
      .then((summary) => {
        if (!isMounted) return;
        const yearsList = summary.map((r) => r.year).sort((a, b) => b - a);
        setAvailableYears(yearsList);
        
        if (yearsList.length > 0) {
          setSelectedYear((currentSelectedYear) =>
            yearsList.includes(currentSelectedYear) ? currentSelectedYear : yearsList[0]
          );
        }
      })
      .catch((err) => {
        console.error("Error fetching years list:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [activeTab]);

  useEffect(() => {
    let isMounted = true;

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

  const filteredStats = useMemo(() => {
    return detailedStats.filter((item) =>
      item.company.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [detailedStats, searchQuery]);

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
    setLoading(true);
    setError(null);
    setActiveTab((prev) => (prev === 'placements' ? 'internships' : 'placements'));
  };

  const yearsToRender = availableYears.length > 0 ? availableYears : [2026];

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24 flex flex-col min-h-screen">
        {/* Background Pattern anchored to layer bottom */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        />

        {/* Hero Section */}
        <section className="relative pt-20 pb-16 text-center bg-[#0e1d3c] text-white overflow-hidden z-10">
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
                  onChange={(e) => {
                    setLoading(true);
                    setError(null);
                    setSelectedYear(Number(e.target.value));
                  }}
                  className="appearance-none bg-transparent text-white font-black text-3xl md:text-4xl pl-8 pr-14 py-2.5 focus:outline-none cursor-pointer text-center font-sans tracking-tight"
                >
                  {yearsToRender.map((yr) => (
                    <option key={yr} value={yr} className="text-gray-900 bg-white font-sans font-medium text-base">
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

        {/* Content Section Area Container */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 -mt-6 flex-1 flex flex-col">
          
          {/* Main Dashboard Card Wrapper */}
          <div className="bg-white rounded-3xl border border-gray-150 p-6 md:p-8 shadow-xs flex-1 flex flex-col">
            
            {/* Search Bar Block */}
            <div className="mb-8 max-w-md mx-auto w-full">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search partner metrics by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white focus:ring-1 focus:ring-blue-500 text-gray-800 transition"
                />
              </div>
            </div>

            {/* Display States (Loading, Error, Table Layout) */}
            {loading ? (
              <div className="flex-1 flex flex-col items-center justify-center py-24">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-semibold text-sm">Loading analytics from database...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 bg-red-50/50 rounded-2xl border border-red-100 max-w-2xl mx-auto px-6">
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
              <div className="w-full overflow-x-auto">
                <div className="min-w-[760px] space-y-4">
                  
                  {/* Table Header Bar - Flat Corporate Style */}
                  <div className="bg-[#0e1d3c] text-white rounded-2xl grid grid-cols-12 items-stretch font-bold text-xs uppercase tracking-wider select-none overflow-hidden pl-6 md:pl-8 pr-6 md:pr-8 min-h-[52px]">
                    <div className="col-span-4 md:col-span-5 flex items-center text-left text-blue-200 border-r border-white/10 py-3">Company Name</div>
                    <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">CSE</div>
                    <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">ECE</div>
                    <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">EBE</div>
                    <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">EEE</div>
                    <div className="col-span-1 flex items-center justify-center text-blue-200 border-r border-white/10 py-3">ME</div>
                    <div className="col-span-3 md:col-span-2 flex items-center justify-center text-blue-200 py-3">TOTAL</div>
                  </div>

                  {/* Data Stream Rows */}
                  {filteredStats.length > 0 ? (
                    <div className="space-y-3">
                      {filteredStats.map((item) => (
                        <StatRow key={item.id} item={item} />
                      ))}

                      {/* Summary Aggregations Total Row */}
                      <div className="bg-blue-50/40 rounded-2xl border border-blue-100 grid grid-cols-12 items-stretch min-h-[64px] overflow-hidden pl-6 md:pl-8 pr-6 md:pr-8 mt-6">
                        <div className="col-span-4 md:col-span-5 flex items-center py-3.5 text-left justify-start border-r border-blue-100 h-full pr-4">
                          <span className="font-black text-blue-900 text-sm tracking-wide uppercase">
                            Total Metrics Summary
                          </span>
                        </div>
                        
                        <div className="col-span-1 flex items-center justify-center border-r border-blue-100 py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.cse}
                        </div>
                        <div className="col-span-1 flex items-center justify-center border-r border-blue-100 py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.ece}
                        </div>
                        <div className="col-span-1 flex items-center justify-center border-r border-blue-100 py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.ebe}
                        </div>
                        <div className="col-span-1 flex items-center justify-center border-r border-blue-100 py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.eee}
                        </div>
                        <div className="col-span-1 flex items-center justify-center border-r border-blue-100 py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.me}
                        </div>
                        <div className="col-span-3 md:col-span-2 flex items-center justify-center py-3.5 font-black text-blue-900 text-sm md:text-base">
                          {totals.cse + totals.ece + totals.ebe + totals.eee + totals.me}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
                      <Building2 className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-600 font-bold text-sm">No statistics found</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {searchQuery ? "Try verifying spelling or updating your search query filters." : "Add statistics via the administration dashboard for this timeline."}
                      </p>
                    </div>
                  )}

                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}