'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function CustomerDashboard() {
  const [providers, setProviders] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [bookingForm, setBookingForm] = useState({
    provider_id: '', category: '', address: '', notes: '', scheduled_at: ''
  })
  const [showForm, setShowForm] = useState(false)
  const [selectedProvider, setSelectedProvider] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [success, setSuccess] = useState(false)
  const [reviews, setReviews] = useState<any>({})

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)

      const { data: providerData } = await supabase
        .from('providers')
        .select('*, profiles(full_name, city)')
      setProviders(providerData || [])

      if (user) {
        const { data: bookingData } = await supabase
          .from('bookings')
          .select('*')
          .eq('customer_id', user.id)
          .order('created_at', { ascending: false })
        setBookings(bookingData || [])
      }
    }
    load()
  }, [])

  const handleBook = (provider: any) => {
    setSelectedProvider(provider)
    setBookingForm({...bookingForm, provider_id: provider.id, category: provider.category})
    setShowForm(true)
  }

  const submitBooking = async () => {
    const { error } = await supabase.from('bookings').insert({
      customer_id: user.id,
      provider_id: bookingForm.provider_id,
      category: bookingForm.category,
      address: bookingForm.address,
      notes: bookingForm.notes,
      scheduled_at: bookingForm.scheduled_at ? new Date(bookingForm.scheduled_at).toISOString() : null,
      status: 'requested'
    })
    if (error) { alert('Error: ' + error.message); return }
    setSuccess(true)
    setShowForm(false)
    const { data } = await supabase
      .from('bookings')
      .select('*')
      .eq('customer_id', user.id)
      .order('created_at', { ascending: false })
    setBookings(data || [])
  }

  const submitReview = async (booking: any) => {
    const reviewData = reviews[booking.id]
    if (!reviewData?.rating) { alert('Please select a star rating first!'); return }

    const { error } = await supabase.from('reviews').insert({
      booking_id: booking.id,
      customer_id: user.id,
      provider_id: booking.provider_id,
      rating: reviewData.rating,
      comment: reviewData.comment || ''
    })
    if (error) { alert('Error: ' + error.message); return }

    setBookings(bookings.map((b: any) =>
      b.id === booking.id ? { ...b, reviewed: true } : b
    ))
  }

  const statusColor: any = {
    requested: 'text-yellow-400',
    confirmed: 'text-blue-400',
    in_progress: 'text-orange-400',
    completed: 'text-green-400',
    cancelled: 'text-red-400'
  }

  return (
    <main className="min-h-screen bg-gray-950 p-8">
      <h1 className="text-3xl font-bold text-white mb-2">Find a Service</h1>
      <p className="text-gray-400 mb-8">Browse and book local professionals</p>

      {success && <p className="text-green-400 mb-6">✅ Booking request sent successfully!</p>}

      {/* Booking Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-xl w-full max-w-md">
            <h2 className="text-xl font-bold text-white mb-4">
              Book {selectedProvider?.profiles?.full_name}
            </h2>
            <p className="text-gray-400 mb-4 capitalize">
              Service: {selectedProvider?.category} • ₹{selectedProvider?.hourly_rate}/hr
            </p>
            <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
              placeholder="Your address"
              onChange={e => setBookingForm({...bookingForm, address: e.target.value})} />
            <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
              type="datetime-local"
              onChange={e => setBookingForm({...bookingForm, scheduled_at: e.target.value})} />
            <textarea className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-6"
              placeholder="Any notes for the provider..."
              rows={3}
              onChange={e => setBookingForm({...bookingForm, notes: e.target.value})} />
            <div className="flex gap-3">
              <button onClick={submitBooking}
                className="flex-1 bg-white text-black p-3 rounded font-semibold hover:bg-gray-200">
                Confirm Booking
              </button>
              <button onClick={() => setShowForm(false)}
                className="flex-1 border border-gray-600 text-white p-3 rounded hover:bg-gray-800">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Providers List */}
      <h2 className="text-xl font-bold text-white mb-4">Available Providers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        {providers.length === 0 && <p className="text-gray-400">No providers yet.</p>}
        {providers.map((provider: any) => (
          <div key={provider.id} className="bg-gray-900 p-6 rounded-xl">
            <h3 className="text-white font-bold text-lg">{provider.profiles?.full_name}</h3>
            <p className="text-gray-400 capitalize mb-1">{provider.category}</p>
            <p className="text-gray-400 mb-1">📍 {provider.profiles?.city}</p>
            <p className="text-white font-semibold mb-4">₹{provider.hourly_rate}/hr</p>
            <p className="text-gray-400 text-sm mb-4">{provider.bio}</p>
            <button onClick={() => handleBook(provider)}
              className="w-full bg-white text-black p-2 rounded font-semibold hover:bg-gray-200">
              Book Now
            </button>
          </div>
        ))}
      </div>

      {/* My Bookings */}
      <h2 className="text-xl font-bold text-white mb-4">My Bookings</h2>
      <div className="space-y-3">
        {bookings.length === 0 && <p className="text-gray-400">No bookings yet.</p>}
        {bookings.map((booking: any) => (
          <div key={booking.id} className="bg-gray-900 p-4 rounded-xl">
            <div className="flex justify-between items-center mb-2">
              <div>
                <p className="text-white font-semibold capitalize">{booking.category}</p>
                <p className="text-gray-400 text-sm">{booking.address}</p>
                <p className="text-gray-400 text-sm">
                  {booking.scheduled_at ? new Date(booking.scheduled_at).toLocaleString() : ''}
                </p>
              </div>
              <span className={`font-semibold capitalize ${statusColor[booking.status]}`}>
                {booking.status}
              </span>
            </div>

            {/* Review form */}
            {booking.status === 'completed' && !booking.reviewed && (
              <div className="mt-3 border-t border-gray-700 pt-3">
                <p className="text-white text-sm font-semibold mb-2">Leave a Review</p>
                <div className="flex gap-2 mb-2">
                  {[1,2,3,4,5].map((star: number) => (
                    <button key={star}
                      onClick={() => setReviews({...reviews, [booking.id]: {...reviews[booking.id], rating: star}})}
                      className={`text-2xl ${reviews[booking.id]?.rating >= star ? 'text-yellow-400' : 'text-gray-600'}`}>
                      ★
                    </button>
                  ))}
                </div>
                <input className="w-full bg-gray-800 text-white border border-gray-700 p-2 rounded mb-2 text-sm"
                  placeholder="Write a comment..."
                  onChange={e => setReviews({...reviews, [booking.id]: {...reviews[booking.id], comment: e.target.value}})} />
                <button onClick={() => submitReview(booking)}
                  className="bg-white text-black px-4 py-2 rounded text-sm font-semibold hover:bg-gray-200">
                  Submit Review ⭐
                </button>
              </div>
            )}
            {booking.reviewed && (
              <p className="text-green-400 text-sm mt-2">✅ Review submitted!</p>
            )}
          </div>
        ))}
      </div>
    </main>
  )
}