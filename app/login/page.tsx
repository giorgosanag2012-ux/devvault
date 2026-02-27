'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Login() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleLogin = async () => {
        setLoading(true)
        setError('')
        const { error: loginError } = await supabase.auth.signInWithPassword({ email, password })
        if (loginError) { setError(loginError.message); setLoading(false); return }
        router.push('/browse')
    }

    return (
        <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <h1 className="text-4xl font-bold mb-2">Welcome back to <span className="text-green-400">DevVault</span></h1>
                <p className="text-gray-400 mb-8">Good to see you again.</p>

                {error && <p className="text-red-400 mb-4">{error}</p>}

                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-green-400" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:border-green-400" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

                <button onClick={handleLogin} disabled={loading} className="w-full bg-green-400 text-black py-3 rounded-lg font-bold hover:bg-green-300 transition">
                    {loading ? 'Logging in...' : 'Login'}
                </button>

                <p className="text-center text-gray-400 mt-4">No account? <Link href="/signup" className="text-green-400">Sign up free</Link></p>
            </div>
        </main>
    )
}