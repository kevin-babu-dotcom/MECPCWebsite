'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';
import { fetchPlacementSummary, fetchInternshipSummary, type YearlyBranchSummary } from './statisticsService';

type TrendTab = 'placements' | 'internships';

export default function PlacementTrends() {
  const [activeTab, setActiveTab] = useState<TrendTab>('placements');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const [placementSummary, setPlacementSummary] = useState<YearlyBranchSummary[]>([]);
  const [internshipSummary, setInternshipSummary] = useState<YearlyBranchSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadSummaries() {
      try {
        const [placements, internships] = await Promise.all([
          fetchPlacementSummary(),
          fetchInternshipSummary(),
        ]);
        if (isMounted) {
          setPlacementSummary(placements);
          setInternshipSummary(internships);
        }
      } catch (err) {
        if (isMounted) setError('Failed to load placement statistics.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadSummaries();
    return () => {
      isMounted = false;
    };
  }, []);

  const unit = 'students';
  const data = (activeTab === 'placements' ? placementSummary : internshipSummary).map((row) => ({
    year: String(row.year),
    value: row.total,
  }));

  if (loading) {
    return (
      <div className="w-full flex flex-col items-center justify-center gap-3 py-24">
        <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
        <span className="text-sm font-semibold text-gray-500">Loading placement trends...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full text-center py-24 text-sm text-red-600 font-semibold">{error}</div>
    );
  }

  if (data.length < 2) {
    return (
      <div className="w-full flex flex-col items-center gap-10">
        <div className="w-full max-w-4xl bg-white rounded-3xl border border-gray-100 p-12 shadow-[0_20px_50px_rgba(59,130,246,0.08)] text-center text-gray-500 text-sm font-semibold">
          Not enough yearly data yet to plot a trend. Add records via Django Admin.
        </div>
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('placements')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === 'placements'
                ? 'bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)]'
                : 'bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            Total Placements
          </button>
          <button
            onClick={() => setActiveTab('internships')}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === 'internships'
                ? 'bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)]'
                : 'bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            Total Internships
          </button>
        </div>
      </div>
    );
  }

  // Calculate dynamic boundaries
  const values = data.map((d) => d.value);
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  
  // Create clean Y-axis bounds
  const yMin = Math.max(0, Math.floor(minVal) - 1);
  const yMax = Math.ceil(maxVal) + 1;
  const yRange = yMax - yMin;

  // Generate Y-axis grid ticks
  const yTicks: number[] = [];
  for (let i = yMin; i <= yMax; i++) {
    yTicks.push(i);
  }

  // SVG parameters
  const svgWidth = 800;
  const svgHeight = 400;
  const paddingLeft = 60;
  const paddingRight = 40;
  const paddingTop = 40;
  const paddingBottom = 60;

  const plotWidth = svgWidth - paddingLeft - paddingRight;
  const plotHeight = svgHeight - paddingTop - paddingBottom;

  // Map data to SVG coordinates
  const points = data.map((d, index) => {
    const x = paddingLeft + (index / (data.length - 1)) * plotWidth;
    const y = paddingTop + plotHeight - ((d.value - yMin) / yRange) * plotHeight;
    return { x, y, year: d.year, value: d.value };
  });

  // SVG Line path
  const linePath = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(' ');

  // SVG Area path for gradient fill
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${paddingTop + plotHeight} L ${points[0].x} ${paddingTop + plotHeight} Z`;

  return (
    <div className="w-full flex flex-col items-center gap-10">
      {/* Chart Container */}
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-[0_20px_50px_rgba(59,130,246,0.08)]">
        <div className="relative w-full overflow-x-auto">
          {/* Constrain height and set a minimum width to ensure readability on small screens */}
          <div className="min-w-[650px] w-full h-[350px]">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-full overflow-visible"
            >
              {/* Gradients */}
              <defs>
                <linearGradient id="chart-glow-gradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Horizontal Grid Lines & Y-Axis Labels */}
              {yTicks.map((tick, index) => {
                const y = paddingTop + plotHeight - ((tick - yMin) / yRange) * plotHeight;
                return (
                  <g key={`grid-${tick}`}>
                    <line
                      x1={paddingLeft}
                      y1={y}
                      x2={svgWidth - paddingRight}
                      y2={y}
                      stroke="#f1f5f9"
                      strokeWidth={1}
                    />
                    <text
                      x={paddingLeft - 16}
                      y={y + 5}
                      textAnchor="end"
                      className="fill-gray-400 text-sm font-medium select-none"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* X-Axis Labels */}
              {points.map((p, index) => (
                <text
                  key={`year-${index}`}
                  x={p.x}
                  y={svgHeight - paddingBottom + 30}
                  textAnchor="middle"
                  className="fill-gray-400 text-sm font-semibold select-none"
                >
                  {p.year}
                </text>
              ))}

              {/* Hover Indicator Vertical Line */}
              {hoveredIndex !== null && (
                <line
                  x1={points[hoveredIndex].x}
                  y1={points[hoveredIndex].y}
                  x2={points[hoveredIndex].x}
                  y2={paddingTop + plotHeight}
                  stroke="#93c5fd"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />
              )}

              {/* Area path (filled gradient) */}
              <motion.path
                d={areaPath}
                fill="url(#chart-glow-gradient)"
                initial={false}
                animate={{ d: areaPath }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />

              {/* Line path */}
              <motion.path
                d={linePath}
                fill="none"
                stroke="#3b82f6"
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={{ d: linePath }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
              />

              {/* Interactive Data Point Dots */}
              {points.map((p, index) => (
                <g key={`dot-${index}`}>
                  {/* Outer glow ring (visible on hover) */}
                  {hoveredIndex === index && (
                    <circle
                      cx={p.x}
                      cy={p.y}
                      r={10}
                      fill="#3b82f6"
                      opacity={0.15}
                      className="pointer-events-none"
                    />
                  )}
                  {/* Point circle */}
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r={5}
                    fill="#3b82f6"
                    stroke="#ffffff"
                    strokeWidth={2.5}
                    animate={{
                      cx: p.x,
                      cy: p.y,
                      scale: hoveredIndex === index ? 1.3 : 1
                    }}
                    transition={{ duration: 0.3, type: 'spring', stiffness: 200 }}
                    className="pointer-events-none"
                  />
                  {/* Transparent hover target */}
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r={24}
                    fill="transparent"
                    pointerEvents="all"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                </g>
              ))}

              {/* SVG Tooltip */}
              {hoveredIndex !== null && (
                <g
                  transform={`translate(${points[hoveredIndex].x}, ${points[hoveredIndex].y - 16})`}
                  className="pointer-events-none"
                >
                  {/* Tooltip Background Card */}
                  <rect
                    x={-55}
                    y={-46}
                    width={110}
                    height={40}
                    rx={8}
                    fill="#0f172a"
                    className="shadow-xl"
                  />
                  {/* Tooltip Arrow */}
                  <polygon
                    points="-6,-6 6,-6 0,0"
                    fill="#0f172a"
                  />
                  {/* Tooltip Text */}
                  <text
                    x={0}
                    y={-28}
                    textAnchor="middle"
                    className="fill-white text-xs font-bold font-sans"
                  >
                    {points[hoveredIndex].value} {unit}
                  </text>
                  <text
                    x={0}
                    y={-14}
                    textAnchor="middle"
                    className="fill-gray-400 text-[10px] font-medium font-sans"
                  >
                    Year {points[hoveredIndex].year}
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>
      </div>

      {/* Selector Pills */}
      <div className="flex gap-4">
        <button
          onClick={() => setActiveTab('placements')}
          className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
            activeTab === 'placements'
              ? 'bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)]'
              : 'bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          Total Placements
        </button>
        <button
          onClick={() => setActiveTab('internships')}
          className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${
            activeTab === 'internships'
              ? 'bg-[#2563eb] text-white shadow-[0_4px_12px_rgba(37,99,235,0.25)]'
              : 'bg-white text-gray-900 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
          }`}
        >
          Total Internships
        </button>
      </div>
    </div>
  );
}
