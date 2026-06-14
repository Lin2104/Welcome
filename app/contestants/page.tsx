'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import CandidateCard from '@/components/CandidateCard'
import BottomNavigation from '@/components/BottomNavigation'
import { Sparkles, Search, Loader2 } from 'lucide-react'

interface Candidate {
  _id: string
  category: 'king' | 'queen'
  number: number
  name: string
  department: string
  hobbies: string
  talents: string
  bio: string
  photo_url: string
  votes: number
}

export default function ContestantsPage() {
  const router = useRouter()
  const [ticket, setTicket] = useState<any>(null)
  const [candidates, setCandidates] = useState<Candidate[]>([])
  const [activeTab, setActiveTab] = useState<'king' | 'queen'>('king')
  const [loading, setLoading] = useState(true)
  const isVIP = Boolean(ticket?.isVIP)
  const [matchmakerQuery, setMatchmakerQuery] = useState('')
  const [matchmakerLoading, setMatchmakerLoading] = useState(false)
  const [matchmakerResults, setMatchmakerResults] = useState<any[]>([])
  const [showMatchmaker, setShowMatchmaker] = useState(false)

  useEffect(() => {
    const storedTicketId = localStorage.getItem('ticketId')
    if (!storedTicketId || storedTicketId === 'undefined') {
      localStorage.removeItem('ticketId')
      router.push('/login')
      return
    }
    loadData(storedTicketId)
  }, [router])

  const loadData = async (ticketId: string) => {
    try {
      const [ticketRes, candidatesRes] = await Promise.all([
        fetch(`/api/tickets?id=${ticketId}`),
        fetch('/api/candidates?sortBy=number'),
      ])
      
      const ticketData = await ticketRes.json()
      const candidatesData = await candidatesRes.json()
      
      if (!ticketRes.ok || !ticketData || Array.isArray(ticketData)) {
        localStorage.removeItem('ticketId')
        router.push('/login')
        return
      }
      
      if (ticketData._id !== ticketId) {
        localStorage.setItem('ticketId', ticketData._id)
      }
      
      setTicket(ticketData)
      setCandidates(candidatesData || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (candidateId: string) => {
    if (!ticket) return
    const candidate = candidates.find((c) => c._id === candidateId)
    if (!candidate) return

    const res = await fetch('/api/votes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ candidateId, ticketId: ticket._id }),
    })

    if (!res.ok) return

    const updateField = candidate.category === 'king' ? 'voted_king' : 'voted_queen'

    setTicket((prev: any) => ({
      ...prev,
      [updateField]: true,
    }))
    setCandidates((prev) =>
      prev.map((c) =>
        c._id === candidateId ? { ...c, votes: c.votes + 1 } : c
      )
    )
  }

  const handleMatchmakerSearch = async () => {
    if (!matchmakerQuery.trim()) return
    setMatchmakerLoading(true)
    try {
      const res = await fetch('/api/matchmaker', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: matchmakerQuery })
      })
      const data = await res.json()
      if (res.ok) {
        setMatchmakerResults(data)
      }
    } catch (e) {
      console.error(e)
    } finally {
      setMatchmakerLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  const filteredCandidates = candidates.filter((c) => c.category === activeTab)
  const hasVotedCategory = activeTab === 'king' ? ticket?.voted_king : ticket?.voted_queen

  return (
    <div className="pb-24">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">
            Contestants 👑
          </h1>
          {isVIP && (
            <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-500/30">
              VIP
            </span>
          )}
        </div>

        {/* Matchmaker Widget */}
        <div className="mb-8">
          <button
            onClick={() => setShowMatchmaker(!showMatchmaker)}
            className="w-full bg-gradient-to-r from-royal-blue to-deep-purple text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2"
          >
            <Sparkles size={18} />
            Find Your Perfect Vote Vibe
          </button>

          {showMatchmaker && (
            <div className="mt-4 bg-slate-800 rounded-xl p-4 border border-slate-700">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={matchmakerQuery}
                  onChange={(e) => setMatchmakerQuery(e.target.value)}
                  placeholder="Tell us about your hobbies, major, or vibe..."
                  className="flex-1 bg-slate-700 text-white px-4 py-2 rounded-lg border border-slate-600 focus:outline-none focus:border-royal-blue"
                  onKeyPress={(e) => e.key === 'Enter' && handleMatchmakerSearch()}
                />
                <button
                  onClick={handleMatchmakerSearch}
                  disabled={matchmakerLoading}
                  className="bg-gold text-royal-blue px-4 py-2 rounded-lg font-semibold flex items-center gap-2"
                >
                  {matchmakerLoading ? <Loader2 className="animate-spin" size={18} /> : <Search size={18} />}
                </button>
              </div>

              {matchmakerResults.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-gold mb-2">Your Top Matches</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {matchmakerResults.map((candidate) => (
                      <div key={candidate._id} className="bg-slate-700 rounded-xl overflow-hidden border border-slate-600">
                        <img src={candidate.photo_url} alt={candidate.name} className="w-full h-32 object-cover" />
                        <div className="p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-white">{candidate.name}</span>
                            <span className="text-xs font-semibold bg-gold/20 text-yellow-400 px-2 py-0.5 rounded-full">
                              {Math.round(candidate.score * 100)}% Match
                            </span>
                          </div>
                          <p className="text-sm text-slate-300">{candidate.department}</p>
                          <p className="text-xs text-slate-400 mt-1">Hobbies: {candidate.hobbies}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('king')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'king'
                ? isVIP
                  ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-amber-900'
                  : 'bg-gold text-royal-blue'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            King Candidates
          </button>
          <button
            onClick={() => setActiveTab('queen')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'queen'
                ? isVIP
                  ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-amber-900'
                  : 'bg-gold text-royal-blue'
                : 'bg-slate-800 text-slate-400'
            }`}
          >
            Queen Candidates
          </button>
        </div>

        <div className="space-y-4">
          {filteredCandidates.map((candidate) => (
            <CandidateCard
              key={candidate._id}
              candidate={candidate}
              hasVoted={hasVotedCategory}
              onVote={handleVote}
            />
          ))}
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
