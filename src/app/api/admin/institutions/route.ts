import { NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'

/**
 * Retrieve all institutions from the database and return them as JSON.
 *
 * Each returned document is augmented with an `id` field containing the stringified MongoDB `_id`.
 *
 * @returns A NextResponse containing a JSON array of institution documents (original fields plus `id`).
 */
export async function GET() {
  const client = await clientPromise
  const col = client.db().collection('institutions')
  const docs = await col.find().toArray()
  return NextResponse.json(docs.map(d => ({ ...d, id: d._id?.toString() })))
}

/**
 * Handle POST requests to create a new institution.
 *
 * Inserts a new document into the `institutions` collection and returns the created record.
 * Only requests from an authenticated user with `role === 'superadmin'` are allowed — unauthorized callers receive a 403 response.
 *
 * The request body should be JSON with:
 * - `name` (string) — required.
 * - `address` (string) — optional; defaults to an empty string if omitted.
 *
 * The created document will include `createdAt` and `updatedAt` timestamps set to the current time.
 *
 * @returns A JSON NextResponse containing the inserted document fields plus `id` (the stringified MongoDB ObjectId), or a 403 response with an `{ error: 'Forbidden' }` payload when unauthorized.
 */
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
