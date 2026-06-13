import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import Setting from '@/models/Setting'

export async function GET(request: NextRequest) {
  try {
    await dbConnect()
    const { searchParams } = new URL(request.url)
    const key = searchParams.get('key')

    if (key) {
      const setting = await Setting.findOne({ key })
      if (!setting) {
        return NextResponse.json({ error: 'Setting not found' }, { status: 404 })
      }
      return NextResponse.json(setting, { status: 200 })
    }

    const settings = await Setting.find()
    return NextResponse.json(settings, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    await dbConnect()
    const { key, value } = await request.json()

    const setting = await Setting.findOneAndUpdate(
      { key },
      { value },
      { new: true, upsert: true }
    )

    return NextResponse.json(setting, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
