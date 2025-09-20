export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-100 via-white to-purple-100 text-gray-900">
      {/* Header */}
      <header className="flex justify-between items-center px-10 py-6 shadow-sm bg-white/70 backdrop-blur-md sticky top-0">
        <h1 className="text-2xl font-extrabold text-pink-600">Dribbble Showcase</h1>
        <nav className="space-x-6 font-medium">
          <a href="#" className="hover:text-pink-500">Home</a>
          <a href="#" className="hover:text-pink-500">About</a>
          <a href="#" className="hover:text-pink-500">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center py-20 px-6">
        <h2 className="text-5xl font-bold mb-4">
          Discover the Best <span className="text-pink-600">Designs</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
          Explore creative work by talented designers around the world. 
          Showcase your portfolio and get inspired.
        </p>
        <button className="bg-pink-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-pink-700 transition">
          Explore Now
        </button>
      </section>

      {/* Showcase Grid */}
      <section className="px-10 py-12">
        <h3 className="text-3xl font-bold mb-8 text-center">Featured Designs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-pink-400 to-purple-400"></div>
            <div className="p-5">
              <h4 className="font-semibold text-lg">Modern UI Kit</h4>
              <p className="text-sm text-gray-600 mt-2">Clean and minimal design for modern apps.</p>
            </div>
          </div>
          {/* Card 2 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-purple-400 to-indigo-400"></div>
            <div className="p-5">
              <h4 className="font-semibold text-lg">Creative Portfolio</h4>
              <p className="text-sm text-gray-600 mt-2">Showcase your work in a unique way.</p>
            </div>
          </div>
          {/* Card 3 */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
            <div className="h-48 bg-gradient-to-r from-pink-300 to-orange-400"></div>
            <div className="p-5">
              <h4 className="font-semibold text-lg">Landing Page Design</h4>
              <p className="text-sm text-gray-600 mt-2">Engaging layouts for startups & businesses.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 mt-12 bg-white/70 backdrop-blur-md">
        <p className="text-gray-600 text-sm">
          © 2025 Dribbble Showcase. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
