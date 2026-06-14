'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import BottomNavigation from '@/components/BottomNavigation'

interface AgendaItem {
  _id: string
  title: string
  isCurrent: boolean
}

export default function AgendaPage() {
  const router = useRouter()
  const [agendas, setAgendas] = useState<AgendaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedTicketId = localStorage.getItem('ticketId')
    if (!storedTicketId || storedTicketId === 'undefined') {
      localStorage.removeItem('ticketId')
      router.push('/login')
      return
    }
    loadAgendas()
    const interval = setInterval(loadAgendas, 3000)
    return () => clearInterval(interval)
  }, [router])

  const loadAgendas = async () => {
    try {
      const res = await fetch('/api/agenda')
      const data = await res.json()
      setAgendas(data || [])
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const currentAgenda = agendas.find(a => a.isCurrent)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="pb-24">
      <div className="p-6">
        <h1 className="text-3xl font-bold text-gold mb-8 text-center">Event Agenda</h1>

        <div className="relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-slate-700 -translate-x-1/2"></div>

          <div className="space-y-12">
            {agendas.map((agenda, index) => (
              <div key={agenda._id} className="relative flex items-center">
                {/* Tree Dot */}
                <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center z-10">
                  {agenda.isCurrent ? (
                    <div className="w-10 h-10 bg-green-500 rounded-full animate-ping absolute"></div>
                  ) : null}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center z-20 border-4 border-slate-900 ${
                    agenda.isCurrent ? 'bg-green-500' : 'bg-slate-700'
                  }`}>
                    {agenda.isCurrent ? '▶' : '•'}
                  </div>
                </div>

                {/* Content */}
                <div className={`flex-1 ${
                  index % 2 === 0 ? 'pr-1/2 text-right' : 'pl-1/2 text-left'
                }`}>
                  <div className={`p-4 rounded-xl border-2 ${
                    agenda.isCurrent
                      ? 'bg-green-500/20 border-green-500'
                      : 'bg-slate-800 border-slate-700'
                  }`}>
                    <h3 className={`text-xl font-bold ${
                      agenda.isCurrent ? 'text-green-400 animate-pulse' : 'text-white'
                    }`}>
                      {agenda.title}
                    </h3>
                    {agenda.isCurrent && (
                      <span className="inline-block bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full mt-2">
                        CURRENT
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {agendas.length === 0 && (
              <div className="text-center py-12 text-slate-400">
                No agenda items yet.
              </div>
            )}
          </div>
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
