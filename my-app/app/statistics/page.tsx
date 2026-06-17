'use client';

import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import PlacementTrends from '@/app/components/PlacementTrends';
import { Award, Briefcase, GraduationCap, TrendingUp, ShieldCheck, Cpu, Zap, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Statistics() {
  const metrics = [
    {
      id: 1,
      title: 'Highest Package',
      value: '12 LPA',
      description: 'Offered by top-tier tech firms',
      icon: Award,
      color: 'text-amber-500 bg-amber-50 border-amber-100',
    },
    {
      id: 2,
      title: 'Average Package',
      value: '8 LPA',
      description: 'Steady year-on-year growth',
      icon: TrendingUp,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      id: 3,
      title: 'Placement Rate',
      value: '95%+',
      description: 'Consistent across major branches',
      icon: GraduationCap,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      id: 4,
      title: 'Recruiting Partners',
      value: '150+',
      description: 'MNCs and rising startups',
      icon: Briefcase,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-100',
    },
  ];

  const branchStats = [
    {
      name: 'Computer Science & Engineering',
      rate: '100%',
      icon: Cpu,
      color: 'from-blue-500 to-indigo-600',
      avgSalary: '8.5 LPA',
    },
    {
      name: 'Electronics & Communication',
      rate: '96%',
      icon: Zap,
      color: 'from-purple-500 to-pink-600',
      avgSalary: '7.8 LPA',
    },
    {
      name: 'Electrical & Electronics',
      rate: '92%',
      icon: Zap,
      color: 'from-amber-500 to-orange-600',
      avgSalary: '6.8 LPA',
    },
    {
      name: 'Mechanical Engineering',
      rate: '90%',
      icon: Settings,
      color: 'from-emerald-500 to-teal-600',
      avgSalary: '6.5 LPA',
    },
  ];

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-16">
        {/* Background Pattern for Entire Page */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="opacity-10"
        />

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          
          {/* Hero Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Stats
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight tracking-tight mb-4">
              Placements Trends
            </h1>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
              Year-on-year growth across placements, package and recruiting patterns
            </p>
          </div>

          {/* Interactive Graph Section */}
          <section className="mb-20">
            <PlacementTrends />
          </section>

          {/* Key Metrics Grid */}
          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900">Key Achievements</h2>
              <p className="text-gray-500 mt-2">Overall placement milestones of recent graduating batches</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.id}
                    className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl border ${m.color}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-gray-900 mb-1">{m.value}</div>
                      <div className="font-semibold text-gray-800 text-sm mb-1">{m.title}</div>
                      <p className="text-gray-500 text-xs">{m.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Branch-wise Placement Section */}
          <section className="mb-20">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900">Branch-wise Breakdown</h2>
              <p className="text-gray-500 mt-2">Placement performance across different engineering disciplines</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {branchStats.map((branch, idx) => {
                const Icon = branch.icon;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow flex items-start gap-5"
                  >
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${branch.color} text-white`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 text-lg mb-1 leading-snug">{branch.name}</h3>
                      <div className="flex items-baseline gap-4 mt-3">
                        <div>
                          <span className="text-xs text-gray-400 block font-semibold uppercase">Placement Rate</span>
                          <span className="text-2xl font-bold text-gray-950">{branch.rate}</span>
                        </div>
                        <div className="h-8 w-px bg-gray-200 self-end"></div>
                        <div>
                          <span className="text-xs text-gray-400 block font-semibold uppercase">Avg. Salary</span>
                          <span className="text-lg font-bold text-blue-600">{branch.avgSalary}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Role and Responsibilities / Contact CGPU footer section */}
          <section className="bg-gray-50 rounded-3xl border border-gray-100 p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Career Guidance & Placement Unit</h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  The CGPU is dedicated to bridging the gap between academic excellence and professional success.
                  We provide personalized counseling, mock interview prep, and manage corporate relations to support
                  every student's journey.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/recruiters"
                    className="bg-blue-600 text-white hover:bg-blue-700 px-5 py-2.5 rounded-lg text-sm font-semibold transition"
                  >
                    View Recruiters
                  </Link>
                  <Link
                    href="/about-college"
                    className="border border-gray-300 text-gray-700 hover:bg-gray-100 px-5 py-2.5 rounded-lg text-sm font-semibold bg-white transition"
                  >
                    About College
                  </Link>
                </div>
              </div>
              <div className="border-t md:border-t-0 md:border-l border-gray-200 pt-6 md:pt-0 md:pl-8 flex flex-col justify-center">
                <h4 className="font-bold text-gray-900 mb-4">Contact CGPU</h4>
                <div className="space-y-3 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold text-gray-800">Phone:</span> +91 99999 99999
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">Email:</span> placement@college.ac.in
                  </p>
                  <p>
                    <span className="font-semibold text-gray-800">Location:</span> Main Block, MEC
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
