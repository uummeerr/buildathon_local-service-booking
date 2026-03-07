'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

export default function AdminDashboard() {
  const [providers, setProviders] = useState<any[]>([])
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data: providerData } = await supabase
        .from('providers')
        .select('*, profiles(full_name, city)')
        .order('approved', { ascending: true })
      setProviders(providerData || [])

      const { data: bookingData } = await supabase
        .from('bookings')
        .select('*')
        .order('created_at', { ascending: false })
      setBookings(bookingData || [])

      setLoading(false)
    }
    load()
  }, [])

  const approveProvider = async (id: string) => {
    const { error } = await supabase
      .from('providers')
      .update({ approved: true })
      .eq('id', id)
    if (!error) {
      setProviders(providers.map(p =>
        p.id === id ? { ...p, approved: true } : p
      ))
    }
  }

  const rejectProvider = async (id: string) => {
    const { error } = await supabase
      .from('providers')
      .delete()
      .eq('id', id)
    if (!error) {
      setProviders(providers.filter(p => p.id !== id))
    }
  }

  if (loading) return <p className="text-white p-8">Loading...</p>

  return (
    <main className="min-h-screen bg-gray-950 p-8">
      <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
      <p className="text-gray-400 mb-8">Manage providers and monitor bookings</p>

      {/* Providers Section */}
      <h2 className="text-xl font-bold text-white mb-4">
        Service Providers
        <span className="ml-2 text-sm text-yellow-400">
          ({providers.filter(p => !p.approved).length} pending)
        </span>
      </h2>

      <div className="space-y-4 mb-12">
        {providers.length === 0 && <p className="text-gray-400">No providers yet.</p>}
        {providers.map(provider => (
          <div key={provider.id} className="bg-gray-900 p-6 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-white font-semibold">{provider.profiles?.full_name}</p>
              <p className="text-gray-400 text-sm capitalize">{provider.category} • ₹{provider.hourly_rate}/hr</p>
              <p className="text-gray-400 text-sm">📍 {provider.profiles?.city}</p>
              <p className="text-gray-400 text-sm mt-1">{provider.bio}</p>
            </div>
            <div className="flex flex-col gap-2 ml-4">
              {!provider.approved ? (
                <>
                  <button onClick={() => approveProvider(provider.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm">
                    ✅ Approve
                  </button>
                  <button onClick={() => rejectProvider(provider.id)}
                    className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-sm">
                    ❌ Reject
                  </button>
                </>
              ) : (
                <span className="text-green-400 font-semibold">Approved ✅</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bookings Overview */}
      <h2 className="text-xl font-bold text-white mb-4">All Bookings ({bookings.length})</h2>
      <div className="space-y-3">
        {bookings.length === 0 && <p className="text-gray-400">No bookings yet.</p>}
        {bookings.map(booking => (
          <div key={booking.id} className="bg-gray-900 p-4 rounded-xl flex justify-between items-center">
            <div>
              <p className="text-white font-semibold capitalize">{booking.category}</p>
              <p className="text-gray-400 text-sm">📍 {booking.address}</p>
              <p className="text-gray-400 text-sm">
                {booking.scheduled_at ? new Date(booking.scheduled_at).toLocaleString() : 'No date set'}
              </p>
            </div>
            <span className={`font-semibold capitalize ${
              booking.status === 'completed' ? 'text-green-400' :
              booking.status === 'confirmed' ? 'text-blue-400' :
              booking.status === 'in_progress' ? 'text-orange-400' :
              booking.status === 'cancelled' ? 'text-red-400' :
              'text-yellow-400'
            }`}>
              {booking.status}
            </span>
          </div>
        ))}
      </div>
    </main>
  )
}