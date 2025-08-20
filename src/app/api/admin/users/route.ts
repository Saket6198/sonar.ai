import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'
import bcrypt from 'bcryptjs'

export async function GET(req: Request) {
  const session = await auth()
  if (!session) return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })

  const url = new URL(req.url)
  const institutionId = url.searchParams.get('institutionId')

  const client = await clientPromise
  const usersCol = client.db().collection('users')
  const query: any = {}
  if (institutionId) query.institutionId = institutionId

  // superadmin can view all; institution_admin can view only their institution
  if (session.user.role === 'institution_admin') {
    // fetch current user to get institutionId
    const currentUser = await client.db().collection('users').findOne({ _id: new (require('mongodb').ObjectId)(session.user.id) })
    if (currentUser && currentUser.institutionId) {
      query.institutionId = currentUser.institutionId
    } else {
      // no institution associated
      return new NextResponse(JSON.stringify([]))
    }
  }

  const users = await usersCol.find(query).project({ password: 0 }).toArray()
  return NextResponse.json(users.map(u => ({ ...u, id: u._id?.toString() })))
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session) return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), { status: 401 })

  const body = await req.json()
  const client = await clientPromise
  const usersCol = client.db().collection('users')

  // Only superadmin can create institution_admin or admins for any institution.
  // institution_admin can create regular users for their own institution.
  const role = body.role || 'user'
  let allowed = false
  if (session.user.role === 'superadmin') allowed = true
  if (session.user.role === 'institution_admin') {
    // load current user to verify institution
    const currentUser = await client.db().collection('users').findOne({ _id: new (require('mongodb').ObjectId)(session.user.id) })
    if (currentUser && currentUser.institutionId && role === 'user' && body.institutionId === currentUser.institutionId) {
      allowed = true
    }
  }
  if (!allowed) {
    return new NextResponse(JSON.stringify({ error: 'Forbidden' }), { status: 403 })
  }

  const now = new Date()
  const hashed = await bcrypt.hash(body.password, 10)

  const doc: any = {
    email: (body.email as string).toLowerCase(),
    name: body.name || '',
    password: hashed,
    role,
    institutionId: body.institutionId || null,
    createdAt: now,
    updatedAt: now
  }

  const existing = await usersCol.findOne({ email: doc.email })
  if (existing) {
    return new NextResponse(JSON.stringify({ error: 'User already exists' }), { status: 400 })
  }

  const res = await usersCol.insertOne(doc)
  return NextResponse.json({ id: res.insertedId.toString(), email: doc.email, name: doc.name, role: doc.role, institutionId: doc.institutionId })
}
