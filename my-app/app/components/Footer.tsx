'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useBrochureUrl } from '@/lib/useBrochureUrl';

export default function Footer() {
  const brochureUrl = useBrochureUrl();
  return (
    <footer className="bg-gray-900 z-100 text-white shadow-lg" style={{ boxShadow: '0 -8px 32px rgba(59, 130, 246, 0.2)' }}>
      {/* Placement Cell Header */}
      <div className="max-w-md mx-4 sm:mx-auto rounded-lg bg-white my-5 px-4 sm:px-6 lg:px-8 py-5 border-b border-gray-800 ">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Both Logos on Left */}
          <div className="flex items-center gap-4">
            <Image
              src="/logos/Asset_1.png"
              alt="Govt. Model Engineering College"
              width={50}
              height={50}
              priority
              unoptimized
            />
            <Image
              src="/logos/Asset_2.svg"
              alt="Placement Cell"
              width={45}
              height={45}
              priority
              unoptimized
            />
          </div>

          {/* Branding Text */}
          <div className="flex text-black flex-col">
            <h3 className="text-base font-bold">PLACEMENT CELL</h3>
            <p className="text-xs">Govt. Model Engineering College</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-6">
          {/* For Students */}
          <div>
            <h4 className="text-sm font-bold mb-3 text-blue-400 uppercase">For Students</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="text-gray-300 hover:text-blue-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/highlights" className="text-gray-300 hover:text-blue-400 transition">
                  Highlights
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-gray-300 hover:text-blue-400 transition">
                  Statistics
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-300 hover:text-blue-400 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-blue-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold mb-3 text-blue-400 uppercase">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={brochureUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-blue-400 transition"
                >
                  Brochure
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition">
                  College Site
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition">
                  Student Portal
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition">
                  Alumni Network
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-3 text-blue-400 uppercase">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="text-gray-300 hover:text-blue-400 transition">
                  Placement Info
                </Link>
              </li>
              <li>
                <Link href="/recruiters" className="text-gray-300 hover:text-blue-400 transition">
                  For Recruiters
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition">
                  Syllabus
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-blue-400 transition">
                  eBooks
                </a>
              </li>
            </ul>
          </div>

          {/* Let's Connect */}
          <div>
            <h4 className="text-sm font-bold mb-3 text-blue-400 uppercase">Let&apos;s Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="text-gray-300 hover:text-blue-400 transition text-lg">
                f
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-400 transition text-lg">
                in
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-400 transition text-lg">
                𝕏
              </a>
              <a href="#" className="text-gray-300 hover:text-blue-400 transition text-lg">
                ▶
              </a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-sm font-bold mb-3 text-blue-400 uppercase">Contact Us</h4>
            <div className="space-y-2 text-xs">
              <p className="text-gray-300">Placement Cell, GMEC</p>
              <p className="text-gray-400">Kochi, Kerala</p>
              <p>
                <a href="tel:+919999999999" className="text-gray-300 hover:text-blue-400 transition">
                  +91 94472 49042
                </a>
              </p>
              <p>
                <a href="mailto:pc@mec.ac.in" className="text-gray-300 hover:text-blue-400 transition break-all">
                  pc@mec.ac.in
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 py-4"></div>

        {/* Bottom Footer */}
        <div className="text-center text-gray-400 text-xs space-y-2">
          <p>
            Managed by Institute of Human Resource Development | Established by Government of Kerala
          </p>
          <p>
            © 2026 Placement Cell, Govt. Model Engineering College. All Rights Reserved.
          </p>
          <div className="flex justify-center gap-4">
            <a href="#" className="hover:text-blue-400 transition">
              Credits
            </a>
            <span>|</span>
            <a href="#" className="hover:text-blue-400 transition">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}