import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'

export async function GET() {
  const client = await clientPromise
  const col = client.db().collection('institutions')
  const docs = await col.find().toArray()
  return NextResponse.json(docs.map(d => ({ ...d, id: d._id?.toString() })))
}

export async function POST(req: Request) {
  const session = await auth()
  // only superadmin can create institutions
  if (!session || session.user.role !== 'superadmin') {
    return new NextResponse(JSON.stringify({ error: 'Forbidden' }), { status: 403 })
  }

  const body = await req.json()
  const client = await clientPromise
  const col = client.db().collection('institutions')
  const now = new Date()
  const doc = { name: body.name, address: body.address ?? '', createdAt: now, updatedAt: now }
  const res = await col.insertOne(doc)
  return NextResponse.json({ id: res.insertedId.toString(), ...doc })
}
