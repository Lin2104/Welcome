import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Ticket from '@/models/Ticket'
import path from 'path'
import fs from 'fs/promises'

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

    // For now, let's just serve the static template image
    // In production, we can use a service like Cloudinary to generate images
    const imagePath = path.join(
      process.cwd(), 
      'assets', 
      ticket.isVIP ? (type === 'front' ? 'Vip_front.png' : 'Vip_back.png') : (type === 'front' ? 'front.png' : 'back.png')
    )
    const buffer = await fs.readFile(imagePath)
    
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
