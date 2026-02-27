'use client'
import { useState } from 'react'
import { supabase } from '../../lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function Signup() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [role, setRole] = useState('freelancer')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSignup = async () => {
        setLoading(true)
        setError('')
        const { data, error: signUpError } = await supabase.auth.signUp({ email, password })
        if (signUpError) { setError(signUpError.message); setLoading(false); return }

        await supabase.from('profiles').insert({
            id: data.user?.id,
            username,
            role,
        })
        router.push('/browse')
    }

    return (
        <main className="min-h-screen bg-black text-white flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <h1 className="text-4xl font-bold mb-2">Join <span className="text-green-400">DevVault</span></h1>
                <p className="text-gray-400 mb-8">Free forever. No bullshit.</p>

                {error && <p className="text-red-400 mb-4">{error}</p>}

                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-green-400" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-green-400" placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                <input className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:border-green-400" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />

                <div className="flex gap-4 mb-6">
                    <button onClick={() => setRole('freelancer')} className={`flex-1 py-3 rounded-lg font-bold transition ${role === 'freelancer' ? 'bg-green-400 text-black' : 'border border-gray-700 text-gray-400'}`}>Freelancer</button>
                    <button onClick={() => setRole('client')} className={`flex-1 py-3 rounded-lg font-bold transition ${role === 'client' ? 'bg-green-400 text-black' : 'border border-gray-700 text-gray-400'}`}>Client</button>
                </div>

                <button onClick={handleSignup} disabled={loading} className="w-full bg-green-400 text-black py-3 rounded-lg font-bold hover:bg-green-300 transition">
                    {loading ? 'Creating account...' : 'Create Free Account'}
                </button>

                <p className="text-center text-gray-400 mt-4">Already have an account? <Link href="/login" className="text-green-400">Login</Link></p>
            </div>
        </main>
    )
}