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
import SnapshotModal from './components/SnapshotModal';
import EmptyState from './components/EmptyState';

import { 
  FileText, 
  BookOpen, 
  ImageIcon, 
  Search, 
  Loader2, 
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Download,
  Maximize2,
  X
} from 'lucide-react';

const LinkedinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={`${className} fill-current`} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

export default function Highlights() {
  const [activeTab, setActiveTab] = useState<'brochures' | 'newsletters' | 'snapshots'>('brochures');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Data State
  const [brochuresData, setBrochuresData] = useState<PaginatedResponse<PlacementBrochure> | null>(null);
  const [featuredBrochure, setFeaturedBrochure] = useState<PlacementBrochure | null>(null);
  
  const [newslettersData, setNewslettersData] = useState<PaginatedResponse<MecianIssue> | null>(null);
  const [featuredNewsletter, setFeaturedNewsletter] = useState<MecianIssue | null>(null);
  
  const [snapshotsData, setSnapshotsData] = useState<PaginatedResponse<Snapshot> | null>(null);
  const [featuredSnapshot, setFeaturedSnapshot] = useState<Snapshot | null>(null);

  // Pagination / Filters
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 8;

  // Loading & Error States
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Modal / Lightbox states
  const [selectedNewsletter, setSelectedNewsletter] = useState<MecianIssue | null>(null);
  const [zoomSnapshot, setZoomSnapshot] = useState<Snapshot | null>(null);

  // Ensures pressing the ESC key closes the active modal view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedNewsletter(null);
        setZoomSnapshot(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDownloadImage = async (imageUrl: string, filename: string) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading the image:', error);
      window.open(imageUrl, '_blank');
    }
  };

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

  const tabs = [
    { id: 'brochures', label: 'Placement Brochures', icon: BookOpen },
    { id: 'newsletters', label: 'The MECians', icon: FileText },
    { id: 'snapshots', label: "Snapshots", icon: ImageIcon },
  ];

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError(null);
      try {
        if (activeTab === 'brochures') {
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
          if (currentPage === 1) {
            const featuredRes = await fetchSnapshots({ page: 1, pageSize: 1, isFeatured: true });
            setFeaturedSnapshot(featuredRes.items[0] || null);
          }
          const snapshotsRes = await fetchSnapshots({ 
            page: currentPage, 
            pageSize: PAGE_SIZE, 
            search: searchQuery,
            isFeatured: false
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

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId as 'brochures' | 'newsletters' | 'snapshots');
    setCurrentPage(1);
    setSearchQuery('');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  const paginationInfo = useMemo(() => {
    if (activeTab === 'brochures') return brochuresData;
    if (activeTab === 'newsletters') return newslettersData;
    return snapshotsData;
  }, [activeTab, brochuresData, newslettersData, snapshotsData]);

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24 flex flex-col min-h-screen">
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        />

        <section className="relative pt-20 pb-16 text-center bg-[#0e1d3c] text-white overflow-hidden z-10">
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

        <div className="relative z-10">
          <TabNavigation
            options={tabs}
            activeTabId={activeTab}
            onChange={handleTabChange}
          />
        </div>

        {activeTab !== 'snapshots' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 relative z-10 w-full">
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

        {loading && (
          <div className="flex-1 flex flex-col items-center justify-center py-24 gap-3">
            <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
            <span className="text-sm font-semibold text-gray-500">Loading publications...</span>
          </div>
        )}

        {!loading && error && (
          <div className="max-w-md mx-auto p-6 bg-red-50 border border-red-150 rounded-2xl flex flex-col items-center text-center gap-3 mt-12 relative z-10">
            <AlertCircle className="w-10 h-10 text-red-500" />
            <h3 className="font-bold text-red-800">Connection Error</h3>
            <p className="text-xs text-red-700">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1">

            {/* TAB 1: Placement Brochures */}
            {activeTab === 'brochures' && brochuresData && (
              <div className="space-y-12">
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

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Brochure Archive</h3>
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
                {currentPage === 1 && featuredNewsletter && !searchQuery && (
                  <div 
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      if (target.closest('a') || target.closest('button')) return;
                      setSelectedNewsletter(featuredNewsletter);
                    }}
                    className="cursor-pointer group"
                    title="Click to view edition details"
                  >
                    <FeaturedContent
                      item={featuredNewsletter}
                      categoryLabel="Latest Issue"
                      metaText={featuredNewsletter.date}
                      pdfUrl={featuredNewsletter.pdfUrl}
                      description="Explore institutional reviews, student achievements, and active recruiter timelines published in the latest volume of The MECian."
                      accentColor="blue"
                      onThumbnailGenerated={handleThumbnailGenerated}
                    />
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-6 tracking-tight">Past Editions</h3>
                  {newslettersData.items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {newslettersData.items.map((issue) => (
                        <ContentCard
                          key={issue.id}
                          item={issue}
                          metaText={issue.date}
                          pdfUrl={issue.pdfUrl}
                          onCardClick={() => setSelectedNewsletter(issue)}
                          actionLabel="View Edition"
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

            {/* TAB 3: Snapshots */}
            {activeTab === 'snapshots' && snapshotsData && (
              <div className="py-4 space-y-12">
                
                {currentPage === 1 && featuredSnapshot && !searchQuery && (
                  <div 
                    onClick={(e) => {
                      const target = e.target as HTMLElement;
                      if (target.closest('a') || target.closest('button')) return;
                      setZoomSnapshot(featuredSnapshot);
                    }}
                    className="cursor-pointer group"
                    title="Click to view full snapshot"
                  >
                    <FeaturedContent
                      item={{
                        ...featuredSnapshot,
                        thumbnailUrl: featuredSnapshot.imageUrl 
                      }}
                      categoryLabel="Featured Snapshot"
                      metaText={new Date(featuredSnapshot.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
                      description="Live metric recaps and highlight logs showcasing placement data distributions and major industrial corporate milestones."
                      accentColor="indigo"
                      onThumbnailGenerated={handleThumbnailGenerated}
                    >
                      {featuredSnapshot.linkedinUrl && (
                        <a
                          href={featuredSnapshot.linkedinUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 bg-[#0A66C2] hover:bg-[#084d92] text-white px-5 py-3 rounded-xl text-xs font-bold transition shadow-sm active:scale-98"
                        >
                          <LinkedinIcon className="w-4 h-4" /> Visit LinkedIn Post
                        </a>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadImage(
                            featuredSnapshot.imageUrl,
                            `${featuredSnapshot.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png`
                          );
                        }}
                        className="flex items-center gap-2 bg-gray-50 hover:bg-blue-600 hover:text-white border border-gray-200 hover:border-transparent text-gray-700 px-5 py-3 rounded-xl text-xs font-bold transition shadow-sm active:scale-98 cursor-pointer"
                      >
                        <Download className="w-4 h-4" /> Download Snapshot
                      </button>
                    </FeaturedContent>
                  </div>
                )}

                <div>
                  {(currentPage > 1 || featuredSnapshot || searchQuery) && (
                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2 tracking-tight">
                      <span className="inline-block w-1.5 h-5 bg-[#0e1d3c] rounded-full" />
                      {searchQuery ? 'Search Results' : 'Gallery Archive'}
                    </h3>
                  )}
                  {snapshotsData.items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                      {snapshotsData.items.map((snap) => (
                        <div
                          key={snap.id}
                          className="group bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-[0_2px_12px_rgba(14,29,60,0.01)] hover:shadow-[0_16px_32px_rgba(14,29,60,0.04)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
                        >
                          <div className="space-y-4">
                            <div 
                              onClick={() => setZoomSnapshot(snap)}
                              className="relative aspect-[1.25] bg-gray-50 border-b border-gray-100 flex items-center justify-center overflow-hidden cursor-zoom-in"
                            >
                              <img
                                src={snap.imageUrl}
                                alt={snap.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/15 transition-colors duration-300 flex items-center justify-center">
                                <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100 drop-shadow-md" />
                              </div>
                            </div>

                            <div className="px-5 space-y-1.5">
                              <div className="flex items-center text-[10px] text-gray-400 font-bold tracking-wide uppercase gap-1">
                                <Calendar className="w-3.5 h-3.5 text-gray-300" />
                                {new Date(snap.date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' })}
                              </div>
                              <h4 className="font-bold text-slate-800 text-xs md:text-sm leading-snug group-hover:text-blue-600 transition-colors line-clamp-2 tracking-tight">
                                {snap.title}
                              </h4>
                            </div>
                          </div>

                          <div className="px-5 pb-5 pt-4 mt-2 flex gap-2">
                            {snap.linkedinUrl && (
                              <a
                                href={snap.linkedinUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-1.5 flex-grow bg-blue-50 text-blue-700 hover:bg-[#0A66C2] hover:text-white border border-blue-100 hover:border-transparent py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-3xs"
                              >
                                <LinkedinIcon className="w-3.5 h-3.5" /> Link
                              </a>
                            )}
                            <button
                              onClick={() =>
                                handleDownloadImage(
                                  snap.imageUrl,
                                  `${snap.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.png`
                                )
                              }
                              className={`flex items-center justify-center gap-1.5 ${
                                snap.linkedinUrl ? 'flex-grow' : 'w-full'
                              } bg-gray-50 hover:bg-gray-150 border border-gray-200 text-slate-700 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 shadow-3xs cursor-pointer`}
                            >
                              <Download className="w-3.5 h-3.5" /> Download
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      {!featuredSnapshot && (
                        <EmptyState
                          icon={ImageIcon}
                          title="No Snapshots Available"
                          description="Visual timeline recaps, statistics cards, and event snapshot images managed via Django Admin will appear here."
                        />
                      )}
                    </div>
                  )}
                </div>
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

      {/* CHANGED: Detail View Lightbox Overlay Backdrop for Snapshots - MECian Layout */}
      <SnapshotModal
        snapshot={zoomSnapshot}
        onClose={() => setZoomSnapshot(null)}
        handleDownloadImage={handleDownloadImage}
      />

      {/* Detail view Modal overlay for Newsletters */}
      <NewsletterModal
        issue={selectedNewsletter}
        onClose={() => setSelectedNewsletter(null)}
      />

      <Footer />
    </>
  );
}