'use client';

import React, { useState } from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { Mail, Search, Award, Shield, User, Users, X } from 'lucide-react';
import Image from 'next/image';

interface TeamMember {
  name: string;
  role: string;
  department: string;
  email: string;
  linkedin: string;
  initials: string;
  gradient: string;
  image?: string; // New optional image property
}

export default function About() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMemberName, setActiveMemberName] = useState<string | null>(null);

  // Principal Info
  const principal = {
    name: 'Dr. Jayachandran E. S.',
    role: 'Principal, Govt. Model Engineering College',
    email: 'principal@mec.ac.in',
    message: 'Since the establishment, Govt. Model Engineering College has been recognised as a reputed institution, producing highly competent engineerswith significant contributions across industries. The campus nurtures aculture of professionalism and excellence, equipping students to develop  advanced technical expertise. Mentorship and guidance provided by the alumni network enables students to navigate real world challenges.',
    initials: 'JT',
    gradient: 'from-blue-600 to-indigo-700',
    image: '/profilepics/Principal.png'
  };

  // TPO Info
  const tpo = {
    name: 'Ms. Aparnadevi P S',
    role: 'Training & Placement Officer (TPO)',
    email: 'pc@mec.ac.in',
    phone: '+91 94472 49042',
    message: 'Government Model Engineering College focuses on developing technically strong and industry-ready graduates. Students are encouraged to go beyond coursework and build a strong foundation in engineering andscience, attracting leading companies to the campus. Corporatepartnerships provide early exposure to professional environments, whilestudent-run clubs support practical learning and skill development..',
    initials: 'AP',
    gradient: 'from-indigo-600 to-violet-700',
    image: '/profilepics/TPO.png'
  };

  // 19 Student Members of the Placement Cell
  const studentMembers: TeamMember[] = [
    {
      name: 'Krishnaprasad S',
      role: 'Placement Cell Chairperson',
      department: 'B.Tech',
      email: 'krishnaprasads@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/krishnaprasad787',
      initials: 'KS',
      gradient: 'from-teal-500 to-emerald-600',
      image: '/profilepics/krishnaprasad.jpeg'
    },
    {
      name: 'Sanganidhi Santhosh',
      role: 'Placement Cell Vice Chairperson',
      department: 'B.Tech',
      email: 'sanganidhisanthosh@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/sanganidhi',
      initials: 'SS',
      gradient: 'from-rose-500 to-orange-500',
      image: '/profilepics/sanganidhisanthosh.jpeg'
    },
    {
      name: 'Ron Ebenezer Abraham',
      role: 'Placement Cell Financial Coordinator',
      department: 'B.Tech',
      email: 'ronebenezerabraham@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/ron-ebenezer-abraham',
      initials: 'RA',
      gradient: 'from-violet-500 to-fuchsia-600',
      image: '/profilepics/ronebenezerabraham.jpeg'
    },
    {
      name: 'Abhinav P S',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'abhinavps@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/abhinav-p-s-059179284',
      initials: 'AP',
      gradient: 'from-cyan-500 to-blue-600',
      image: '/profilepics/abhinavps.jpeg' // e.g., '/images/team/abhinav.jpg'
    },
    {
      name: 'Adil Saquif',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'adilsaquif@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/saqiii',
      initials: 'AS',
      gradient: 'from-emerald-500 to-teal-600',
      image: '/profilepics/adil.jpeg' 
    },
    {
      name: 'Alfred Biju',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'alfredbiju@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/alfredbijum',
      initials: 'AB',
      gradient: 'from-blue-500 to-indigo-600',
      image: '/profilepics/alfredbiju.jpeg'
    },
    {
      name: 'Devika S S',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'devikass@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/devika-s-s-04892b291',
      initials: 'DS',
      gradient: 'from-rose-500 to-pink-600',
      image: '/profilepics/devikass.jpeg'
    },
    {
      name: 'Diya Binesh',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'diyabinesh@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/diya-binesh-b55b75292',
      initials: 'DB',
      gradient: 'from-violet-500 to-purple-600',
      image: '/profilepics/diyabinesh.png'
    },
    {
      name: 'Diya Martin',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'diyamartin@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/diya-martin-0552a43b4',
      initials: 'DM',
      gradient: 'from-amber-500 to-orange-600',
      image: '/profilepics/diyamartin.jpeg'
    },
    {
      name: 'Kevin Babu',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'kevinbabu@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/kevin-babu-960742172',
      initials: 'KB',
      gradient: 'from-slate-600 to-slate-800',
      image: '/profilepics/kevinbabu1.jpeg'
    },
    
    {
      name: 'Midhun U',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'midhunu@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/midhun-u-a00488283',
      initials: 'MU',
      gradient: 'from-blue-600 to-cyan-600',
      image: '/profilepics/midhunu.jpeg'
    },
    {
      name: 'Aadil Aafil',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'muhammedaadilaafilb@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/muhammedaadilaafilb',
      initials: 'AA',
      gradient: 'from-purple-500 to-indigo-600',
      image: '/profilepics/aadilaafilb.jpeg'
    },
    {
      name: 'Neelaja Joshi',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'neelajajoshi@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/neelaja-joshi-b14403319',
      initials: 'NJ',
      gradient: 'from-amber-500 to-yellow-600',
      image: '/profilepics/neelaja.jpeg'
    },
    {
      name: 'Neeraja Sunitha Nair',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'neerajasunithanair@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/neeraja-sunitha-nair-855896292',
      initials: 'NN',
      gradient: 'from-pink-500 to-rose-600',
      image: '/profilepics/neeraja.jpeg'
    },
    {
      name: 'Niyas Ali K A',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'niyasalika@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/niyas-ali-a45a64292  ',
      initials: 'NA',
      gradient: 'from-sky-500 to-blue-600',
      image: '/profilepics/niyasalika.jpg'
    },
    {
      name: 'Pranav Narayanan M',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'pranavnarayananm@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/pranav-narayanan-m-3315a22bb',
      initials: 'PN',
      gradient: 'from-emerald-600 to-green-700',
      image: '/profilepics/pranavnarayananm.jpeg'
    },
    
    {
      name: 'Sahva C',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'sahvac@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/sahva-c',
      initials: 'SC',
      gradient: 'from-blue-600 to-violet-600',
      image: '/profilepics/sahvac.jpeg'
    },
    
    {
      name: 'Shona Maria Legy',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'shonamarialegy@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/shona-legy',
      initials: 'SM',
      gradient: 'from-cyan-600 to-teal-600',
      image: '/profilepics/shonamarialegy.jpeg'
    },
    {
      name: 'Thomas Tharakan',
      role: 'Placement Cell Coordinator',
      department: 'B.Tech',
      email: 'thomastharakan@mec.ac.in',
      linkedin: 'https://www.linkedin.com/in/thomas-tharakan-311b47292',
      initials: 'TT',
      gradient: 'from-indigo-500 to-purple-500',
      image: '/profilepics/thomastharakan.jpeg'
    }
  ];

  // Search Logic
  const filteredStudents = studentMembers.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      student.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden pb-24">
        {/* Hero Section */}
          {/* Background Grid Pattern */}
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
              Placement Cell Team
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white [text-shadow:0_2px_4px_rgba(14,29,60,0.04),0_12px_24px_rgba(14,29,60,0.06)]">
              About the Placement Cell
            </h1>
            <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed opacity-90">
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
                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                  <div className="w-32 h-32 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 relative rounded-2xl overflow-hidden shadow-md shrink-0">
                    {principal.image ? (
                      <Image src={principal.image} alt={principal.name} fill className="object-cover" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${principal.gradient} flex items-center justify-center text-white font-bold text-xl`}>
                        {principal.initials}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 flex items-center justify-center sm:justify-start gap-1 mb-1">
                      <Award className="w-3.5 h-3.5" /> Director
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug">{principal.name}</h3>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">{principal.role}</p>
                  </div>
                </div>
                <p className="text-gray-650 text-xs italic leading-relaxed bg-blue-50/30 p-4 rounded-2xl border border-blue-100/30">
                  &ldquo;{principal.message}&rdquo;
                </p>
              </div>
              <div className="pt-6 border-t border-gray-100 mt-6 flex items-center justify-between text-xs">
                <span className="text-gray-400 font-semibold flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-gray-300" /> {principal.email}
                </span>
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Director
                </span>
              </div>
            </div>
 
            {/* TPO Card */}
            <div className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-md transition duration-300 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start text-center sm:text-left">
                  <div className="w-32 h-32 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 relative rounded-2xl overflow-hidden shadow-md shrink-0">
                    {tpo.image ? (
                      <Image src={tpo.image} alt={tpo.name} fill className="object-cover" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${tpo.gradient} flex items-center justify-center text-white font-bold text-xl`}>
                        {tpo.initials}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-600 flex items-center justify-center sm:justify-start gap-1 mb-1">
                      <Shield className="w-3.5 h-3.5" /> Operations Head
                    </span>
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-snug">{tpo.name}</h3>
                    <p className="text-xs text-gray-500 font-semibold mt-0.5">{tpo.role}</p>
                  </div>
                </div>
                <p className="text-gray-650 text-xs italic leading-relaxed bg-blue-50/30 p-4 rounded-2xl border border-blue-100/30">
                  &ldquo;{tpo.message}&rdquo;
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
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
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

          {/* Search Controls */}
          <div className="flex justify-center mx-auto max-w-md items-center mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-150 shadow-sm">
            {/* Search Input */}
            <div className="relative flex items-center justify-center w-full max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search member or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-gray-250 rounded-xl text-xs focus:outline-none focus:border-blue-500 focus:bg-white text-gray-800 transition shadow-sm"
              />
            </div>
          </div>

          {/* Student Grid */}
          {filteredStudents.length > 0 ? (
            <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 py-10 gap-8">
              {filteredStudents.map((member, index) => (
                <div
                  key={index}
                  onClick={() => setActiveMemberName(activeMemberName === member.name ? null : member.name)}
                  className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:ring-2 py-10 hover:ring-blue-900 transition-all duration-300 cursor-pointer h-[300px] ${
                    activeMemberName === member.name ? 'ring-2 ring-blue-700 shadow-blue-500/20' : ''
                  }`}
                >
                  {/* Background Layer: Image or Fallback Gradient */}
                  <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110  group-hover:rotate-1">
                    {member.image ? (
                      <Image src={member.image} alt={member.name} fill className="object-cover" />
                    ) : (
                      <div className={`w-full  h-full bg-gradient-to-br ${member.gradient} flex items-center justify-center`}>
                         <span className="text-white/20 text-8xl font-black">{member.initials}</span>
                      </div>
                    )}
                  </div>

                  {/* Dark Gradient Overlay for text readability */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Bottom Info Card (Glassmorphism) */}
                  <div className="absolute bottom-4 left-4 right-4 z-10">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl translate-y-0 group-hover:-translate-y-1 transition-transform duration-300 shadow-lg">
                      <h4 className="font-bold text-white text-lg leading-tight mb-1 truncate">
                        {member.name}
                      </h4>
                      <p className="text-xs text-blue-200 font-semibold mb-2 line-clamp-1">
                        {member.role}
                      </p>
                      
                    </div>
                  </div>

                  {/* Detailed Interactive Overlay (On Click) */}
                  <div
                    className={`absolute inset-0 z-30 flex flex-col items-center justify-center p-6 bg-slate-950/95 backdrop-blur-md text-white transition-all duration-300 ${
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
                      <X className="w-5 h-5" />
                    </button>

                    <div className="text-center space-y-5 w-full">
                      <div>
                        <h4 className="font-bold text-xl text-white mb-1">{member.name}</h4>
                        <p className="text-xs text-blue-400 font-semibold">{member.role}</p>
                      </div>
                      
                      <div className="space-y-3 w-full">
                        <div className="bg-white/5 p-3 rounded-xl border border-white/10 flex flex-col items-center">
                          <span className="text-[9px] text-gray-400 uppercase font-bold tracking-wide">Course</span>
                          <span className="text-sm font-semibold text-gray-200 mt-0.5">{member.department}</span>
                        </div>

                        <a
                          href={`mailto:${member.email}`}
                          className="bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/30 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition text-blue-100 hover:text-white w-full"
                        >
                          <Mail className="w-4 h-4" />
                          <span className="truncate max-w-[180px]">{member.email}</span>
                        </a>

                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl flex items-center justify-center gap-2 text-xs font-semibold transition text-gray-200 hover:text-white w-full"
                        >
                          <svg className="w-4 h-4 fill-current text-gray-300" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
              <p className="text-[10px] text-gray-400 mt-1">Try resetting the search query</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}