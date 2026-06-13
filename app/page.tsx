'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import BottomNavigation from '@/components/BottomNavigation'

export default function Home() {
  const router = useRouter()
  const [ticket, setTicket] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedTicketId = localStorage.getItem('ticketId')
    if (!storedTicketId || storedTicketId === 'undefined') {
      localStorage.removeItem('ticketId')
      router.push('/login')
      return
    }
    loadTicket(storedTicketId)
  }, [router])

  const loadTicket = async (ticketId: string) => {
    try {
      const res = await fetch(`/api/tickets?id=${ticketId}`)
      const data = await res.json()
      
      if (!res.ok || !data || Array.isArray(data)) {
        localStorage.removeItem('ticketId')
        router.push('/login')
        return
      }
      
      // If we got a ticket and the stored ID is different (partial match), update localStorage
      if (data._id !== ticketId) {
        localStorage.setItem('ticketId', data._id)
      }
      
      setTicket(data)
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  const ticketIdDisplay = ticket?._id ? ticket._id.slice(-8) : 'N/A'

  return (
    <div className="pb-24">
      <div className="p-6">
        <div className="bg-gradient-to-br from-royal-blue to-deep-purple rounded-2xl p-6 mb-6">
          <h1 className="text-2xl font-bold text-gold mb-2">
            Welcome! 👑
          </h1>
          <p className="text-slate-200">
            Ticket #{ticketIdDisplay}
          </p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Food Credit</p>
            <p className="text-3xl font-bold text-gold">
              {Number(ticket?.food_credit || 0).toLocaleString()} MMK
            </p>
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <p className="text-slate-400 text-sm">Votes Cast</p>
            <p className="text-3xl font-bold text-white">
              {(ticket?.voted_king ? 1 : 0) + (ticket?.voted_queen ? 1 : 0)}/2
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => router.push('/contestants')}
            className="w-full bg-gold text-royal-blue font-bold py-4 rounded-xl hover:bg-yellow-300 transition-colors"
          >
            Vote Now!
          </button>
          <button
            onClick={() => router.push('/wallet')}
            className="w-full bg-slate-700 text-white font-bold py-4 rounded-xl hover:bg-slate-600 transition-colors"
          >
            View Wallet
          </button>
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
