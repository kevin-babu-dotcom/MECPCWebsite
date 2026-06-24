'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Building2, 
  Search, 
  Cpu, 
  Zap, 
  Activity, 
  Settings, 
  ExternalLink,
  ChevronRight,
  Loader2,
  Mail
} from 'lucide-react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { fetchAllCompanies, type Company } from './services/companies';

const getInitials = (name: string) => {
  const clean = name.replace(/[^a-zA-Z0-9\s]/g, '').trim();
  const words = clean.split(/\s+/);
  if (words.length >= 2 && words[0]?.[0] && words[1]?.[0]) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return clean.substring(0, 2).toUpperCase();
};

const coreDisciplineMap = {
  CSE: {
    title: 'Computer Science & IT',
    icon: Cpu,
    colorClass: 'text-blue-600 border-blue-100 bg-blue-50/50',
    accentColor: 'blue',
  },
  ECE: {
    title: 'Electronics & Communication',
    icon: Zap,
    colorClass: 'text-purple-600 border-purple-100 bg-purple-50/50',
    accentColor: 'purple',
  },
  EEE: {
    title: 'Electrical & Electronics',
    icon: Zap,
    colorClass: 'text-amber-600 border-amber-100 bg-amber-50/50',
    accentColor: 'amber',
  },
  EBE: {
    title: 'Biomedical Engineering',
    icon: Activity,
    colorClass: 'text-rose-600 border-rose-100 bg-rose-50/50',
    accentColor: 'rose',
  },
  ME: {
    title: 'Mechanical Engineering',
    icon: Settings,
    colorClass: 'text-emerald-600 border-emerald-100 bg-emerald-50/50',
    accentColor: 'emerald',
  },
};

// --- Stateful Logo Card with Fallback ---
const CompanyCard = ({ company }: { company: Company }) => {
  const [imageError, setImageError] = useState(false);
  const logoSrc = company.logo || company.logo_url;

  // CHANGED: Changed initial background from transparent bg-blue-50/40 to solid bg-white 
  // to prevent grid lines from bleeding through.
  const cardContent = (
    <div className="flex items-center gap-4 bg-white hover:bg-blue-50/60 border border-gray-200/80 hover:border-blue-300 rounded-2xl p-4 transition-all duration-300 shadow-xs hover:shadow-md hover:-translate-y-0.5 group cursor-pointer w-full">
      <div className="w-14 h-14 bg-white rounded-xl shadow-xs border border-gray-150 flex items-center justify-center shrink-0 overflow-hidden relative p-1.5 group-hover:scale-105 transition-transform duration-300">
        {logoSrc && !imageError ? (
          <Image
            src={logoSrc}
            alt={`${company.name} logo`}
            fill
            sizes="120px"
            className="object-contain p-1.5"
            onError={() => setImageError(true)}
            unoptimized={true}
          />
        ) : (
          <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 font-bold text-base rounded-lg border border-blue-100">
            {getInitials(company.name)}
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-bold text-gray-800 text-sm md:text-base tracking-tight truncate group-hover:text-blue-600 transition-colors">
          {company.name}
        </h4>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[10px] bg-blue-100/50 text-blue-700 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider">
            {company.core}
          </span>
          {company.website && (
            <span className="text-[10px] text-gray-400 group-hover:text-blue-500 transition-colors flex items-center gap-0.5">
              Visit <ExternalLink className="w-2.5 h-2.5" />
            </span>
          )}
        </div>
      </div>
    </div>
  );

  if (company.website) {
    return (
      <a href={company.website} target="_blank" rel="noopener noreferrer" className="block w-full">
        {cardContent}
      </a>
    );
  }

  return cardContent;
};

export default function Recruiters() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CSE' | 'ECE' | 'EEE' | 'EBE' | 'ME'>('ALL');

  useEffect(() => {
    fetchAllCompanies()
      .then((data) => {
        setCompanies(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to load recruiters from database.');
        setLoading(false);
      });
  }, []);

  const groupedCompanies = useMemo(() => {
    const filtered = companies.filter((company) => {
      const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'ALL' || company.core === activeFilter;
      return matchesSearch && matchesFilter;
    });

    const groups: Record<string, Company[]> = {
      CSE: [],
      ECE: [],
      EEE: [],
      EBE: [],
      ME: [],
    };

    filtered.forEach((company) => {
      if (groups[company.core]) {
        groups[company.core].push(company);
      }
    });

    return groups;
  }, [companies, searchQuery, activeFilter]);

  const filterTabs = [
    { key: 'ALL' as const, label: 'All Sectors' },
    { key: 'CSE' as const, label: 'Computer Science & IT' },
    { key: 'ECE' as const, label: 'ECE' },
    { key: 'EEE' as const, label: 'EEE' },
    { key: 'EBE' as const, label: 'EBE (Biomedical)' },
    { key: 'ME' as const, label: 'Mechanical' },
  ];

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24">
        {/* CHANGED: Explicitly set absolute, z-0, and pointer-events-none on the pattern */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        />

        {/* Hero Section */}
        <section className="relative z-10 pt-20 pb-16 text-center bg-[#0e1d3c] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <span className="text-blue-400 uppercase tracking-[0.25em] text-xs font-bold mb-3 block">
              Placement Partners
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white [text-shadow:0_2px_4px_rgba(14,29,60,0.04),0_12px_24px_rgba(14,29,60,0.06)]">
              Major Recruiters
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed opacity-90">
              We have the world&apos;s leading companies coming forth to recruit our students, offering lucrative roles and added benefits.
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />
        </section>

        {/* Our Reach Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 relative z-10">
          <div className="bg-white rounded-3xl border border-gray-150 shadow-xs p-6 md:p-10">
            <div className="mb-8">
              <h2 className="text-4xl font-bold text-slate-900">
                Our Reach
              </h2>
              <p className="text-lg text-slate-500 mt-2">
                We take pride in our students' global footprint, as they continue to secure and excel in leadership roles within the world's most distinguished organizations. 
              </p>
            </div>

            <div className="relative w-full rounded-2xl shadow-lg overflow-hidden border border-gray-100 bg-white">
              <Image
                src="/OurReach.png"
                alt="Our Reach"
                width={2400}
                height={1200}
                priority
                className="w-full h-auto transition-transform duration-700 hover:scale-[1.01]"
              />
            </div>
          </div>
        </section>

        {/* Recruiters Directory */}
        {/* CHANGED: Wrapped directory in a styled bg-white card container matching "Our Reach" */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative z-10">
          <div className="bg-white rounded-3xl border border-gray-150 shadow-xs p-6 md:p-10">
            <div className="text-center mb-10">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Recruiting Partners
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Browse our dynamic partners from the database, grouped by core sectors.
              </p>
            </div>

            {/* Search and Filters */}
            <div className="mb-10 max-w-4xl mx-auto space-y-4">
              {/* Search Input */}
              <div className="relative flex items-center justify-center max-w-md mx-auto">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search recruiters by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-250 rounded-xl text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-gray-800 transition shadow-xs"
                />
              </div>

              {/* Filter Tabs */}
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {filterTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveFilter(tab.key)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide border transition-all duration-200 cursor-pointer ${
                      activeFilter === tab.key
                        ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                        : 'bg-white border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Directory Content */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 className="w-10 h-10 text-blue-600 animate-spin mb-4" />
                <p className="text-gray-500 font-semibold text-sm">Fetching recruiters from database...</p>
              </div>
            ) : error ? (
              <div className="text-center py-16 bg-red-50/50 rounded-2xl border border-red-100 max-w-2xl mx-auto">
                <p className="text-red-600 font-semibold mb-2">{error}</p>
                <button
                  onClick={() => {
                    setLoading(true);
                    setError(null);
                    fetchAllCompanies()
                      .then((data) => {
                        setCompanies(data);
                        setLoading(false);
                      })
                      .catch(() => {
                        setError('Failed to load recruiters from database.');
                        setLoading(false);
                      });
                  }}
                  className="text-xs bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
                >
                  Retry Fetch
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                {Object.entries(coreDisciplineMap).map(([coreKey, config]) => {
                  const groupCompanies = groupedCompanies[coreKey] || [];
                  if (groupCompanies.length === 0) return null;

                  const Icon = config.icon;

                  return (
                    <div key={coreKey} className="space-y-6">
                      {/* Mild Branch Separation Header */}
                      <div className="flex items-center gap-3 border-b border-gray-100 pb-3">
                        <div className={`p-2 rounded-lg border ${config.colorClass}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg md:text-xl font-bold text-gray-800 tracking-tight">
                          {config.title}
                        </h3>
                        <span className="text-xs text-gray-400 font-semibold bg-gray-50 border border-gray-150 px-2 py-0.5 rounded-full">
                          {groupCompanies.length} {groupCompanies.length === 1 ? 'Company' : 'Companies'}
                        </span>
                      </div>

                      {/* Company Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {groupCompanies.map((company) => (
                          <CompanyCard key={company.id} company={company} />
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* No Results Fallback */}
                {Object.values(groupedCompanies).every((group) => group.length === 0) && (
                  <div className="text-center py-16 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-2xl mx-auto">
                    <Building2 className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 font-bold text-sm">No recruiting partners match your criteria</p>
                    <p className="text-xs text-gray-450 mt-1">Try updating search spelling or switching filter sectors.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}