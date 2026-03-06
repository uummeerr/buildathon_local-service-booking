import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-950">
      <h1 className="text-4xl font-bold text-white mb-4">Local Services Platform</h1>
      <p className="text-gray-400 mb-8">Connect with trusted local professionals</p>
      <div className="flex gap-4">
        <Link href="/login"
          className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200">
          Login
        </Link>
        <Link href="/signup"
          className="border border-white text-white px-6 py-3 rounded-lg hover:bg-gray-800">
          Sign Up
        </Link>
      </div>
    </main>
  )
}