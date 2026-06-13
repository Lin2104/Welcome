'use client'

import React, { useEffect, useRef, useState } from 'react'
import QRCode from 'qrcode'

interface TicketDesignProps {
  ticket: any
}

export default function TicketDesign({ ticket }: TicketDesignProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('')
  const frontRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ticket?._id) {
      QRCode.toDataURL(ticket._id, { width: 180, margin: 1 }).then(setQrDataUrl)
    }
  }, [ticket?._id])

  return (
    <div className="space-y-6">
      {/* Ticket Front */}
      <div ref={frontRef} className="w-full max-w-md mx-auto bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 rounded-3xl overflow-hidden shadow-2xl border border-indigo-700/50 p-6">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4 shadow-lg">
            <span className="text-4xl">👑</span>
          </div>
          <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400 tracking-wide">
            FRESHER WELCOME
          </h1>
          <p className="text-indigo-200 text-sm mt-2 font-medium tracking-wider uppercase">
            King & Queen Selection
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent flex-1"></div>
          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
          <div className="h-px bg-gradient-to-r from-transparent via-yellow-400 to-transparent flex-1"></div>
        </div>

        {/* Ticket ID */}
        <div className="text-center mb-8">
          <p className="text-indigo-300 text-xs uppercase tracking-widest mb-1">Ticket Code</p>
          <p className="text-3xl font-black text-white font-mono tracking-widest">
            #{ticket?._id?.slice(-8).toUpperCase()}
          </p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className="bg-white p-4 rounded-2xl shadow-xl">
            {qrDataUrl && <img src={qrDataUrl} alt="QR Code" className="w-40 h-40" />}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-indigo-300 text-xs space-y-1">
          <p>🎓 Student Entry Pass</p>
          <p>📅 Valid on Event Day</p>
          <p>🍔 Food Credit: {ticket?.food_credit?.toLocaleString()} MMK</p>
        </div>
      </div>

      {/* Ticket Back */}
      <div ref={backRef} className="w-full max-w-md mx-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-700/50 p-6">
        <h2 className="text-xl font-bold text-yellow-400 mb-6 text-center">Event Details</h2>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-xl">
            <span className="text-2xl">📍</span>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Venue</p>
              <p className="text-white font-semibold">Main Campus Auditorium</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-xl">
            <span className="text-2xl">📅</span>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Date & Time</p>
              <p className="text-white font-semibold">To Be Announced</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-slate-700/50 rounded-xl">
            <span className="text-2xl">🎤</span>
            <div>
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Organized By</p>
              <p className="text-white font-semibold">Student Council Committee</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="text-yellow-400 text-xs uppercase tracking-wider mb-1">Important Note</p>
              <p className="text-slate-300 text-sm">
                This ticket is valid for one person only. Do not lose your ticket.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-700">
          <p className="text-center text-slate-500 text-xs">
            Ticket Status: <span className={ticket?.disabled ? 'text-red-400' : 'text-green-400'}>
              {ticket?.disabled ? 'DISABLED' : 'ACTIVE'}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
