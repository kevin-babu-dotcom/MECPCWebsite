'use client';

import Header from './components/Header';
import Link from 'next/link';
import Image from 'next/image';
import { BGPattern } from './components/BGPattern';
import ScrollingLogos from './components/ScrollingLogos';
import { TestimonialsColumn } from './components/TestimonialsColumn';
import Footer from './components/Footer';
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { useBrochureUrl } from '@/lib/useBrochureUrl';


export default function Home() {
  const brochureUrl = useBrochureUrl();
  return (
    <>
      <Header />
      <main className="relative flex-1 bg-white overflow-hidden">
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
        <div className="relative z-10">
          {/* Hero Section */}
          <section className="min-h-screen flex items-center justify-center overflow-hidden py-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              {/* Badge */}
             

              {/* Main Heading */}
              <div className='flex justify-center items-center mb-6'>
                
              <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl justify-center font-bold text-gray-900 mb-6 leading-tight tracking-tight">
  <span className="text-blue-900 block mb-2 md:mb-4 font-google-sans">Placement Cell</span>
  
  <span className="block leading-tight font-google-sans">
    <Image
      src="/logos/Asset_1.png"
      alt="Govt. Model Engineering College"
      width={200}
      height={200}
      // inline-block makes the image behave like a word in the sentence
      // align-[-0.15em] nudges it down just slightly so it perfectly matches the text baseline
      className="inline-block h-[1.95em] w-auto mr-3 md:mr-4 align-[-0.15em]"
      priority
      unoptimized
    />
    &nbsp;Govt<span className="text-red-600">.</span>&nbsp;Model&nbsp;Engineering College
  </span>
</h1>
              </div>
             

              {/* Subheading */}
              <p className="text-gray-650 text-sm md:text-lg max-w-3xl mx-auto mb-16 leading-relaxed font-google-sans">
                Guided by the institution's vision of academic excellence and its commitment to innovation, the Placement Cell facilitates meaningful industry engagement and career opportunities.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center font-google-sans">
                <Link
                  href="/statistics"
                  className="bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-800 transition inline-block"
                >
                  Explore Statistics
                </Link>
                <Link
                  href="/contact"
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-gray-400 transition inline-block bg-white"
                >
                  Recruit from MEC
                </Link>
                <a
                  href={brochureUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-gray-400 transition inline-block bg-white"
                >
                  Download Brochure
                </a>
              </div>
            </div>
          </section>

          {/* Vision/Mission Section */}
          <section className="py-10 overflow-hidden ">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <p className="text-blue-600 uppercase tracking-[0.3em] text-sm font-semibold mb-3">Institutional Focus</p>
                <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Vision and Mission</h2>
              </div>
              <div className="flex flex-col gap-4 lg:gap-14 max-w-4xl mx-auto">
                {/* Vision */}
                <div className="rounded-3xl  border-2 border-blue-900 bg-white/90 backdrop-blur-sm  overflow-hidden">
                  <div className=" bg-[#0e1d3c] text-white px-6 py-4">
                    <h2 className="text-xl font-bold tracking-[0.2em] uppercase">Our Vision</h2>
                  </div>
                  <div className="p-6 md:p-10">
                    <div className="space-y-6">
                      <div className="flex gap-4 items-start">
                        <span className="text-blue-600 text-2xl font-bold leading-none mt-1">◆</span>
                        <p className="text-gray-700 text-lg leading-relaxed">Evolve into an academy of excellence to serve the knowledge society.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mission */}
                <div className="rounded-3xl border border-blue-900 bg-white/90 backdrop-blur-sm  overflow-hidden">
                  <div className=" bg-[#0e1d3c] text-white px-6 py-4">
                    <h2 className="text-xl font-bold tracking-[0.2em] uppercase">Our Mission</h2>
                  </div>
                  <div className="p-6 md:p-10">
                    <div className="space-y-6">
                      <div className="flex gap-3 items-start">
                        <span className="text-blue-600 text-xl font-bold leading-none mt-1">◆</span>
                        <p className="text-gray-700 text-lg leading-relaxed">Implement quality education through an effective teaching–learning process.</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="text-blue-600 text-xl font-bold leading-none mt-1">◆</span>
                        <p className="text-gray-700 text-lg leading-relaxed">Inculcate a culture of technical innovation and creativity.</p>
                      </div>
                      <div className="flex gap-3 items-start">
                        <span className="text-blue-600 text-xl font-bold leading-none mt-1">◆</span>
                        <p className="text-gray-700 text-lg leading-relaxed">Instil high standards of professional ethics and social values.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Scrolling Logos Section */}
          <section className="py-4 overflow-hidden">
            <ScrollingLogos />
          </section>

        <section className="py-10 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="text-blue-600 uppercase tracking-[0.25em] text-xs font-bold mb-3 block">By The Numbers</span>
                <h2 className="text-4xl font-bold text-gray-900">Our Impact</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-900 mb-4">5000+</div>
                  <p className="text-gray-600 text-lg">Students Placed</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-900 mb-4">200+</div>
                  <p className="text-gray-600 text-lg">Recruiting Companies</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-900 mb-4">54 LPA</div>
                  <p className="text-gray-600 text-lg">Highest Package</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold text-blue-900 mb-4">8 LPA</div>
                  <p className="text-gray-600 text-lg">Average Package</p>
                </div>
              </div>
            </div>
          </section>
          {/* Testimonials Section */}
          <section className="py-16 overflow-hidden ">
            <div className="max-w-7xl mx-auto py-2 px-4 sm:px-6 lg:px-8 mb-8">
              <div className="text-center">
                <p className="text-blue-600 uppercase tracking-[0.3em] text-sm font-semibold mb-3">What They Say</p>
                <h2 className="text-4xl md:text-5xl py-8 font-bold text-gray-900">Industry Testimonials</h2>
              </div>
            </div>
            <div className="flex justify-center gap-8 md:gap-16 lg:gap-24 max-h-96 overflow-hidden [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)]">
              <TestimonialsColumn duration={25} direction="up" />
              <TestimonialsColumn duration={30} direction="down" className="hidden md:block" />
              <TestimonialsColumn duration={28} direction="up" className="hidden lg:block" />
            </div>
          </section>

          {/* Stats Section */}
          
        </div>
      </main>
      <Footer /> 
    </>
  );
}
