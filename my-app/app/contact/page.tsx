import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Contact Us - Career Guidance & Placement Unit',
  description: 'Get in touch with our placement cell',
};

export default function Contact() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-blue-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="text-blue-100 mt-2">Get in touch with our placement cell</p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Send us a Message</h2>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your Name"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="+91 99999 99999"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Subject
                    </label>
                    <select
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="placement">Placement Inquiry</option>
                      <option value="recruitment">Recruitment Partnership</option>
                      <option value="event">Event Request</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      placeholder="Your message here..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-8">Contact Information</h2>

                {/* Main Office */}
                <div className="bg-white p-8 rounded-lg shadow-md mb-6">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">Career Guidance & Placement Unit</h3>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="text-2xl">📍</div>
                      <div>
                        <p className="font-semibold text-gray-800">Address</p>
                        <p className="text-gray-700">
                          College Name<br />
                          City, State<br />
                          PIN Code
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="text-2xl">📞</div>
                      <div>
                        <p className="font-semibold text-gray-800">Phone</p>
                        <p className="text-gray-700">
                          <a href="tel:+919999999999" className="hover:text-blue-600">
                            +91 99999 99999
                          </a>
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="text-2xl">✉️</div>
                      <div>
                        <p className="font-semibold text-gray-800">Email</p>
                        <p className="text-gray-700">
                          <a href="mailto:placement@college.ac.in" className="hover:text-blue-600">
                            placement@college.ac.in
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Office Hours */}
                <div className="bg-green-50 p-8 rounded-lg shadow-md mb-6">
                  <h3 className="text-xl font-bold text-green-600 mb-4">Office Hours</h3>
                  <div className="space-y-2 text-gray-700">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span className="font-semibold">9:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span className="font-semibold">10:00 AM - 2:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span className="font-semibold">Closed</span>
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-blue-50 p-8 rounded-lg shadow-md">
                  <h3 className="text-xl font-bold text-blue-600 mb-4">Quick Links</h3>
                  <ul className="space-y-2">
                    <li>
                      <a href="/brochure.pdf" className="text-blue-600 hover:text-blue-800 font-semibold">
                        → Download Brochure
                      </a>
                    </li>
                    <li>
                      <a href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
                        → Home
                      </a>
                    </li>
                    <li>
                      <a href="/recruiters" className="text-blue-600 hover:text-blue-800 font-semibold">
                        → Our Recruiters
                      </a>
                    </li>
                    <li>
                      <Link href="/statistics" className="text-blue-600 hover:text-blue-800 font-semibold">
                        → Placement Statistics
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-gray-50 py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Find Us</h2>
            <div className="bg-gray-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-700 text-lg">📍 Map will be displayed here</p>
                <p className="text-gray-600">(Add your Google Maps embed code)</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
              Frequently Asked Questions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">How can I register for placements?</h3>
                <p className="text-gray-700 text-sm">
                  Students can register through the college portal during the registration period. Please
                  contact the placement office for specific dates and procedures.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">What is the eligibility criteria?</h3>
                <p className="text-gray-700 text-sm">
                  Generally, students from all departments are eligible. Specific companies may have their
                  own criteria. Check with the placement office for details.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">How do I prepare for interviews?</h3>
                <p className="text-gray-700 text-sm">
                  We conduct mock interviews, technical workshops, and personality development sessions.
                  Register for these sessions at the placement office.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">Are internships available?</h3>
                <p className="text-gray-700 text-sm">
                  Yes, we facilitate internship opportunities during summer and winter breaks. Check the
                  placement portal for available positions.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">How can companies recruit from us?</h3>
                <p className="text-gray-700 text-sm">
                  Companies can contact our placement cell with their recruitment requirements. We will
                  facilitate the entire process.
                </p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-bold text-gray-800 mb-3">What are the placement statistics?</h3>
                <p className="text-gray-700 text-sm">
                  Visit our recruiters page or download our brochure for detailed placement statistics,
                  package information, and other data.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
