'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabase'
import Link from 'next/link'

export default function Browse() {
    const [freelancers, setFreelancers] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetch = async () => {
            const { data } = await supabase
                .from('profiles')
                .select('*')
                .eq('role', 'freelancer')
            setFreelancers(data || [])
            setLoading(false)
        }
        fetch()
    }, [])

    return (
        <main className="min-h-screen bg-black text-white px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-4xl font-bold">Find <span className="text-green-400">Talent</span></h1>
                        <p className="text-gray-400 mt-1">Developers & ethical hackers for hire. Free to contact.</p>
                    </div>
                    <Link href="/signup" className="bg-green-400 text-black px-5 py-2 rounded-lg font-bold hover:bg-green-300 transition">
                        Join Free
                    </Link>
                </div>

                {loading && <p className="text-gray-400">Loading...</p>}

                {!loading && freelancers.length === 0 && (
                    <div className="text-center py-20">
                        <p className="text-gray-400 text-xl">No freelancers yet.</p>
                        <p className="text-gray-600 mt-2">Be the first to join.</p>
                        <Link href="/signup" className="inline-block mt-6 bg-green-400 text-black px-6 py-3 rounded-lg font-bold hover:bg-green-300 transition">
                            Create Profile
                        </Link>
                    </div>
                )}

                <div className="grid gap-4">
                    {freelancers.map(f => (
                        <div key={f.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-green-400 transition">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h2 className="text-xl font-bold text-green-400">@{f.username}</h2>
                                    <p className="text-gray-400 mt-1">{f.bio || 'No bio yet.'}</p>
                                    <div className="flex gap-2 mt-3 flex-wrap">
                                        {f.skills?.map((s: string) => (
                                            <span key={s} className="bg-gray-800 text-green-400 text-sm px-3 py-1 rounded-full">{s}</span>
                                        ))}
                                    </div>
                                </div>
                                <Link href={`/profile/${f.username}`} className="border border-green-400 text-green-400 px-4 py-2 rounded-lg hover:bg-green-400 hover:text-black transition text-sm font-bold">
                                    View
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    )
}