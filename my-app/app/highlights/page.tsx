'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { PlacementBrochure, MecianIssue, Snapshot, PaginatedResponse } from './types';
import { fetchBrochures, saveBrochureThumbnail } from './services/brochures';
import { fetchNewsletters, saveNewsletterThumbnail } from './services/newsletters';
import { fetchSnapshots } from './services/snapshots';

// Import UI components
import TabNavigation from './components/TabNavigation';
import FeaturedContent from './components/FeaturedContent';
import ContentCard from './components/ContentCard';
import NewsletterModal from './components/NewsletterModal';
import EmptyState from './components/EmptyState';

import { 
  FileText, 
  BookOpen, 
  ImageIcon, 
  Search, 
  Loader2, 
  AlertCircle,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function Highlights() {
  const [activeTab, setActiveTab] = useState<'brochures' | 'newsletters' | 'snapshots'>('brochures');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Data State
  const [brochuresData, setBrochuresData] = useState<PaginatedResponse<PlacementBrochure> | null>(null);
  const [featuredBrochure, setFeaturedBrochure] = useState<PlacementBrochure | null>(null);
  
  const [newslettersData, setNewslettersData] = useState<PaginatedResponse<MecianIssue> | null>(null);
  const [featuredNewsletter, setFeaturedNewsletter] = useState<MecianIssue | null>(null);
  
  const [snapshotsData, setSnapshotsData] = useState<PaginatedResponse<Snapshot> | null>(null);

  // Pagination / Filters
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 8; // Archives load 8 items per page

  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Selected Newsletter modal state
  const [selectedNewsletter, setSelectedNewsletter] = useState<MecianIssue | null>(null);

  const handleThumbnailGenerated = async (id: string, dataUrl: string) => {
    try {
      if (activeTab === 'brochures') {
        await saveBrochureThumbnail(id, dataUrl);
        setBrochuresData((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            items: prev.items.map((item) =>
              item.id === id ? { ...item, thumbnailUrl: dataUrl } : item
            ),
          };
        });
        if (featuredBrochure?.id === id) {
          setFeaturedBrochure((prev) => (prev ? { ...prev, thumbnailUrl: dataUrl } : null));
        }
      } else if (activeTab === 'newsletters') {
        await saveNewsletterThumbnail(id, dataUrl);
        setNewslettersData((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            items: prev.items.map((item) =>
              item.id === id ? { ...item, thumbnailUrl: dataUrl } : item
            ),
          };
        });
        if (featuredNewsletter?.id === id) {
          setFeaturedNewsletter((prev) => (prev ? { ...prev, thumbnailUrl: dataUrl } : null));
        }
      }
    } catch (err) {
      console.error('Failed to save generated thumbnail:', err);
    }
  };

  // Tab definitions
  const tabs = [
    { id: 'brochures', label: 'Placement Brochures', icon: FileText },
    { id: 'newsletters', label: 'The MECians', icon: BookOpen },
    { id: 'snapshots', label: "Snapshots", icon: ImageIcon },
  ];

  // Fetch active tab content on tab change, search, or pagination
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        if (activeTab === 'brochures') {
          // Fetch Featured brochure if page is 1
          if (currentPage === 1) {
            const featuredRes = await fetchBrochures({ page: 1, pageSize: 1, isFeatured: true });
            setFeaturedBrochure(featuredRes.items[0] || null);
          }
          const brochuresRes = await fetchBrochures({ 
            page: currentPage, 
            pageSize: PAGE_SIZE, 
            search: searchQuery,
            isFeatured: false 
          });
          setBrochuresData(brochuresRes);
        } else if (activeTab === 'newsletters') {
          // Fetch Featured newsletter if page is 1
          if (currentPage === 1) {
            const featuredRes = await fetchNewsletters({ page: 1, pageSize: 1, isFeatured: true });
            setFeaturedNewsletter(featuredRes.items[0] || null);
          }
          const newslettersRes = await fetchNewsletters({ 
            page: currentPage, 
            pageSize: PAGE_SIZE, 
            search: searchQuery,
            isFeatured: false 
          });
          setNewslettersData(newslettersRes);
        } else if (activeTab === 'snapshots') {
          const snapshotsRes = await fetchSnapshots({ 
            page: currentPage, 
            pageSize: PAGE_SIZE, 
            search: searchQuery 
          });
          setSnapshotsData(snapshotsRes);
        }
      } catch (err) {
        setError('Failed to fetch publication data. Please try again.');
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [activeTab, currentPage, searchQuery]);

  // Reset pagination on tab change or search query change
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as 'brochures' | 'newsletters' | 'snapshots');
    setCurrentPage(1);
    setSearchQuery('');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  // Pagination Helper Values
  const paginationInfo = useMemo(() => {
    if (activeTab === 'brochures') return brochuresData;
    if (activeTab === 'newsletters') return newslettersData;
    return snapshotsData;
  }, [activeTab, brochuresData, newslettersData, snapshotsData]);

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24">
        {/* Hero Section */}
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
              Placement Cell Archive
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white [text-shadow:0_2px_4px_rgba(14,29,60,0.04),0_12px_24px_rgba(14,29,60,0.06)]">
              Highlights &amp; Publications
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed opacity-90">
              Access official college placement brochures, monthly issues of The MECian newsletter, and visual snapshots of recruiter engagements.
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />
        </section>

        {/* Background Grid Pattern */}
        
        {/* Tab Navigation */}
        <TabNavigation
          options={tabs}
          activeTabId={activeTab}
          onChange={handleTabChange}
        />

        {/* Search controls (shown for brochures & newsletters) */}
        {activeTab !== 'snapshots' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10">
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder={`Search past archive...`}
                value={searchQuery}
                onChange={handleSearchChange}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-gray-800 shadow-sm"
              />
            </div>
          </div>
        )}

        {/* Loader State */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            <span className="text-sm font-semibold text-gray-500">Loading publications...</span>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="max-w-md mx-auto p-6 bg-red-50 border border-red-150 rounded-2xl flex flex-col items-center text-center gap-3 mt-12">
            <AlertCircle className="w-10 h-10 text-red-500" />
            <h3 className="font-bold text-red-800">Connection Error</h3>
            <p className="text-xs text-red-700">{error}</p>
          </div>
        )}

        {/* Successful Render */}
        {!loading && !error && (
          <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* TAB 1: Placement Brochures */}
            {activeTab === 'brochures' && brochuresData && (
              <div className="space-y-12">
                {/* Featured Brochure */}
                {currentPage === 1 && featuredBrochure && !searchQuery && (
                  <FeaturedContent
                    item={featuredBrochure}
                    categoryLabel="Featured Brochure"
                    metaText={`Batch ${featuredBrochure.year}`}
                    pdfUrl={featuredBrochure.pdfUrl}
                    description="Our comprehensive recruiters guide outlining candidate pools, core engineering courses, lab facilities, and the placement schedule."
                    accentColor="indigo"
                    onThumbnailGenerated={handleThumbnailGenerated}
                  />
                )}

                {/* Archive List */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Brochure Archive</h3>
                  {brochuresData.items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {brochuresData.items.map((brochure) => (
                        <ContentCard
                          key={brochure.id}
                          item={brochure}
                          metaText={`Batch ${brochure.year}`}
                          pdfUrl={brochure.pdfUrl}
                          onThumbnailGenerated={handleThumbnailGenerated}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={FileText}
                      title="No Brochures Found"
                      description="We couldn't find any placement brochures matching your search query."
                      actionText="Reset Search"
                      onActionClick={() => setSearchQuery('')}
                    />
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: The MECians Newsletters */}
            {activeTab === 'newsletters' && newslettersData && (
              <div className="space-y-12">
                {/* Featured Newsletter */}
                {currentPage === 1 && featuredNewsletter && !searchQuery && (
                  <FeaturedContent
                    item={featuredNewsletter}
                    categoryLabel="Latest Issue"
                    metaText={featuredNewsletter.date}
                    pdfUrl={featuredNewsletter.pdfUrl}
                    description="Explore institutional reviews, student achievements, and active recruiter timelines published in the latest volume of The MECian."
                    accentColor="blue"
                    onThumbnailGenerated={handleThumbnailGenerated}
                  />
                )}

                {/* Archive List */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6">Past Editions</h3>
                  {newslettersData.items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {newslettersData.items.map((issue) => (
                        <ContentCard
                          key={issue.id}
                          item={issue}
                          metaText={issue.date}
                          pdfUrl={issue.pdfUrl}
                          onCardClick={() => setSelectedNewsletter(issue)}
                          actionLabel="Download PDF"
                          onThumbnailGenerated={handleThumbnailGenerated}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      icon={BookOpen}
                      title="No Newsletters Found"
                      description="We couldn't find any newsletter editions matching your search query."
                      actionText="Reset Search"
                      onActionClick={() => setSearchQuery('')}
                    />
                  )}
                </div>
              </div>
            )}

            {/* TAB 3: MECian's Snapshots */}
            {activeTab === 'snapshots' && snapshotsData && (
              <div className="py-8">
                {snapshotsData.items.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {snapshotsData.items.map((snap) => (
                      <ContentCard
                        key={snap.id}
                        item={{
                          id: snap.id,
                          title: snap.title,
                          thumbnailUrl: snap.imageUrl,
                          createdAt: snap.createdAt
                        }}
                        metaText={snap.date}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    icon={ImageIcon}
                    title="No Snapshots Available"
                    description="Visual timeline recaps, statistics cards, and event snapshot images managed via Django Admin will appear here."
                  />
                )}
              </div>
            )}

            {/* Pagination Controls */}
            {paginationInfo && paginationInfo.totalPages > 1 && (
              <div className="flex justify-center items-center gap-6 mt-16">
                <button
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-1.5 border border-gray-250 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer bg-white"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <span className="text-xs font-semibold text-gray-500">
                  Page {currentPage} of {paginationInfo.totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, paginationInfo.totalPages))}
                  disabled={currentPage === paginationInfo.totalPages}
                  className="flex items-center gap-1.5 border border-gray-250 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-xl text-xs font-bold transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer bg-white"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

          </section>
        )}
      </main>

      {/* Detail view Modal overlay for Newsletters */}
      <NewsletterModal
        issue={selectedNewsletter}
        onClose={() => setSelectedNewsletter(null)}
      />

      <Footer />
    </>
  );
}
