'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink } from 'lucide-react';
import { useBrochureUrl } from '@/lib/useBrochureUrl';

export default function Footer() {
  const brochureUrl = useBrochureUrl();
  return (
    <footer className="relative z-10 bg-[#0e1d3c] text-white">
      {/* Placement Cell Header */}
      <div className="mx-4 mt-5 sm:mx-auto max-w-md overflow-hidden rounded-lg bg-white px-4 py-4 shadow-sm">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center sm:gap-5">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-lg border border-slate-200 bg-white">
              <Image
                src="/logos/Asset_1.png"
                alt="Govt. Model Engineering College"
                width={34}
                height={34}
                priority
                unoptimized
                className="h-8 w-8 object-contain"
              />
            </div>
            <div className="grid h-12 w-12 place-items-center rounded-lg border border-slate-200 bg-[#0e1d3c]">
              <Image
                src="/logos/Asset_2.svg"
                alt="Placement Cell"
                width={32}
                height={32}
                priority
                unoptimized
                className="h-8 w-8 object-contain"
              />
            </div>
          </div>

          <div className="text-center text-slate-900 sm:text-left">
            <h3 className="text-base font-bold uppercase tracking-wide text-[#0e1d3c]">Placement Cell</h3>
            <p className="text-xs text-slate-600">Govt. Model Engineering College</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 mb-5">
          {/* Navigation */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="text-slate-300 transition hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-300 transition hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/recruiters" className="text-slate-300 transition hover:text-white">
                  Recruiters
                </Link>
              </li>
              <li>
                <Link href="/statistics" className="text-slate-300 transition hover:text-white">
                  Statistics
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Official Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href={brochureUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 transition hover:text-white"
                >
                  Brochure
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  MEC Website
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in/placements" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Placements
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://ihrd.ac.in/" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  IHRD
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://ktu.edu.in/" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  APJAKTU
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://xmec.in" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  XMEC Alumni
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="https://www.mec.ac.in/downloads" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Downloads
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in/students" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Students Hub
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in/tenders" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Tenders
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in/syllabus" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Syllabus
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a href="https://www.mec.ac.in/mandatory" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition hover:text-white inline-flex items-center gap-1">
                  Mandatory
                  <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Socials</h4>
            <div className="space-y-2 text-xs">
              <a href="https://www.facebook.com/modelengineeringcollege" target="_blank" rel="noopener noreferrer" className="block text-slate-300 transition hover:text-white">Facebook</a>
              <a href="https://in.linkedin.com/school/model-engineering-college/" target="_blank" rel="noopener noreferrer" className="block text-slate-300 transition hover:text-white">LinkedIn</a>
              <a href="https://www.twitter.com/MECKochi" target="_blank" rel="noopener noreferrer" className="block text-slate-300 transition hover:text-white">Twitter</a>
              <a href="https://www.youtube.com/user/excelmec" target="_blank" rel="noopener noreferrer" className="block text-slate-300 transition hover:text-white">YouTube</a>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Contact Us</h4>
            <div className="space-y-2 text-xs">
              <p className="text-slate-300">Placement Cell, Government Model Engineering College</p>
              <p className="text-slate-400">Thrikkakara, Kochi, Kerala 682021</p>
              <p>
                <a href="tel:+919999999999" className="text-slate-300 transition hover:text-white">
                  +91 94472 49042
                </a>
              </p>
              <p>
                <a href="mailto:pc@mec.ac.in" className="text-slate-300 transition hover:text-white break-all">
                  pc@mec.ac.in
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 py-3"></div>

        {/* Bottom Footer */}
        <div className="text-center text-slate-400 text-[11px] space-y-2">
          <p>
            Managed by Institute of Human Resource Development | Established by Government of Kerala
          </p>
          <p>
            © 2026 Placement Cell, Govt. Model Engineering College. All Rights Reserved.
          </p>
          <div className="flex justify-center gap-4">
            <span className="text-slate-500">Credits</span>
            <span>|</span>
            <span className="text-slate-500">Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
}