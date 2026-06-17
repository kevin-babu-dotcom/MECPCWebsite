'use client';

import React, { useState, useMemo } from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { Mail, Search, Award, Shield, User, GraduationCap, Users, X } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  email: string;
  linkedin: string;
  initials: string;
  gradient: string;
}

export default function About() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDeptFilter, setActiveDeptFilter] = useState('All');
  const [activeMemberName, setActiveMemberName] = useState<string | null>(null);

  // Principal Info
  const principal = {
    name: 'Dr. Jacob Thomas V.',
    role: 'Principal, Govt. Model Engineering College',
    email: 'principal@mec.ac.in',
    message: 'At Govt. Model Engineering College, we prioritize innovation, rigorous academic standards, and hands-on industrial projects. Our graduates are equipped with deep problem-solving skills, ethical values, and technical expertise that make them invaluable assets to any global organization. We welcome recruiters to engage with our talent pool and experience excellence first-hand.',
    initials: 'JT',
    gradient: 'from-blue-600 to-indigo-700'
  };

  // TPO Info
  const tpo = {
    name: 'Prof. Shailesh S.',
    role: 'Training & Placement Officer (TPO)',
    email: 'tpo@mec.ac.in',
    phone: '+91 94472 49042',
    message: 'The Placement Cell serves as a critical bridge between students and recruiters. We work continuously to identify industry trends and integrate them into our training programs, ensuring that our students are Day-1 ready for developers, research, and analyst roles. We look forward to establishing long-term, mutually beneficial relationships with our industry partners.',
    initials: 'SS',
    gradient: 'from-indigo-600 to-violet-700'
  };

  // 19 Student Members of the Placement Cell
  const studentMembers: TeamMember[] = [
    {
      name: 'Arjun K. S.',
      role: 'Student Coordinator',
      department: 'Computer Science & Engineering',
      email: 'arjun.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AK',
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      name: 'Riya Mary Joseph',
      role: 'Student Coordinator',
      department: 'Electronics & Communication',
      email: 'riya.pc@mec.ac.in',
      linkedin: '#',
      initials: 'RJ',
      gradient: 'from-emerald-500 to-teal-600'
    },
    {
      name: 'Gautham Krishna',
      role: 'Deputy Coordinator (Operations)',
      department: 'Computer Science & Engineering',
      email: 'gautham.pc@mec.ac.in',
      linkedin: '#',
      initials: 'GK',
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      name: 'Diya Susan',
      role: 'Deputy Coordinator (Relations)',
      department: 'Electronics & Communication',
      email: 'diya.pc@mec.ac.in',
      linkedin: '#',
      initials: 'DS',
      gradient: 'from-rose-500 to-pink-600'
    },
    {
      name: 'Joel Joseph',
      role: 'Treasurer & Systems Lead',
      department: 'Computer Science & Engineering',
      email: 'joel.pc@mec.ac.in',
      linkedin: '#',
      initials: 'JJ',
      gradient: 'from-violet-500 to-purple-600'
    },
    {
      name: 'Nidhi Sunil',
      role: 'Public Relations Officer',
      department: 'Electronics & Biomedical Engineering',
      email: 'nidhi.pc@mec.ac.in',
      linkedin: '#',
      initials: 'NS',
      gradient: 'from-amber-500 to-orange-600'
    },
    {
      name: 'Akhil Raj',
      role: 'Placement Representative',
      department: 'Mechanical Engineering',
      email: 'akhil.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AR',
      gradient: 'from-slate-600 to-slate-800'
    },
    {
      name: 'Anjali Nair',
      role: 'Placement Representative',
      department: 'Electrical & Electronics Engineering',
      email: 'anjali.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AN',
      gradient: 'from-teal-500 to-emerald-600'
    },
    {
      name: 'Devadutt P.',
      role: 'Web Operations Lead',
      department: 'Computer Science & Engineering',
      email: 'devadutt.pc@mec.ac.in',
      linkedin: '#',
      initials: 'DP',
      gradient: 'from-blue-600 to-cyan-600'
    },
    {
      name: 'Maria Rose',
      role: 'Placement Representative',
      department: 'Electronics & Communication',
      email: 'maria.pc@mec.ac.in',
      linkedin: '#',
      initials: 'MR',
      gradient: 'from-purple-500 to-indigo-600'
    },
    {
      name: 'Vivek Shenoy',
      role: 'Editorial & Content Lead',
      department: 'Computer Science & Engineering',
      email: 'vivek.pc@mec.ac.in',
      linkedin: '#',
      initials: 'VS',
      gradient: 'from-amber-500 to-yellow-600'
    },
    {
      name: 'Sneha Paul',
      role: 'Placement Representative',
      department: 'Electronics & Biomedical Engineering',
      email: 'sneha.pc@mec.ac.in',
      linkedin: '#',
      initials: 'SP',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      name: 'Rohit Nair',
      role: 'Placement Representative',
      department: 'Mechanical Engineering',
      email: 'rohit.pc@mec.ac.in',
      linkedin: '#',
      initials: 'RN',
      gradient: 'from-sky-500 to-blue-600'
    },
    {
      name: 'Aisha Jasmine',
      role: 'Placement Representative',
      department: 'Electrical & Electronics Engineering',
      email: 'aisha.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AJ',
      gradient: 'from-emerald-600 to-green-700'
    },
    {
      name: 'Sandra G.',
      role: 'Logistics Coordinator',
      department: 'Electronics & Communication',
      email: 'sandra.pc@mec.ac.in',
      linkedin: '#',
      initials: 'SG',
      gradient: 'from-violet-500 to-fuchsia-600'
    },
    {
      name: 'Sidharth M.',
      role: 'Placement Representative',
      department: 'Computer Science & Engineering',
      email: 'sidharth.pc@mec.ac.in',
      linkedin: '#',
      initials: 'SM',
      gradient: 'from-blue-600 to-violet-600'
    },
    {
      name: 'Anupama K.',
      role: 'Hospitality Lead',
      department: 'Electronics & Communication',
      email: 'anupama.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AK',
      gradient: 'from-rose-500 to-orange-500'
    },
    {
      name: 'Adarsh R.',
      role: 'Placement Representative',
      department: 'Computer Science & Engineering',
      email: 'adarsh.pc@mec.ac.in',
      linkedin: '#',
      initials: 'AR',
      gradient: 'from-cyan-600 to-teal-600'
    },
    {
      name: 'Fathima N.',
      role: 'Publicity Coordinator',
      department: 'Electronics & Communication',
      email: 'fathima.pc@mec.ac.in',
      linkedin: '#',
      initials: 'FN',
      gradient: 'from-indigo-500 to-purple-500'
    }
  ];

  // Unique departments for filter list
  const departments = ['All', 'Computer Science', 'Electronics', 'Electrical', 'Mechanical', 'Biomedical'];

  // Filter & Search Logic
  const filteredStudents = useMemo(() => {
    return studentMembers.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.role.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (activeDeptFilter === 'All') return matchesSearch;
      
      const matchesDept = student.department.toLowerCase().includes(activeDeptFilter.toLowerCase());
      return matchesSearch && matchesDept;
    });
  }, [searchQuery, activeDeptFilter]);

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24">
        {/* Background Grid Pattern */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="opacity-10"
        />

        {/* Hero Section */}
        <section className="relative pt-16 pb-12 text-center bg-[#0e1d3c] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12">
            <span className="text-blue-400 uppercase tracking-[0.25em] text-xs font-bold mb-3 block">
              Placement Cell Team
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-white">
              About the Placement Cell
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              Meet the advisory board and the dedicated student committee executing placement drives, training initiatives, and corporate relationships at Govt. Model Engineering College.
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />
        </section>

        {/* Advisory Board (Principal & TPO) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
              <Shield className="w-5 h-5 text-blue-600" /> Advisory & Administration
            </h2>
            <p className="text-gray-500 text-xs mt-1">Providing leadership and corporate vision to the cell</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Principal Card */}
            <div className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${principal.gradient} flex items-center justify-center text-white font-bold text-xl shadow-md`}>
                    {principal.initials}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> Patron
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{principal.name}</h3>
                    <p className="text-xs text-gray-500 font-semibold">{principal.role}</p>
                  </div>
                </div>
                <p className="text-gray-650 text-xs italic leading-relaxed bg-blue-50/30 p-4 rounded-2xl border border-blue-100/30">
                  "{principal.message}"
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100 mt-6 flex items-center justify-between text-xs">
                <span className="text-gray-400 font-semibold flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-gray-300" /> {principal.email}
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Patron
                </span>
              </div>
            </div>

            {/* TPO Card */}
            <div className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tpo.gradient} flex items-center justify-center text-white font-bold text-xl shadow-md`}>
                    {tpo.initials}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-600 flex items-center gap-1">
                      <Shield className="w-3.5 h-3.5" /> Operations Head
                    </span>
                    <h3 className="text-xl font-bold text-gray-900">{tpo.name}</h3>
                    <p className="text-xs text-gray-500 font-semibold">{tpo.role}</p>
                  </div>
                </div>
                <p className="text-gray-650 text-xs italic leading-relaxed bg-indigo-50/30 p-4 rounded-2xl border border-indigo-100/30">
                  "{tpo.message}"
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100 mt-6 flex flex-wrap gap-4 items-center justify-between text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-gray-400 font-semibold flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-gray-300" /> {tpo.email}
                  </span>
                  <span className="text-gray-500 font-semibold">
                    📞 {tpo.phone}
                  </span>
                </div>
                <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  TPO
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Student Committee */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-2">
              <Users className="w-5 h-5 text-blue-600" /> Student Executive Committee
            </h2>
            <p className="text-gray-500 text-xs mt-1">19 members representing engineering departments, updated annually</p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-150 shadow-sm">
            {/* Dept Tabs */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setActiveDeptFilter(dept)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    activeDeptFilter === dept
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {dept === 'All' ? 'All Members' : dept}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search member or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-250 rounded-xl text-xs focus:outline-none focus:border-blue-500 focus:bg-white text-gray-800 transition"
              />
            </div>
          </div>

          {/* Student Grid */}
          {filteredStudents.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredStudents.map((member, index) => (
                <div
                  key={index}
                  onClick={() => setActiveMemberName(activeMemberName === member.name ? null : member.name)}
                  className={`group relative bg-white rounded-2xl border border-gray-150 p-8 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.03)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden min-h-[320px] ${
                    activeMemberName === member.name ? 'ring-2 ring-blue-500 shadow-[0_12px_30px_rgba(37,99,235,0.15)]' : ''
                  }`}
                >
                  <div className="flex flex-col items-center text-center space-y-5">
                    {/* Circle initials representation - Larger and Centered */}
                    <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-bold text-2xl shadow-md group-hover:scale-105 transition-transform duration-300`}>
                      {member.initials}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors leading-tight text-base">
                        {member.name}
                      </h4>
                      <p className="text-xs text-gray-500 font-semibold mt-1">{member.role}</p>
                    </div>

                    <div className="w-full bg-gray-50/50 p-3 rounded-xl border border-gray-100/70">
                      <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wide flex items-center justify-center gap-1">
                        <GraduationCap className="w-3.5 h-3.5 text-gray-300" /> B.Tech Course
                      </div>
                      <p className="text-xs text-gray-700 font-semibold truncate mt-0.5">
                        {member.department}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100 mt-5 flex justify-center text-xs text-blue-600 font-bold group-hover:underline">
                    View Details
                  </div>

                  {/* Frosted Glassmorphism Overlay */}
                  <div
                    className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-6 bg-slate-900/90 backdrop-blur-md text-white transition-all duration-300 ${
                      activeMemberName === member.name ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation(); // prevent triggering parent onClick again
                    }}
                  >
                    {/* Close button */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveMemberName(null);
                      }}
                      className="absolute top-4 right-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
                    >
                      <X className="w-4 h-4" />
                    </button>

                    <div className="text-center space-y-4 w-full">
                      <h5 className="font-bold text-sm text-blue-300 uppercase tracking-wider">Contact & Info</h5>
                      
                      <div className="space-y-3">
                        <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex flex-col items-center">
                          <span className="text-[9px] text-gray-400 uppercase font-bold tracking-wide">Course</span>
                          <span className="text-xs font-semibold text-gray-200 mt-0.5">{member.department}</span>
                        </div>

                        <a
                          href={`mailto:${member.email}`}
                          className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition text-gray-200 hover:text-white"
                        >
                          <Mail className="w-4 h-4 text-blue-400" />
                          <span className="truncate max-w-[180px]">{member.email}</span>
                        </a>

                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition text-gray-200 hover:text-white"
                        >
                          <svg className="w-4 h-4 fill-current text-blue-400" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                          </svg>
                          <span>LinkedIn Profile</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
              <User className="w-8 h-8 text-gray-400 mx-auto mb-2" />
              <p className="text-gray-600 text-xs font-semibold">No committee members found</p>
              <p className="text-[10px] text-gray-400 mt-1">Try resetting the department filter or search query</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
