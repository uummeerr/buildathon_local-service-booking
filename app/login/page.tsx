'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) { setError(error.message); setLoading(false); return }
    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950">
      <div className="bg-gray-900 p-8 rounded-xl shadow w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-6">Welcome Back</h2>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Email" type="email"
          onChange={e => setEmail(e.target.value)} />

        <input className="w-full bg-gray-800 text-white border border-gray-700 p-3 rounded mb-3"
          placeholder="Password" type="password"
          onChange={e => setPassword(e.target.value)} />

        <button onClick={handleLogin} disabled={loading}
          className="w-full bg-white text-black p-3 rounded hover:bg-gray-200 font-semibold">
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="text-center mt-4 text-gray-400">
          No account?{' '}
          <a href="/signup" className="text-white underline">Sign up</a>
        </p>
      </div>
    </main>
  )
}