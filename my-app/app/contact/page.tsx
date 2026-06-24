'use client';

import React from 'react';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import { BGPattern } from '@/app/components/BGPattern';
import { MapPin, User } from 'lucide-react';
import ContactForm from './ContactForm';

export default function Contact() {

  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden flex flex-col min-h-screen">
        {/* Background Pattern */}
        <BGPattern
          variant="grid"
          mask="none"
          size={48}
          fill="#b3b8c2"
          showGlow={true}
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
        />

        {/* Content Container Stack */}
        <div className="relative z-10 flex-1">
          {/* Hero Section */}
          <section className="relative pt-20 pb-16 text-center bg-[#0e1d3c] text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <span className="text-blue-400 uppercase tracking-[0.25em] text-xs font-bold mb-3 block">
                Placement Cell Partnerships
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-white [text-shadow:0_2px_4px_rgba(14,29,60,0.04),0_12px_24px_rgba(14,29,60,0.06)]">
                Get in Touch
              </h1>
              <p className="text-blue-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed opacity-90">
                Connect with the Placement Cell of Govt.Model Engineering College for recruitment drives, hackathons, and long-term industry collaborations.
              </p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/20 to-transparent pointer-events-none" />
          </section>

          {/* Core Interactive Messaging Layout Container */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-15 mb-16 relative z-20">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              
              {/* Left & Center Grid blocks: Interactive Partnership Inquiry Form */}
              <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-150 p-6 md:p-10 shadow-xs flex flex-col">
                <div className="mb-6">
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">Send a Message</h2>
                  <p className="text-sm text-gray-500 mt-1">Are you an industry partner looking to recruit? Drop us an official inquiry.</p>
                </div>

                <ContactForm />
              </div>

              {/* Right Grid Block: Contact Deck with image_dc7918.png Information */}
              <div className="bg-[#0e1d3c] rounded-3xl p-6 md:p-8 shadow-xl text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold mb-6 text-white tracking-tight">Contact Matrix</h3>
                  
                  <div className="space-y-6">
                    {/* TPO Contact Block */}
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-blue-900/40 border border-blue-800/40 rounded-xl text-blue-400 shrink-0 mt-0.5">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white tracking-tight">Ms. Aparnadevi P S</h4>
                        <p className="text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-2">Training and Placement Officer</p>
                        <div className="space-y-1 text-sm text-gray-200">
                          <a href="mailto:pc@mec.ac.in" className="hover:text-white block transition-colors break-all">
                            pc@mec.ac.in
                          </a>
                          <a href="tel:+919447249042" className="hover:text-white block transition-colors font-medium">
                            +91 94472 49042
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Chairperson Contact Block */}
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-blue-900/40 border border-blue-800/40 rounded-xl text-blue-400 shrink-0 mt-0.5">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white tracking-tight">Krishnaprasad S</h4>
                        <p className="text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-2">Placement Chairperson</p>
                        <div className="space-y-1 text-sm text-gray-200">
                          <a href="mailto:krishnaprasads@mec.ac.in" className="hover:text-white block transition-colors break-all">
                            krishnaprasads@mec.ac.in
                          </a>
                          <a href="tel:+917025318654" className="hover:text-white block transition-colors font-medium">
                            +91 70253 18654
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Vice Chairperson Contact Block */}
                    <div className="flex gap-4 items-start">
                      <div className="p-2.5 bg-blue-900/40 border border-blue-800/40 rounded-xl text-blue-400 shrink-0 mt-0.5">
                        <User className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-white tracking-tight">Sanganidhi Santhosh</h4>
                        <p className="text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-2">Placement Vice Chairperson</p>
                        <div className="space-y-1 text-sm text-gray-200">
                          <a href="mailto:sanganidhisanthosh@mec.ac.in" className="hover:text-white block transition-colors break-all">
                            sanganidhisanthosh@mec.ac.in
                          </a>
                          <a href="tel:+919447761107" className="hover:text-white block transition-colors font-medium">
                            +91 94477 61107
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* Map Section */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 relative z-10">
            <div className="bg-white rounded-3xl border border-gray-150 p-4 shadow-xs">
              <div className="flex items-center gap-2 mb-4 px-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">Campus Navigation</span>
              </div>
              <div className="w-full rounded-2xl overflow-hidden border border-gray-100 relative group h-[350px] md:h-[450px]">
                <div className="absolute inset-0 bg-blue-950/5 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none" />
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.9174621430034!2d76.32625297573426!3d10.023676290083321!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080c5006491601%3A0xcf23e14245d4694d!2sGovernment%20Model%20Engineering%20College!5e0!3m2!1sen!2sin!4v1714570142834!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}