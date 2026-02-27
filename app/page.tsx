import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        <h1 className="text-6xl font-bold mb-4">
          Dev<span className="text-green-400">Vault</span>
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          The free freelance marketplace for developers and ethical hackers.
          No fees. No bullshit. Just talent.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/signup" className="bg-green-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-green-300 transition">
            Get Started Free
          </Link>
          <Link href="/browse" className="border border-green-400 text-green-400 px-6 py-3 rounded-lg font-bold hover:bg-green-400 hover:text-black transition">
            Browse Talent
          </Link>
        </div>
      </div>
    </main>
  )
}
