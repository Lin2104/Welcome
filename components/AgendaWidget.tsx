'use client'

import { useEffect, useState } from 'react'

interface AgendaItem {
  _id: string
  title: string
  description: string
  startTime: string
  endTime: string
  category: string
  location: string
}

export default function AgendaWidget() {
  const [agendas, setAgendas] = useState<AgendaItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAgendas()
    const interval = setInterval(loadAgendas, 60000)
    return () => clearInterval(interval)
  }, [])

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

  const isOngoing = (start: string, end: string) => {
    const now = new Date()
    const startTime = new Date(start)
    const endTime = new Date(end)
    return now >= startTime && now <= endTime
  }

  const isUpcoming = (start: string) => {
    const now = new Date()
    const startTime = new Date(start)
    return startTime > now
  }

  const getCurrentAgenda = () => agendas.find(a => isOngoing(a.startTime, a.endTime))
  const getUpcomingAgendas = () => agendas.filter(a => isUpcoming(a.startTime)).slice(0, 3)
  const getPastAgendas = () => agendas.filter(a => new Date(a.endTime) < new Date())

  if (loading) {
    return (
      <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700">
        <div className="animate-pulse">
          <div className="h-6 bg-slate-700 rounded w-1/3 mb-4"></div>
          <div className="h-20 bg-slate-700 rounded mb-4"></div>
        </div>
      </div>
    )
  }

  const currentAgenda = getCurrentAgenda()
  const upcomingAgendas = getUpcomingAgendas()

  return (
    <div className="bg-slate-800/80 backdrop-blur-xl rounded-2xl p-6 border border-slate-700">
      <h2 className="text-xl font-bold text-gold mb-6 flex items-center gap-2">
        📅 Event Agenda
      </h2>

      {currentAgenda && (
        <div className="mb-6 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full animate-pulse">
              LIVE NOW
            </span>
            <h3 className="text-lg font-bold text-white">{currentAgenda.title}</h3>
          </div>
          {currentAgenda.description && <p className="text-slate-300 text-sm mb-2">{currentAgenda.description}</p>}
          <div className="flex items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              ⏰ {new Date(currentAgenda.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(currentAgenda.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
            {currentAgenda.location && <span className="flex items-center gap-1">📍 {currentAgenda.location}</span>}
            {currentAgenda.category && <span className="flex items-center gap-1">🏷️ {currentAgenda.category}</span>}
          </div>
        </div>
      )}

      {upcomingAgendas.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-slate-400 mb-3">Up Next</h4>
          <div className="space-y-3">
            {upcomingAgendas.map((agenda) => (
              <div key={agenda._id} className="p-3 bg-slate-700/50 rounded-lg border border-slate-600/50">
                <h5 className="font-medium text-white">{agenda.title}</h5>
                <div className="text-xs text-slate-400 mt-1 flex items-center gap-2">
                  <span>⏰ {new Date(agenda.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  {agenda.location && <span>📍 {agenda.location}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!currentAgenda && upcomingAgendas.length === 0 && agendas.length > 0 && (
        <div className="text-center py-8 text-slate-400">
          The event is currently not in progress. Check back later!
        </div>
      )}

      {agendas.length === 0 && (
        <div className="text-center py-8 text-slate-400">
          No agenda items yet.
        </div>
      )}
    </div>
  )
}
