import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import bcrypt from 'bcrypt'
import User from '@/models/User'

export async function POST(request: NextRequest) {
  try {
    await dbConnect()
    const { email, password } = await request.json()
    console.log('Auth login - email:', email)

    // Check if there are any users in the database at all
    const userCount = await User.countDocuments()
    const ownerUser = await User.findOne({ email: 'linhtet.1102003.kolay@gmail.com' })
    
    // If no users exist, auto-create the demo users including owner
    if (userCount === 0) {
      console.log('Auth login - No users found, creating demo users including owner')
      const hashedOwnerPassword = await bcrypt.hash('Ll086395@', 10)
      const hashedDemoPassword = await bcrypt.hash('admin123', 10)
      
      await User.create([
        {
          email: 'linhtet.1102003.kolay@gmail.com',
          password_hash: hashedOwnerPassword,
          role: 'admin',
          received_credit: 0
        },
        {
          email: 'admin@university.edu',
          password_hash: hashedDemoPassword,
          role: 'admin',
          received_credit: 0
        },
        {
          email: 'vendor@restaurant.com',
          password_hash: hashedDemoPassword,
          role: 'vendor',
          vendor_name: 'Demo Restaurant',
          received_credit: 0
        }
      ])
    } else if (!ownerUser) {
      // If there are users but the owner doesn't exist, add them!
      console.log('Auth login - Owner user missing, adding them')
      const hashedOwnerPassword = await bcrypt.hash('Ll086395@', 10)
      await User.create({
        email: 'linhtet.1102003.kolay@gmail.com',
        password_hash: hashedOwnerPassword,
        role: 'admin',
        received_credit: 0
      })
    }

    const user = await User.findOne({ email })
    console.log('Auth login - found user:', user)
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash)
    if (!passwordMatch) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const responseData = {
      _id: String(user._id),
      id: String(user._id),
      email: user.email,
      role: user.role,
      vendor_name: user.vendor_name,
      received_credit: user.received_credit ?? 0
    }
    console.log('Auth login - returning:', responseData)
    return NextResponse.json(responseData, { status: 200 })
  } catch (error) {
    console.error('Auth login error:', error)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
