"use client";
import Link from "next/link";

export default function ResultsPage() {
  const results = [
    {
      id: 1,
      patient: "Sarah, 28",
      rating: 5,
      testimonial: "I couldn't be happier! The staff was supportive, and I felt at ease throughout the process.",
      timeframe: "8 months after",
      beforeImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=400&auto=format&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
      beforeDescription: "Hair thinning along the part",
      afterDescription: "Significantly increased hair density",
    },
    {
      id: 2,
      patient: "Mike, 42",
      rating: 5,
      testimonial: "The transformation is incredible! I regained my confidence and my life has changed for the better.",
      timeframe: "10 months after",
      beforeImage: "https://images.unsplash.com/photo-1591195853828-11db57a95f5b?q=80&w=400&auto=format&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=400&auto=format&fit=crop",
      beforeDescription: "Receding hairline and bald area",
      afterDescription: "Full, natural-looking hair restoration",
    },
    {
      id: 3,
      patient: "John, 35",
      rating: 5,
      testimonial: "Amazing results! The procedure was painless and the recovery was smooth.",
      timeframe: "12 months after",
      beforeImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
      afterImage: "https://images.unsplash.com/photo-1591195853828-11db57a95f5b?q=80&w=400&auto=format&fit=crop",
      beforeDescription: "Significant hair loss on crown",
      afterDescription: "Complete hair restoration",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold">
                <span className="text-black">salam</span>
                <span className="text-blue-400">health</span>
                <span className="text-blue-400 ml-1">👋</span>
              </div>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link href="/treatments" className="text-gray-700 hover:text-blue-600">Treatments</Link>
              <Link href="/partners" className="text-gray-700 hover:text-blue-600">Care Partners</Link>
              <Link href="/packages" className="text-gray-700 hover:text-blue-600">Packages</Link>
            </nav>
            <div className="flex items-center space-x-4">
              <Link href="/signup" className="px-4 py-2 border border-blue-400 text-blue-600 rounded-lg hover:bg-blue-50">
                Sign Up
              </Link>
              <Link href="/login" className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700">
                Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Before & After Results</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience world-class care and life-changing results while exploring top destinations.
          </p>
        </div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {results.map((result) => (
            <div key={result.id} className="bg-white rounded-2xl shadow-lg overflow-hidden">
              {/* Before & After Images */}
              <div className="grid grid-cols-2">
                <div className="relative">
                  <img 
                    src={result.beforeImage} 
                    alt="Before"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                    Before
                  </div>
                </div>
                <div className="relative">
                  <img 
                    src={result.afterImage} 
                    alt="After"
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                    After
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-900">Patient: {result.patient}</h3>
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span key={star}>⭐</span>
                    ))}
                  </div>
                </div>

                <blockquote className="text-gray-700 italic mb-4">
                  "{result.testimonial}"
                </blockquote>

                <div className="text-sm text-gray-500 mb-4">
                  {result.timeframe}
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <div className="font-medium text-gray-900 mb-1">Before:</div>
                    <div className="text-gray-600">{result.beforeDescription}</div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900 mb-1">After:</div>
                    <div className="text-gray-600">{result.afterDescription}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center">
          <Link 
            href="/results/all"
            className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
          >
            View More <span className="ml-1">→</span>
          </Link>
        </div>

        {/* Floating Action Buttons */}
        <div className="fixed bottom-6 left-6 flex gap-3">
          <button className="bg-white text-gray-700 px-4 py-2 rounded-lg shadow-lg border border-gray-200 hover:bg-gray-50 transition-colors">
            🛒 Cart
          </button>
          <button className="bg-purple-600 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-purple-700 transition-colors">
            My Bookings
          </button>
        </div>
      </div>

      {/* Statistics Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">2,500+</div>
              <div className="text-gray-600">Successful Procedures</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">98%</div>
              <div className="text-gray-600">Patient Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Transformation?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied patients who have achieved their desired results with our world-class medical tourism services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/treatments"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Treatments
            </Link>
            <Link 
              href="/contact"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <p className="text-gray-600">© 2025 HealthTourism. All rights reserved.</p>
            <div className="flex space-x-6">
              <Link href="/privacy" className="text-gray-600 hover:text-gray-900">Privacy Policy</Link>
              <Link href="/terms" className="text-gray-600 hover:text-gray-900">Terms of Service</Link>
              <Link href="/cookies" className="text-gray-600 hover:text-gray-900">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

