'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 shadow-lg" style={{ boxShadow: '0 8px 32px rgba(59, 130, 246, 0.4)' }}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-900">
            <Image
              src="/logos/Asset_2.png"
              alt="Placement Cell Logo"
              width={40}
              height={40}
              style={{ width: 'auto', height: 'auto' }}
            />
            <span>PLACEMENT CELL</span>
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
              Process
            </Link>
            <Link href="/contact" className="hover:text-blue-600 transition font-medium">
              Contact
            </Link>
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex gap-3 items-center">
            <Link
              href="/recruiters"
              className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Recruit from MEC
            </Link>
            <a
              href="/brochure.pdf"
              className="border-2 border-gray-900 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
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
              <Link
                href="/recruiters"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition text-center"
              >
                Recruit from MEC
              </Link>
              <a
                href="/brochure.pdf"
                className="border-2 border-gray-900 text-gray-900 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition text-center"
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
