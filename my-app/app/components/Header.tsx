'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';


export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // 1. Add state to hold the fetched URL
const [brochureUrl, setBrochureUrl] = useState('/brochure.pdf'); // fallback

// 2. Fetch on mount
useEffect(() => {
  fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api'}/placement-brochures/?isFeatured=true&page=1&pageSize=1`)
    .then(res => res.json())
    .then(data => {
      if (data.items?.[0]?.pdfUrl) {
        setBrochureUrl(data.items[0].pdfUrl);
      }
    })
    .catch(() => {}); // silently keep the static fallback
}, []);

// 3. Use it on the button


  return (
    <header className="bg-white sticky top-0 z-50 border-b border-gray-150 shadow-[0_4px_20px_rgba(0,0,130,0.33)]">
      <nav className="max-w-7xl mx-auto ">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-1 shrink-0">
            <Image
              src="/logos/Asset_2.svg"
              alt="Placement Cell Logo"
              width={50}
              height={50}
              className="w-auto h-14 md:h-14"
              priority
            />
            <div className="flex flex-col select-none leading-tight">
              <span className="font-extrabold text-sm md:text-base tracking-wider text-[#0e1d3c] uppercase font-gilroy">
                Placement Cell
              </span>
              
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-8 text-gray-700">
            <Link href="/highlights" className="hover:text-blue-600 transition font-medium">
              Highlights
            </Link>
            <Link href="/statistics" className="hover:text-blue-600 transition font-medium">
              Statistics
            </Link>
            <Link href="/about" className="hover:text-blue-600 transition font-medium">
              About Us
            </Link>
            <Link href="/recruiters" className="hover:text-blue-600 transition font-medium">
              Recruiters
            </Link>
            <Link href="/contact" className="hover:text-blue-600 transition font-medium">
              Contact
            </Link>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center">
            <a
              href={brochureUrl}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-900 hover:text-blue-500 text-white px-5 py-2 rounded-xl font-semibold transition duration-200 shadow-sm shadow-blue-500/10 cursor-pointer text-sm"
            >
              Download Brochure
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-2 border-t pt-4">
            <Link href="/highlights" className="hover:text-blue-600 transition block py-2 text-gray-700">
              Highlights
            </Link>
            <Link href="/statistics" className="hover:text-blue-600 transition block py-2 text-gray-700">
              Statistics
            </Link>
            <Link href="/about" className="hover:text-blue-600 transition block py-2 text-gray-700">
              About Us
            </Link>
            <Link href="/recruiters" className="hover:text-blue-600 transition block py-2 text-gray-700">
              Process
            </Link>
            <Link href="/contact" className="hover:text-blue-600 transition block py-2 text-gray-700">
              Contact
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t">
              <a
                href="/brochure.pdf"
                className="bg-blue-900 hover:bg-blue-800 text-white px-6 py-2 rounded-xl font-semibold transition duration-200 text-center cursor-pointer text-sm"
              >
                Download Brochure
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
