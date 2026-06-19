import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Ticket from '@/models/Ticket'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string; type: string }> }
) {
  try {
    const { id, type } = await params
    if (type !== 'front' && type !== 'back') {
      return NextResponse.json({ error: 'Invalid type, must be "front" or "back"' }, { status: 400 })
    }
    await dbConnect()
    console.log('Fetching ticket with id:', id)
    const ticket = await Ticket.findById(id)
    if (!ticket) {
      console.log('Ticket not found!')
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 })
    }
    console.log('Ticket found! Generating image...')
    const { generateTicketImage } = await import('@/lib/ticket-images')
    const buffer = await generateTicketImage(id, type, ticket.isVIP)
    console.log('Image generated!')
    return new NextResponse(buffer as unknown as BodyInit, {
      headers: {
        'Content-Type': 'image/png',
        'Content-Disposition': `attachment; filename="${ticket.isVIP ? 'vip-' : ''}ticket-${String(ticket._id).slice(-8)}-${type}.png"`,
      },
    })
  } catch (error) {
    console.error('Error generating ticket image:', error)
    return NextResponse.json({ error: 'Internal Server Error', details: String(error) }, { status: 500 })
  }
}
