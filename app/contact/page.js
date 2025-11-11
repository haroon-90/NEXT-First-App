const page = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-5xl mx-auto px-6">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-gray-900">Contact Us</h1>
          <p className="mt-2 text-gray-600">
            We'd love to hear from you. Fill out the form or reach us through the details on the right.
          </p>
        </header>

        <section className="bg-white rounded-xl shadow-md overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6">
            <h2 className="text-xl font-medium text-gray-800 mb-4">Send a message</h2>

            <form className="space-y-4" action="#" method="POST" noValidate>
              <div>
                <label className="block text-sm font-medium text-gray-700">Full name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Haroon"
                  className="mt-1 p-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="abc@xyz.com"
                  className="mt-1 p-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="How can we help?"
                  className="mt-1 p-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  className="mt-1 p-2 block w-full rounded-md border-gray-200 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  Send Message
                </button>

                <p className="text-sm text-gray-500">We usually reply within 1 business day.</p>
              </div>
            </form>
          </div>

          <div className="p-6 bg-gray-50">
            <h3 className="text-lg font-medium text-gray-800 mb-3">Contact details</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-indigo-100 rounded-md">
                  <svg className="w-5 h-5 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a6 6 0 00-6 6c0 4.5 6 10 6 10s6-5.5 6-10a6 6 0 00-6-6zM8 8a2 2 0 114 0 2 2 0 01-4 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Office</p>
                  <p className="text-sm text-gray-600">Kotla Arab Ali Khan, punjab, Pakistan</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-green-100 rounded-md">
                  <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 2.5A1.5 1.5 0 013.5 1h2A1.5 1.5 0 017 2.5v2A1.5 1.5 0 015.5 6H5a1 1 0 00-.8.4L3 8.5a11 11 0 005.5 5.5l2.1-1.2A1 1 0 0011 12v-.5A1.5 1.5 0 0112.5 10h2A1.5 1.5 0 0116 11.5v2A1.5 1.5 0 0114.5 15h-.5A13 13 0 012 2.5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Phone</p>
                  <a href="#" className="text-sm text-gray-600 hover:underline">
                    +92 300 1234567
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 bg-yellow-100 rounded-md">
                  <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2.94 6.5L10 11.5l7.06-5A2 2 0 0016 5H4a2 2 0 00-1.06.5z" />
                    <path d="M18 8l-8 5-8-5v6a2 2 0 002 2h12a2 2 0 002-2V8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Email</p>
                  <a href="mailto:hello@example.com" className="text-sm text-gray-600 hover:underline">
                    haroon@gmail.com
                  </a>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700">Office hours</p>
                <p className="text-sm text-gray-600">Mon — Fri: 9:00 AM — 5:30 PM</p>
                <p className="text-sm text-gray-600">Sat: 09:00 AM — 2:00 PM</p>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-2">Follow us</p>
                <div className="flex gap-3">
                  <a href="#" className="p-2 bg-white rounded-md shadow-sm hover:bg-gray-100">
                    <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M22 5.92a8.62 8.62 0 01-2.47.68A4.3 4.3 0 0021.4 4c-.83.5-1.75.85-2.73 1.05A4.28 4.28 0 0015.5 3c-2.36 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.99A12.13 12.13 0 013 4.87a4.28 4.28 0 001.33 5.72 4.25 4.25 0 01-1.94-.54v.05c0 2.05 1.46 3.76 3.4 4.15-.36.1-.75.15-1.15.15-.28 0-.55-.03-.81-.07.55 1.72 2.15 2.97 4.05 3.01A8.59 8.59 0 012 19.54a12.13 12.13 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2v-.56A8.7 8.7 0 0022 5.92z" />
                    </svg>
                  </a>

                  <a href="#" className="p-2 bg-white rounded-md shadow-sm hover:bg-gray-100">
                    <svg className="w-5 h-5 text-indigo-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 0h-14a5 5 0 00-5 5v14a5 5 0 005 5h14a5 5 0 005-5v-14a5 5 0 00-5-5zm-11 19h-3v-9h3v9zm-1.5-10.3a1.73 1.73 0 110-3.46 1.73 1.73 0 010 3.46zm13.5 10.3h-3v-4.5c0-1.07-.02-2.44-1.49-2.44-1.49 0-1.72 1.16-1.72 2.36v4.58h-3v-9h2.88v1.23h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.59v4.74z" />
                    </svg>
                  </a>

                  <a href="#" className="p-2 bg-white rounded-md shadow-sm hover:bg-gray-100">
                    <svg className="w-5 h-5 text-gray-700" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zM7.5 9.5h2v8h-2v-8zm1-4a1.15 1.15 0 110 2.3 1.15 1.15 0 010-2.3zM16 9.5h1.9v1.1h.03c.26-.5.9-1.03 1.85-1.03 1.98 0 2.35 1.3 2.35 3v4.4h-2v-3.9c0-.93-.02-2.13-1.3-2.13-1.3 0-1.5.97-1.5 2.04v4h-2v-8z" />
                    </svg>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>
      </div>
    </main>
  )

}

export default page
