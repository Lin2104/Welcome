'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import CandidateCard from '@/components/CandidateCard'
import BottomNavigation from '@/components/BottomNavigation'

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
      
      // If we got a ticket and the stored ID is different (partial match), update localStorage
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  const filteredCandidates = candidates.filter((c) => c.category === activeTab)
  const hasVotedCategory =
    activeTab === 'king' ? ticket?.voted_king : ticket?.voted_queen

  return (
    <div className="pb-24">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">
            Contestants 👑
          </h1>
          {isVIP && (
            <span className="bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-400/30">
              VIP
            </span>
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
