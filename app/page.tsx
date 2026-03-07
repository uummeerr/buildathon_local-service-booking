'use client'

import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50">
        <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto w-full">
          <a href="/" className="font-bold text-xl text-blue-600">
            serwisely
          </a>
          <div className="flex items-center gap-2">
            <Link href="/login" className="bg-white text-black px-5 py-2.5 rounded border border-gray-300 hover:bg-gray-50 font-medium text-sm transition-all duration-300">
              Login
            </Link>
            <Link href="/signup" className="bg-blue-600 text-white px-5 py-2.5 rounded hover:bg-blue-700 font-medium text-sm transition-all duration-300">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="w-full max-w-6xl mx-auto px-6 py-24">
        {/* Hero Section */}
        <section className="text-center mb-24 pt-4">
          <div className="mb-8">
            <h1 className="text-5xl md:text-5xl font-bold leading-tight mb-4 text-gray-900 max-w-4xl mx-auto text-balance">
              <span className="block overflow-hidden">
                <span className="inline-block animate-slide-up">book your services</span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block animate-slide-up-delayed">at ease with</span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block animate-slide-up-delayed-2 text-blue-600">serwisely</span>
              </span>
            </h1>
          </div>
          <p className="text-base md:text-lg leading-relaxed text-gray-600 max-w-2xl mx-auto mb-8 text-balance animate-fade-in">
            book service to your nearest locality with fastly comes up service
          </p>
          <Link href="/login" className="bg-blue-600 text-white px-6 py-3 rounded font-semibold text-base hover:bg-blue-700 transition-all duration-300 animate-fade-in-delayed">
            browse services 🏃‍♂️‍➡️
          </Link>
        </section>

        {/* Pricing Section */}
        <section className="mb-24">
          <h2 className="text-4xl font-bold mb-3 text-gray-900">
            Transparent pricing for every need
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mb-10">
            Choose a service plan that fits your budget. Serwisely keeps pricing clear before you book so you can decide quickly with no confusion.
          </p>
          <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
            {[
              { title: 'Basic Visit', price: '₹299' },
              { title: 'Standard Care', price: '₹599' },
              { title: 'Premium Priority', price: '₹999' },
            ].map((plan) => (
              <div key={plan.title} className="bg-gray-50 rounded p-6 border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all duration-300">
                <h3 className="text-base font-semibold mb-2 text-gray-900">{plan.title}</h3>
                <p className="text-2xl font-bold text-blue-600">from {plan.price}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Locality Section */}
        <section className="mb-24">
          <h2 className="text-4xl font-bold mb-3 text-gray-900">
            Fastest service from your nearest locality
          </h2>
          <p className="text-gray-600 text-base max-w-2xl">
            We connect you with nearby professionals so help reaches you faster. Local matching reduces travel time and lets services start quickly when you need them most.
          </p>
        </section>

        {/* Reviews Section */}
        <section className="mb-24">
          <h2 className="text-4xl font-bold mb-3 text-gray-900">
            Professionalism backed by real reviews
          </h2>
          <p className="text-gray-600 text-base max-w-2xl">
            Every service provider is selected for quality and professionalism. Check customer ratings and reviews to confidently book trusted experts for your home and daily needs.
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-24">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* CTA Section */}
          <div className="text-center mb-16 pb-16 border-b border-gray-700">
            <h2 className="text-4xl font-bold mb-3">
              Join as a service provider
            </h2>
            <p className="max-w-2xl mx-auto mb-6 leading-relaxed text-gray-300 text-base">
              Grow your business with Serwisely and connect with customers in your area. Build trust through reviews, get steady bookings, and deliver services on your schedule.
            </p>
            <Link href="/signup"className="bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition-all duration-300 text-sm">
              Join now
            </Link>

           
            
          </div>

          <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
  
  <div className="flex items-center gap-3">
    <p className="font-semibold text-lg text-blue-600">Serwisely</p>

    <Link
      href="https://github.com/uummeerr/buildathon_local-service-booking"
      className="bg-gray-900 text-white p-2 rounded hover:bg-blue-700 transition-all duration-300"
    >
      <img
        src="https://cdn-icons-png.flaticon.com/512/25/25231.png"
        alt="GitHub"
        className="w-12 h-12"
      />
    </Link>
  </div>

  <div className="text-gray-400 text-sm text-center md:text-left">
    <p className="mb-1">Making services accessible to everyone</p>
    <p className="text-xs">
      Any feedback / improvements / queries? 
      <a href="mailto:onevector60@gmail.com" className="text-blue-400 hover:text-blue-300 ml-1 transition-colors">
        onevector60@gmail.com
      </a>
    </p>
  </div>

  <p className="text-gray-400 text-xs">
    © 2026 Serwisely. All rights reserved.
  </p>

</div>
        </div>
      </footer>
    </div>
  )
}
