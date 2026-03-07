'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function ProviderDashboard() {
  const [user, setUser] = useState<any>(null)
  const [provider, setProvider] = useState<any>(null)
  const [bookings, setBookings] = useState<any[]>([])
  const [form, setForm] = useState({ bio: '', category: '', hourly_rate: '' })
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      if (user) {
        const { data: providerData } = await supabase
          .from('providers')
          .select('*')
          .eq('user_id', user.id)
          .single()

        if (providerData) {
          setProvider(providerData)
          // Load bookings for this provider
          const { data: bookingData } = await supabase
            .from('bookings')
            .select('*')
            .eq('provider_id', providerData.id)
            .order('created_at', { ascending: false })
          setBookings(bookingData || [])
        }
      }
      setLoading(false)
    }
    load()
  }, [])

  const saveProfile = async () => {
    const { error } = await supabase.from('providers').upsert({
      user_id: user.id,
      bio: form.bio,
      category: form.category,
      hourly_rate: parseFloat(form.hourly_rate),
      availability: true,
      approved: false
    })
    if (!error) setSaved(true)
  }

  const updateStatus = async (bookingId: string, status: string) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status })
      .eq('id', bookingId)
    if (!error) {
      setBookings(bookings.map(b =>
        b.id === bookingId ? { ...b, status } : b
      ))
    }
  }

  const statusColor: any = {
    requested: 'text-yellow-400',
    confirmed: 'text-blue-400',
    in_progress: 'text-orange-400',
    completed: 'text-green-400',
    cancelled: 'text-red-400'
  }

  if (loading) return <p className="text-white p-8">Loading...</p>

  return (
    <main className="min-h-screen bg-gray-950 p-8">
      <h1 className="text-3xl font-bold text-white mb-2">Provider Dashboard</h1>

      {!provider ? (
        <div className="bg-gray-900 p-6 rounded-xl max-w-lg mt-6">
          <h2 className="text-xl font-bold text-white mb-4">Set Up Your Profile</h2>
          {saved && <p className="text-green-400 mb-4">Profile saved! Waiting for admin approval.</p>}

          <select className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
            onChange={e => setForm({...form, category: e.target.value})}>
            <option value="">Select your service category</option>
            <option value="plumbing">Plumbing</option>
            <option value="electrical">Electrical</option>
            <option value="cleaning">Cleaning</option>
            <option value="carpentry">Carpentry</option>
            <option value="painting">Painting</option>
            <option value="gardening">Gardening</option>
          </select>

          <textarea className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
            placeholder="Tell customers about yourself..."
            rows={3}
            onChange={e => setForm({...form, bio: e.target.value})} />

          <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-6"
            placeholder="Hourly rate (₹)" type="number"
            onChange={e => setForm({...form, hourly_rate: e.target.value})} />

          <button onClick={saveProfile}
            className="w-full bg-white text-black p-3 rounded font-semibold hover:bg-gray-200">
            Save Profile
          </button>
        </div>
      ) : (
        <div className="mt-4">
          {/* Profile Card */}
          <div className="bg-gray-900 p-6 rounded-xl max-w-lg mb-8">
            <h2 className="text-xl font-bold text-white mb-2">Your Profile</h2>
            <p className="text-gray-400">Category: <span className="text-white capitalize">{provider.category}</span></p>
            <p className="text-gray-400">Rate: <span className="text-white">₹{provider.hourly_rate}/hr</span></p>
            <p className="text-gray-400">Status: <span className={provider.approved ? 'text-green-400' : 'text-yellow-400'}>{provider.approved ? 'Approved ✅' : 'Pending Approval ⏳'}</span></p>
          </div>

          {/* Bookings */}
          <h2 className="text-xl font-bold text-white mb-4">Incoming Bookings</h2>
          {bookings.length === 0 && <p className="text-gray-400">No bookings yet.</p>}
          <div className="space-y-4">
            {bookings.map(booking => (
              <div key={booking.id} className="bg-gray-900 p-6 rounded-xl">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-white font-semibold capitalize">{booking.category}</p>
                    <p className="text-gray-400 text-sm">📍 {booking.address}</p>
                    <p className="text-gray-400 text-sm">🕐 {new Date(booking.scheduled_at).toLocaleString()}</p>
                    {booking.notes && <p className="text-gray-400 text-sm mt-1">📝 {booking.notes}</p>}
                  </div>
                  <span className={`font-semibold capitalize ${statusColor[booking.status]}`}>
                    {booking.status}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 mt-3">
                  {booking.status === 'requested' && (
                    <>
                      <button onClick={() => updateStatus(booking.id, 'confirmed')}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm">
                        ✅ Accept
                      </button>
                      <button onClick={() => updateStatus(booking.id, 'cancelled')}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">
                        ❌ Reject
                      </button>
                    </>
                  )}
                  {booking.status === 'confirmed' && (
                    <button onClick={() => updateStatus(booking.id, 'in_progress')}
                      className="bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 text-sm">
                      🔧 Start Job
                    </button>
                  )}
                  {booking.status === 'in_progress' && (
                    <button onClick={() => updateStatus(booking.id, 'completed')}
                      className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm">
                      🎉 Mark Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  )
}