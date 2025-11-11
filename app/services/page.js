import React from 'react'

export default function Services() {
  return (
    <main className="min-h-screen bg-linear-to-b from-white via-gray-50 to-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <section className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-4">
            Our Services
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide modern web solutions tailored to your needs, design, development, and optimization.
          </p>
          <div className="mt-6 flex justify-center gap-4">
            <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-md shadow hover:bg-indigo-700 transition">
              Get Started
            </button>
            <button className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-md hover:shadow-sm transition">
              Learn More
            </button>
          </div>
        </section>

        <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <article className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-indigo-50 flex items-center justify-center">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 1.343-3 3v4h6v-4c0-1.657-1.343-3-3-3z" />
                    <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M6 20v-2a2 2 0 012-2h8a2 2 0 012 2v2" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Custom Development</h3>
              </div>
              <span className="text-sm text-indigo-600 font-medium">Popular</span>
            </div>
            <p className="text-gray-600 mb-4">
              Build fast, scalable web applications using the latest technologies and best practices.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Starting at</span>
              <span className="text-lg font-semibold text-gray-900">$2,500</span>
            </div>
          </article>

          <article className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-md bg-green-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 7v6a4 4 0 004 4h10M21 7V5a2 2 0 00-2-2H5a2 2 0 00-2 2v2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">UI/UX Design</h3>
            </div>
            <p className="text-gray-600 mb-4">
              User-centered design that delights customers and increases conversion.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Starting at</span>
              <span className="text-lg font-semibold text-gray-900">$1,500</span>
            </div>
          </article>

          <article className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-md bg-yellow-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 17v-6a4 4 0 018 0v6" />
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 13h18" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Performance & SEO</h3>
            </div>
            <p className="text-gray-600 mb-4">
              Improve site speed, accessibility and visibility to grow organic traffic.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">Consultation</span>
              <span className="text-lg font-semibold text-gray-900">$800</span>
            </div>
          </article>
        </section>

        <section className="mt-12 bg-indigo-700 text-white rounded-lg p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xl font-semibold">Ready to start your project?</h4>
            <p className="text-indigo-100">Contact us for a free estimate and timeline.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white text-indigo-700 rounded-md font-medium hover:opacity-95 transition">
              Contact Us
            </button>
            <button className="px-4 py-2 border border-white/30 rounded-md text-white hover:bg-white/10 transition">
              View Portfolio
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
