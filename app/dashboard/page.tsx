'use client'
import { useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const router = useRouter()

  useEffect(() => {
    const redirect = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role === 'customer') router.push('/customer')
      else if (profile?.role === 'provider') router.push('/provider')
      else if (profile?.role === 'admin') router.push('/admin')
      else router.push('/login')
    }
    redirect()
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950">
      <p className="text-white text-xl">Loading your dashboard...</p>
    </main>
  )
}