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
  const isVIP = Boolean(ticket?.isVIP)

  useEffect(() => {
    if (ticket?._id) {
      QRCode.toDataURL(ticket._id, { width: 180, margin: 1 }).then(setQrDataUrl)
    }
  }, [ticket?._id])

  return (
    <div className="space-y-6">
      {/* Ticket Front */}
      <div 
        ref={frontRef} 
        className={`w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border p-6 ${
          isVIP
            ? 'bg-gradient-to-br from-amber-900 via-yellow-800 to-amber-900 border-yellow-500/50'
            : 'bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-950 border-indigo-700/50'
        }`}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 shadow-lg ${
          isVIP 
            ? 'bg-gradient-to-br from-yellow-300 to-amber-500' 
            : 'bg-gradient-to-br from-yellow-400 to-orange-500'
        }`}>
            <span className="text-4xl">👑</span>
          </div>
          {isVIP && (
            <span className="inline-block bg-yellow-400/20 text-yellow-300 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-yellow-400/30 mb-2">
              TEACHER VIP PASS
            </span>
          )}
          <h1 className={`text-3xl font-black text-transparent bg-clip-text tracking-wide ${
            isVIP 
              ? 'bg-gradient-to-r from-yellow-200 to-amber-300' 
              : 'bg-gradient-to-r from-yellow-300 to-orange-400'
          }`}>
            FRESHER WELCOME
          </h1>
          <p className={`text-sm mt-2 font-medium tracking-wider uppercase ${
            isVIP ? 'text-yellow-100' : 'text-indigo-200'}`}>
            King & Queen Selection
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-4 my-6">
          <div className={`h-px bg-gradient-to-r from-transparent ${
          isVIP ? 'via-yellow-300' : 'via-yellow-400'} to-transparent flex-1`}></div>
          <div className={`w-3 h-3 rounded-full ${isVIP ? 'bg-yellow-300' : 'bg-yellow-400'`}></div>
          <div className={`h-px bg-gradient-to-r from-transparent ${
          isVIP ? 'via-yellow-300' : 'via-yellow-400'} to-transparent flex-1`}></div>
        </div>

        {/* Ticket ID */}
        <div className="text-center mb-8">
          <p className={`text-xs uppercase tracking-widest mb-1 ${isVIP ? 'text-yellow-200' : 'text-indigo-300'}`}>
            {isVIP ? 'VIP Ticket Code' : 'Ticket Code'}
          </p>
          <p className="text-3xl font-black text-white font-mono tracking-widest">
            #{ticket?._id?.slice(-8).toUpperCase()}
          </p>
        </div>

        {/* QR Code */}
        <div className="flex justify-center mb-6">
          <div className={`p-4 rounded-2xl shadow-xl ${isVIP ? 'bg-gradient-to-br from-yellow-100 to-yellow-200' : 'bg-white'}`}>
            {qrDataUrl && <img src={qrDataUrl} alt="QR Code" className="w-40 h-40" />}
          </div>
        </div>

        {/* Footer */}
        <div className={`text-center text-xs space-y-1 ${isVIP ? 'text-yellow-200' : 'text-indigo-300'}`}>
          <p>{isVIP ? '👨‍🏫 Teacher Entry Pass' : '🎓 Student Entry Pass'}</p>
          <p>📅 Valid on Event Day</p>
          <p>🍔 Food Credit: {ticket?.food_credit?.toLocaleString()} MMK</p>
        </div>
      </div>

      {/* Ticket Back */}
      <div 
        ref={backRef} 
        className={`w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl border p-6 ${
          isVIP
            ? 'bg-gradient-to-br from-amber-900 via-yellow-900 to-amber-900 border-yellow-700/50'
            : 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-slate-700/50'
        }`}
      >
        <h2 className={`text-xl font-bold mb-6 text-center ${isVIP ? 'text-yellow-400' : 'text-yellow-400'}`}>
          {isVIP ? 'VIP Event Details 👑' : 'Event Details'}
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl">
            <span className="text-2xl">📍</span>
            <div>
              <p className={`text-xs uppercase tracking-wider mb-1 ${isVIP ? 'text-yellow-300' : 'text-slate-400'}`}>
                Venue
              </p>
              <p className="text-white font-semibold">Main Campus Auditorium</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl">
            <span className="text-2xl">📅</span>
            <div>
              <p className={`text-xs uppercase tracking-wider mb-1 ${isVIP ? 'text-yellow-300' : 'text-slate-400'}`}>
                Date & Time
              </p>
              <p className="text-white font-semibold">To Be Announced</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 bg-slate-700/30 rounded-xl">
            <span className="text-2xl">🎤</span>
            <div>
              <p className={`text-xs uppercase tracking-wider mb-1 ${isVIP ? 'text-yellow-300' : 'text-slate-400'}`}>
                Organized By
              </p>
              <p className="text-white font-semibold">Student Council Committee</p>
            </div>
          </div>

          <div className={`flex items-start gap-3 p-4 rounded-xl ${
            isVIP 
              ? 'bg-yellow-500/20 border border-yellow-500/30' 
              : 'bg-yellow-500/10 border border-yellow-500/20'
          }`}>
            <span className="text-2xl">⚠️</span>
            <div>
              <p className={`text-xs uppercase tracking-wider mb-1 ${isVIP ? 'text-yellow-300' : 'text-yellow-400'}`}>
                Important Note
              </p>
              <p className="text-slate-300 text-sm">
                {isVIP 
                  ? 'VIP ticket includes priority seating and complimentary refreshments. Valid for one teacher only.' 
                  : 'This ticket is valid for one person only. Do not lose your ticket.'}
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
