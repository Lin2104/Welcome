'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import BottomNavigation from '@/components/BottomNavigation'
import { Wallet } from 'lucide-react'

export default function WalletPage() {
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
      
      // Ensure food_credit is a number
      const processedTicket = {
        ...data,
        food_credit: Number(data.food_credit ?? 5000)
      }
      
      setTicket(processedTicket)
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
        <h1 className="text-2xl font-bold text-white mb-6">
          My Wallet 💳
        </h1>
        
        <div className="bg-gradient-to-br from-royal-blue to-deep-purple rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
          <Wallet size={32} className="text-gold" />
          <span className="text-slate-300 text-sm">
            Ticket #{ticketIdDisplay}
          </span>
        </div>
        <div>
          <p className="text-slate-300 text-sm mb-1">Available Balance</p>
          <p className="text-4xl font-bold text-white">
            {Number(ticket?.food_credit ?? 0).toLocaleString()} MMK
          </p>
        </div>
      </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
