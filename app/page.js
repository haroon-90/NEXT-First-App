export default function Home() {
  return (
    <main className="bg-gray-100">
      <div className="container mx-auto px-6 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6">Welcome to Our Amazing Website</h1>
          <p className="text-lg text-gray-700 mb-10">Explore a world of incredible content and services tailored just for you.</p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-blue-700 transition duration-300">
            Get Started
          </button>
        </div>
      </div>

      <div className="bg-white py-16">
        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold mb-4">Feature 1</h2>
            <p className="text-gray-600">Discover the power of our first feature that enhances your experience.</p>
          </div>
          <div className="p-8 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold mb-4">Feature 2</h2>
            <p className="text-gray-600">Experience seamless integration with our second feature.</p>
          </div>
          <div className="p-8 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-2xl font-semibold mb-4">Feature 3</h2>
            <p className="text-gray-600">Unlock new possibilities with our innovative third feature.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
