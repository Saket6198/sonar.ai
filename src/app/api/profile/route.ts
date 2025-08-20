import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'

const ObjectId = require('mongodb').ObjectId

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const body = await request.json()
    const client = await clientPromise
    const usersCol = client.db().collection('users')

    const update: any = {}
    const allowed = ['firstName','lastName','email','phone','address','city','state','zipCode','bio','profileImageUrl']
    for (const k of allowed) {
      if (typeof (body as any)[k] !== 'undefined') {
        if (k === 'firstName' || k === 'lastName') continue
        update[k] = (body as any)[k]
      }
    }

    // handle name separately
    if (body.firstName || body.lastName) {
      const first = body.firstName ?? ''
      const last = body.lastName ?? ''
      update.name = `${first} ${last}`.trim()
    }

    update.updatedAt = new Date()

    await usersCol.updateOne({ _id: new ObjectId(session.user.id) }, { $set: update })

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err: any) {
    console.error('POST /api/profile error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const client = await clientPromise
    const usersCol = client.db().collection('users')
    const user = await usersCol.findOne({ _id: new ObjectId(session.user.id) }, { projection: { password: 0 } })

    if (!user) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    // normalize id and select fields to return
    const out = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      profileImageUrl: user.profileImageUrl,
      phone: user.phone,
      address: user.address,
      city: user.city,
      state: user.state,
      zipCode: user.zipCode,
      bio: user.bio,
      updatedAt: user.updatedAt,
      createdAt: user.createdAt,
    }

    return NextResponse.json({ user: out }, { status: 200 })
  } catch (err: any) {
    console.error('GET /api/profile error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
