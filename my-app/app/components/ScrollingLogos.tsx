'use client';

import React, { useState } from 'react';
import Image from 'next/image';

// --- Brandfetch Recruiter Data (5 Rows mapped to departments/categories) ---
const recruiterRows = [
    // Row 1: CS
    [
        { name: 'Amazon', domain: 'amazon.com' },
        { name: 'Visa', domain: 'visa.com' },
        { name: 'Oracle', domain: 'oracle.com' },
        { name: 'IBM', domain: 'ibm.com' },
        { name: 'redBus', domain: 'redbus.in' },
        { name: 'Thoughtworks', domain: 'thoughtworks.com' },
        { name: 'CRED', domain: 'cred.club' },
        { name: 'Commvault', domain: 'commvault.com' },
        { name: 'Verteil Technologies', domain: 'verteil.com' },
        { name: 'LinkedIn', domain: 'linkedin.com' },
        { name: 'Rapido', domain: 'rapido.bike' },
        { name: 'Microsoft', domain: 'microsoft.com' },
        { name: 'Zomato', domain: 'zomato.com' },
        { name: 'Yahoo', domain: 'yahoo.com' },
        { name: 'Google', domain: 'google.com' },
        { name: 'X', domain: 'x.com' },
        { name: 'Hyperface', domain: 'hyperface.co' },
    ],
    // Row 2: ECE
    [
        { name: 'NVIDIA', domain: 'nvidia.com' },
        { name: 'Intel', domain: 'intel.com' },
        { name: 'Cadence Design Systems', domain: 'cadence.com' },
        { name: 'Synopsys', domain: 'synopsys.com' },
        { name: 'Siemens EDA', domain: 'siemens.com' },
        { name: 'Broadcom', domain: 'broadcom.com' },
        { name: 'Infineon Technologies', domain: 'infineon.com' },
        { name: 'Ansys', domain: 'ansys.com' },
        { name: 'HARMAN International', domain: 'harman.com' },
        { name: 'SiFive', domain: 'sifive.com' },
        { name: 'Nokia', domain: 'nokia.com' },
        { name: 'Anora Labs', domain: 'anoralabs.com' },
        { name: 'Tata Elxsi', domain: 'tataelxsi.com' },
        { name: 'VVDN Technologies', domain: 'vvdntech.com' },
        { name: 'Quest Global', domain: 'quest-global.com' },
        { name: 'Ericsson', domain: 'ericsson.com' },
        { name: 'Alcatel Lucent', domain: 'alcatel-lucent.com' },
        { name: 'CynLr', domain: 'cynlr.com' },
    ],
    // Row 3: EEE / ME
    [
        { name: 'Hitachi', domain: 'hitachi.com' },
        { name: 'Bosch', domain: 'bosch.com' },
        { name: 'Larsen and Toubro', domain: 'larsentoubro.com' },
        { name: 'Schneider Electric', domain: 'se.com' },
        { name: 'Havells', domain: 'havells.com' },
        { name: 'SLB', domain: 'slb.com' },
        { name: 'Saint Gobain', domain: 'saint-gobain.com' },
        { name: 'Ather Energy', domain: 'atherenergy.com' },
        { name: 'Air India', domain: 'airindia.com' },
        { name: 'Philips', domain: 'philips.com' },
        { name: 'FORVIA', domain: 'forvia.com' },
        { name: 'Kalkitech', domain: 'kalkitech.com' },
        { name: 'TNEI', domain: 'tneigroup.com' },
        { name: 'Royal Enfield', domain: 'royalenfield.com' },
        { name: 'MRF', domain: 'mrftyres.com' },
        { name: 'TATA Power', domain: 'tatapower.com' },
        { name: 'KPIT', domain: 'kpit.com' },
        { name: 'Seven Islands Shipping', domain: 'sishipping.com' },
    ],
    // Row 4: EB
    [
        { name: 'GE Healthcare', domain: 'gehealthcare.com' },
        { name: 'Siemens Healthineers', domain: 'siemens-healthineers.com' },
        { name: 'Philips', domain: 'philips.com' },
        { name: 'Draeger', domain: 'draeger.com' },
        { name: 'CareStack', domain: 'carestack.com' },
        { name: 'Zifo RnD Solutions', domain: 'zifornd.com' },
        { name: 'McKesson', domain: 'mckesson.com' },
        { name: 'Abbott', domain: 'abbott.com' },
        { name: 'IQVIA', domain: 'iqvia.com' },
        { name: 'Medtronic', domain: 'medtronic.com' },
        { name: 'Agappe Diagnostics', domain: 'agappe.com' },
        { name: 'episource', domain: 'episource.com' },
        { name: 'BPL Medical Technologies', domain: 'bplmedicaltechnologies.com' },
        { name: 'Beckman Coulter Diagnostics', domain: 'beckmancoulter.com' },
        { name: 'Healthware', domain: 'healthwareindia.com' },
        { name: 'Leeway Biomedical', domain: 'leewaybiomedical.com' },
        { name: 'Autonomize', domain: 'autonomize.ai' },
        { name: 'Skanray Technologies', domain: 'skanray.com' },
    ],
    // Row 5: OTHER
    [
        { name: 'D. E. Shaw & Co.', domain: 'deshaw.com' },
        { name: 'FactSet', domain: 'factset.com' },
        { name: 'Deloitte', domain: 'deloitte.com' },
        { name: 'Ernst & Young', domain: 'ey.com' },
        { name: 'Walmart', domain: 'walmart.com' },
        { name: 'Target', domain: 'target.com' },
        { name: 'Envestnet', domain: 'envestnet.com' },
        { name: 'Capgemini', domain: 'capgemini.com' },
        { name: 'Kantar', domain: 'kantar.com' },
        { name: 'LTI Mindtree', domain: 'ltimindtree.com' },
        { name: 'PwC', domain: 'pwc.com' },
        { name: 'H&R Block', domain: 'hrblock.com' },
        { name: 'Experion Technologies', domain: 'experionglobal.com' },
        { name: 'UST Global', domain: 'ust.com' },
        { name: 'IBS Software', domain: 'ibsplc.com' },
    ]
];

// Helper to extract first two letters (initials) of the company name
const getInitials = (text: string) => {
    const clean = text.replace(/[^a-zA-Z0-9\s]/g, '').trim();
    const words = clean.split(/\s+/);
    if (words.length >= 2 && words[0]?.[0] && words[1]?.[0]) {
        return (words[0][0] + words[1][0]).toUpperCase();
    }
    return clean.substring(0, 2).toUpperCase();
};

// --- Stateful Logo Card with Fallback ---
const CompanyLogo = ({ name, domain }: { name: string; domain: string }) => {
    const clientId = process.env.NEXT_PUBLIC_BRANDFETCH_CLIENT_ID || '1idb7pAWITR-MVG6I_t';
    const brandfetchUrl = `https://cdn.brandfetch.io/domain/${domain}?c=${clientId}`;
    const [hasError, setHasError] = useState(false);

    return (
        <div className="relative shrink-0 flex items-center justify-center w-[100px] h-[80px] bg-white rounded-2xl border hover:-translate-y-1 transition-all duration-300 px-2 py-4 cursor-pointer select-none">
            {!hasError ? (
                <Image 
                    src={brandfetchUrl} 
                    alt={`${name} logo`} 
                    fill
                    sizes="200px"
                    className="object-contain p-4" 
                    onError={() => {
                        setHasError(true);
                    }}
                    unoptimized={true}
                />
            ) : (
                // Styled premium placeholder box showing first two letters
                <div className="flex items-center justify-center gap-2.5 w-full h-full">
                    <div className="flex items-center justify-center shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-100 text-blue-700 font-bold text-sm shadow-sm border border-blue-200/50">
                        {getInitials(name)}
                    </div>
                    <span className="text-gray-800 font-bold text-sm tracking-tight truncate max-w-[110px]">
                        {name}
                    </span>
                </div>
            )}
        </div>
    );
};

export default function ScrollingLogos() {
    return (
        <section className="relative py-24 overflow-hidden bg-transparent">
            <style>{`
                @keyframes marquee-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes marquee-right {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
                .animate-marquee-left {
                    animation: marquee-left linear infinite;
                }
                .animate-marquee-right {
                    animation: marquee-right linear infinite;
                }
                .fade-mask {
                    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
                }
            `}</style>

            {/* Header stays constrained so text doesn't stretch too wide */}
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                <div className="text-center">
                    <p className="text-blue-600 uppercase tracking-[0.3em] text-sm font-semibold mb-3">Our Partners</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Major Recruiters</h2>
                </div>
            </div>

            {/* Marquee Wrapper - NO max-width, spans full screen width */}
            <div className="relative flex flex-col gap-5 marquee-container w-full fade-mask pb-8">
                
                {/* Generate 5 Rows corresponding to the categories */}
                {recruiterRows.map((row, rowIndex) => {
                    const isEven = rowIndex % 2 === 0;
                    const directionClass = isEven ? 'animate-marquee-left' : 'animate-marquee-right';
                    const duration = 45 + (rowIndex * 6); // slightly varied speeds for biological feel

                    return (
                        <div key={`row-${rowIndex}`} className="flex w-full">
                            <div 
                                className={`flex whitespace-nowrap gap-5 ${directionClass}`}
                                style={{ animationDuration: `${duration}s`, width: 'max-content' }}
                            >
                                {/* Map twice for infinite scroll seamless looping */}
                                {[...row, ...row].map((company, index) => (
                                    <CompanyLogo 
                                        key={`${rowIndex}-${company.name}-${index}`} 
                                        name={company.name}
                                        domain={company.domain}
                                    />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="mt-8 flex justify-center">
                <a 
                    href="/recruiters"
                    className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors shadow-sm"
                >
                    Learn More
                </a>
            </div>
        </section>
    );
}