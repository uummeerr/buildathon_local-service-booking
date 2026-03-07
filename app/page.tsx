'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function LandingPage() {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false)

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

          <figure className="mt-10 mx-auto w-full max-w-4xl">
            <figcaption className="mb-3 text-sm md:text-base text-gray-600">
              Watch how booking works on Serwisely
            </figcaption>
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100 shadow-lg">
              {!isVideoLoaded ? (
                <button
                  type="button"
                  className="group relative h-full w-full"
                  onClick={() => setIsVideoLoaded(true)}
                  aria-label="Play Serwisely booking demo video"
                >
                  <img
                    src="https://img.youtube.com/vi/t0YKE9VCndw/maxresdefault.jpg"
                    alt="Serwisely booking process video thumbnail"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/25" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="rounded-full bg-white/95 px-5 py-2 text-sm font-semibold text-gray-900 shadow-md">
                      Play Demo
                    </span>
                  </div>
                </button>
              ) : (
                <iframe
                  className="h-full w-full"
                  src="https://www.youtube.com/embed/t0YKE9VCndw?rel=0"
                  
                  title="Serwisely service booking process demo"
                  loading="lazy"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              )}
            </div>
          </figure>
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

  <p className="text-gray-400 text-xs">
    Making services accessible to everyone
    anyfeedback/improvemnts/queries? reach us  onevector60@gmail.com
  </p>

  <p className="text-gray-400 text-xs">
    © 2026 Serwisely. All rights reserved.
  </p>

</div>
        </div>
      </footer>
    </div>
  )
}
