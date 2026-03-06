'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Signup() {
  const router = useRouter()
  const [form, setForm] = useState({
    full_name: '', email: '', password: '', role: 'customer', city: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSignup = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: {
        data: { full_name: form.full_name, role: form.role, city: form.city }
      }
    })
    if (error) { setError(error.message); setLoading(false); return }
    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-xl shadow w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6">Create Account</h2>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Full Name"
          onChange={e => setForm({...form, full_name: e.target.value})} />

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Email" type="email"
          onChange={e => setForm({...form, email: e.target.value})} />

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Password" type="password"
          onChange={e => setForm({...form, password: e.target.value})} />

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Your City"
          onChange={e => setForm({...form, city: e.target.value})} />

        <select className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-6"
          onChange={e => setForm({...form, role: e.target.value})}>
          <option value="customer">I need services (Customer)</option>
          <option value="provider">I provide services (Provider)</option>
        </select>

        <button onClick={handleSignup} disabled={loading}
          className="w-full bg-white text-black p-3 rounded hover:bg-gray-200 font-semibold">
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>

        <p className="text-center mt-4 text-gray-400">
          Already have an account?{' '}
          <a href="/login" className="text-white underline">Login</a>
        </p>
      </div>
    </main>
  )
}