'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function Profile() {
    const { username } = useParams()
    const [profile, setProfile] = useState<any>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('username', username)
                .single()
            setProfile(data)
            setLoading(false)
        }
        fetch()
    }, [username])

    if (loading) return <main className="min-h-screen bg-black text-white flex items-center justify-center"><p className="text-gray-400">Loading...</p></main>
    if (!profile) return <main className="min-h-screen bg-black text-white flex items-center justify-center"><p className="text-gray-400">Profile not found.</p></main>

    return (
        <main className="min-h-screen bg-black text-white px-4 py-12">
            <div className="max-w-2xl mx-auto">
                <Link href="/browse" className="text-gray-400 hover:text-green-400 transition mb-8 inline-block">← Back to Browse</Link>

                <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
                    <h1 className="text-4xl font-bold text-green-400">@{profile.username}</h1>
                    <p className="text-gray-400 mt-3 text-lg">{profile.bio || 'No bio yet.'}</p>

                    {profile.skills?.length > 0 && (
                        <div className="mt-6">
                            <h2 className="text-gray-500 text-sm uppercase mb-3">Skills</h2>
                            <div className="flex gap-2 flex-wrap">
                                {profile.skills.map((s: string) => (
                                    <span key={s} className="bg-gray-800 text-green-400 px-3 py-1 rounded-full text-sm">{s}</span>
                                ))}
                            </div>
                        </div>
                    )}

                    {profile.github_url && (
                        <a href={profile.github_url} target="_blank" className="inline-block mt-6 border border-gray-700 text-gray-300 px-4 py-2 rounded-lg hover:border-green-400 hover:text-green-400 transition">
                            GitHub →
                        </a>
                    )}

                    {profile.portfolio_url && (
                        <a href={profile.portfolio_url} target="_blank" className="inline-block mt-3 ml-3 border border-gray-700 text-gray-300 px-4 py-2 rounded-lg hover:border-green-400 hover:text-green-400 transition">
                            Portfolio →
                        </a>
                    )}

                    <div className="mt-8 pt-8 border-t border-gray-800">
                        <a href={`mailto:?subject=Project via DevVault&body=Hi @${profile.username}, I found you on DevVault and would like to work with you.`} className="w-full block text-center bg-green-400 text-black py-3 rounded-lg font-bold hover:bg-green-300 transition">
                            Contact Freelancer
                        </a>
                    </div>
                </div>
            </div>
        </main>
    )
}