import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Our Recruiters - Career Guidance & Placement Unit',
  description: 'Meet our recruiting partners and top employers',
};

export default function Recruiters() {
  const recruiters = [
    { name: 'Tech Company A', sector: 'IT/Software' },
    { name: 'Tech Company B', sector: 'IT/Software' },
    { name: 'Finance Company A', sector: 'Finance' },
    { name: 'Finance Company B', sector: 'Finance' },
    { name: 'Manufacturing Co A', sector: 'Manufacturing' },
    { name: 'Manufacturing Co B', sector: 'Manufacturing' },
    { name: 'Consulting Firm A', sector: 'Consulting' },
    { name: 'Consulting Firm B', sector: 'Consulting' },
    { name: 'Energy Company A', sector: 'Energy' },
    { name: 'Energy Company B', sector: 'Energy' },
    { name: 'Telecom Company A', sector: 'Telecom' },
    { name: 'Telecom Company B', sector: 'Telecom' },
  ];

  const sectors = [
    { name: 'Information Technology', count: 45 },
    { name: 'Finance & Banking', count: 32 },
    { name: 'Manufacturing', count: 28 },
    { name: 'Consulting', count: 25 },
    { name: 'Energy & Infrastructure', count: 18 },
    { name: 'Telecommunications', count: 15 },
    { name: 'Retail & E-commerce', count: 12 },
    { name: 'Other Sectors', count: 20 },
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-blue-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold">Our Recruiters</h1>
            <p className="text-blue-100 mt-2">Leading companies across diverse sectors</p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-gray-50 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">195+</div>
                <p className="text-gray-700">Active Recruiters</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">500+</div>
                <p className="text-gray-700">Students Placed Annually</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 mb-2">8 Sectors</div>
                <p className="text-gray-700">Industry Coverage</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sectors Overview */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Recruiting Sectors
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sectors.map((sector, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow-md border-t-4 border-blue-600 hover:shadow-lg transition"
                >
                  <h3 className="font-bold text-gray-800 mb-2">{sector.name}</h3>
                  <p className="text-3xl font-bold text-blue-600">{sector.count}</p>
                  <p className="text-sm text-gray-600">Companies</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recruiters Showcase */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Featured Recruiters
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {recruiters.map((recruiter, i) => (
                <div
                  key={i}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition text-center"
                >
                  <div className="w-full h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mb-4 flex items-center justify-center text-white font-bold">
                    {recruiter.name.charAt(0)}
                  </div>
                  <h3 className="font-bold text-gray-800 text-sm mb-2">{recruiter.name}</h3>
                  <p className="text-xs text-gray-600">{recruiter.sector}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits to Recruiters */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Why Companies Recruit From Us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
                <div className="text-3xl mb-3">🎓</div>
                <h3 className="font-bold text-gray-800 mb-2">Quality Education</h3>
                <p className="text-gray-700 text-sm">
                  Students receive comprehensive technical and professional training, ensuring high
                  competency levels.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-green-600">
                <div className="text-3xl mb-3">💼</div>
                <h3 className="font-bold text-gray-800 mb-2">Professional Aptitude</h3>
                <p className="text-gray-700 text-sm">
                  Our students possess strong technical skills combined with excellent soft skills and
                  communication abilities.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
                <div className="text-3xl mb-3">🤝</div>
                <h3 className="font-bold text-gray-800 mb-2">Strong Partnership</h3>
                <p className="text-gray-700 text-sm">
                  We maintain long-term relationships with recruiters, ensuring mutual benefits and
                  consistent quality.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-green-600">
                <div className="text-3xl mb-3">📊</div>
                <h3 className="font-bold text-gray-800 mb-2">Diverse Talent Pool</h3>
                <p className="text-gray-700 text-sm">
                  Access to talented students across multiple departments and specializations to meet
                  your specific needs.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-blue-600">
                <div className="text-3xl mb-3">🎯</div>
                <h3 className="font-bold text-gray-800 mb-2">Streamlined Process</h3>
                <p className="text-gray-700 text-sm">
                  Our placement cell provides end-to-end support from recruitment planning to final
                  placement.
                </p>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md border-l-4 border-green-600">
                <div className="text-3xl mb-3">⭐</div>
                <h3 className="font-bold text-gray-800 mb-2">Performance Track Record</h3>
                <p className="text-gray-700 text-sm">
                  Proven history of placing high-performing candidates who excel in their professional
                  roles.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Placement Statistics */}
        <section className="bg-blue-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Placement Statistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-4">Package Distribution</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-700">Above 12 LPA</span>
                      <span className="text-sm font-semibold text-blue-600">15%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-700">10-12 LPA</span>
                      <span className="text-sm font-semibold text-blue-600">35%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-700">8-10 LPA</span>
                      <span className="text-sm font-semibold text-blue-600">35%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-700">Below 8 LPA</span>
                      <span className="text-sm font-semibold text-blue-600">15%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-4">Placement by Sector</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>IT/Software</span>
                    <span className="font-bold">35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Finance</span>
                    <span className="font-bold">20%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Manufacturing</span>
                    <span className="font-bold">18%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Consulting</span>
                    <span className="font-bold">15%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Others</span>
                    <span className="font-bold">12%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Recruiters Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Interested in Recruiting from Us?
            </h2>
            <p className="text-gray-700 text-lg mb-8">
              We welcome partnerships with organizations seeking talented and motivated professionals.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
