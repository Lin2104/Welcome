import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import mongoose from 'mongoose'

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    const db = mongoose.connection.db
    const { candidateId, ticketId } = await request.json()

    const candidate = await db.collection('candidates').findOne({ _id: new mongoose.Types.ObjectId(candidateId) })
    let ticket = null
    
    // First try to find ticket by ID or partial ID
    if (mongoose.Types.ObjectId.isValid(ticketId)) {
      ticket = await db.collection('tickets').findOne({ _id: new mongoose.Types.ObjectId(ticketId) })
    }
    if (!ticket && ticketId.length === 8) {
      const allTickets = await db.collection('tickets').find().sort({ createdAt: -1 }).toArray()
      ticket = allTickets.find(t => String(t._id).startsWith(ticketId))
    }

    if (!candidate || !ticket) {
      return NextResponse.json({ error: 'Candidate or ticket not found' }, { status: 404 })
    }

    const voteField = candidate.category === 'king' ? 'voted_king' : 'voted_queen'
    if (ticket[voteField as keyof typeof ticket]) {
      return NextResponse.json({ error: 'Already voted for this category' }, { status: 400 })
    }

    await db.collection('votes').insertOne({
      candidate_id: candidateId,
      ticket_id: ticket._id,
      createdAt: new Date(),
      updatedAt: new Date()
    })
    
    await db.collection('tickets').updateOne(
      { _id: ticket._id },
      { $set: { [voteField]: true, updatedAt: new Date() } }
    )
    
    await db.collection('candidates').updateOne(
      { _id: candidate._id },
      { $inc: { votes: 1 }, $set: { updatedAt: new Date() } }
    )

    return NextResponse.json({ message: 'Vote recorded' }, { status: 201 })
  } catch (error: any) {
    if (error.code === 11000) {
      return NextResponse.json({ error: 'Already voted for this candidate' }, { status: 400 })
    }
    console.error(error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
