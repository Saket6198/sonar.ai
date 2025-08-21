import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'

const ObjectId = require('mongodb').ObjectId

/**
 * Retrieve a single customer by id with access control and return a sanitized JSON representation.
 *
 * Authenticates the caller, looks up the customer document by the path parameter `id`, and enforces
 * institution-level access for non-superadmin users (requester must belong to the same institution
 * as the customer). On success returns a normalized customer object (id, name, contact, loan details,
 * address, institutionId, timestamps). Responds with appropriate HTTP status codes for missing id,
 * authentication failures, forbidden access, not found, and server errors.
 *
 * @param context - Next.js route context; expects context.params.id to contain the customer id path parameter.
 * @returns A NextResponse containing the customer JSON on success or an error object with HTTP status codes:
 * 200 (OK), 400 (Missing id), 401 (Unauthorized), 403 (Forbidden), 404 (Not found), 500 (Internal server error).
 */
export async function GET(req: NextRequest, context: any) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const client = await clientPromise
    const col = client.db().collection('customers')

  const id = context?.params?.id
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    const doc = await col.findOne({ _id: new ObjectId(id) })
    if (!doc) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    // superadmin can access any
    if (session.user.role !== 'superadmin') {
      // ensure user's institution matches
      const usersCol = client.db().collection('users')
      const currentUser = await usersCol.findOne({ _id: new ObjectId(session.user.id) })
      if (!currentUser || !currentUser.institutionId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      if (!doc.institutionId || String(doc.institutionId) !== String(currentUser.institutionId)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    const out = {
      id: doc._id?.toString(),
      name: doc.name ?? null,
      email: doc.email ?? null,
      phone: doc.phoneNumber ?? doc.phone ?? null,
      accountNumber: doc.accountNumber ?? doc.accountId ?? null,
      loanType: doc.loanType ?? '',
      loanAmount: doc.loanAmount ?? 0,
      interestRate: doc.interestRate ?? 0,
      loanTerm: doc.loanTerm ?? 0,
      monthlyPayment: doc.monthlyPayment ?? 0,
      startDate: doc.startDate ? new Date(doc.startDate).toISOString() : null,
      riskLevel: doc.riskLevel ?? '',
      address: doc.address ?? '',
      city: doc.city ?? '',
      state: doc.state ?? '',
      zipCode: doc.zipCode ?? '',
      remarks: doc.remarks ?? '',
      institutionId: doc.institutionId ?? null,
      createdAt: doc.createdAt ?? null,
      updatedAt: doc.updatedAt ?? null,
    }

    return NextResponse.json(out, { status: 200 })
  } catch (err: any) {
    console.error('GET /api/customers/[id] error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

/**
 * Updates a single customer by id with role- and institution-based access control.
 *
 * Accepts a JSON body with any of the updatable fields (firstName, lastName, email, phone,
 * address, city, state, zipCode, accountNumber, loanType, loanAmount, interestRate, loanTerm,
 * monthlyPayment, startDate, riskLevel, notes). If firstName/lastName are provided the customer's
 * `name` is recomposed; `phone` is mirrored to `phoneNumber`; `notes` is stored as `remarks`;
 * `startDate` (if truthy) is converted to a Date. `updatedAt` is set to the current time.
 *
 * Access control:
 * - Requests require an authenticated session.
 * - Users with role `superadmin` may update any customer and may set `institutionId` in the body.
 * - Non-superadmin users may only update customers whose `institutionId` matches the user's
 *   institutionId.
 *
 * Responses (JSON NextResponse):
 * - 200: { success: true, updated: true } when a document was modified, or { success: true, updated: false } when no fields changed.
 * - 400: missing `id` path parameter.
 * - 401: unauthorized (no session).
 * - 403: forbidden (access denied due to institution mismatch or missing user institution).
 * - 404: customer not found.
 * - 500: internal server error.
 *
 * @param req - Incoming Next.js request containing the JSON body of updates.
 * @param context - Route context; must include params.id (the customer _id) in context.params.
 */
export async function PUT(req: NextRequest, context: any) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const client = await clientPromise
    const col = client.db().collection('customers')

  const id = context?.params?.id
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    const body = await req.json()

    // build update document
    const update: any = {}
    const allowed = [
      'firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zipCode',
      'accountNumber', 'loanType', 'loanAmount', 'interestRate', 'loanTerm', 'monthlyPayment', 'startDate', 'riskLevel', 'notes'
    ]
    for (const key of allowed) {
      if (typeof body[key] !== 'undefined') update[key] = body[key]
    }

    // normalize certain fields
    if (update.firstName || update.lastName) {
      const doc = await col.findOne({ _id: new ObjectId(id) })
      const existingFirst = doc?.name ? String(doc.name).split(' ')[0] : ''
      const existingLast = doc?.name ? String(doc.name).split(' ').slice(1).join(' ') : ''
      const f = update.firstName ?? existingFirst
      const l = update.lastName ?? existingLast
      update.name = `${f} ${l}`.trim()
    }

    if (typeof update.phone !== 'undefined') update.phoneNumber = update.phone
    if (typeof update.notes !== 'undefined') update.remarks = update.notes
    if (typeof update.startDate !== 'undefined' && update.startDate) update.startDate = new Date(update.startDate)

    update.updatedAt = new Date()

    // access control: superadmin may update any, others only within institution
    const existing = await col.findOne({ _id: new ObjectId(id) })
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    if (session.user.role !== 'superadmin') {
      const usersCol = client.db().collection('users')
      const currentUser = await usersCol.findOne({ _id: new ObjectId(session.user.id) })
      if (!currentUser || !currentUser.institutionId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      if (!existing.institutionId || String(existing.institutionId) !== String(currentUser.institutionId)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    } else {
      // superadmin can set institutionId explicitly
      if (body.institutionId !== undefined) update.institutionId = body.institutionId
    }

    const res = await col.updateOne({ _id: new ObjectId(id) }, { $set: update })
    if (res.modifiedCount === 0) {
      return NextResponse.json({ success: true, updated: false }, { status: 200 })
    }

    return NextResponse.json({ success: true, updated: true }, { status: 200 })
  } catch (err: any) {
    console.error('PUT /api/customers/[id] error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

/**
 * Deletes a customer document by id, enforcing role- and institution-based access control.
 *
 * Deletes the customer with the ObjectId provided in `context.params.id`. Request must be authenticated; a user with role `superadmin` may delete any customer, while non-superadmin users may only delete customers that belong to the same `institutionId` as the requester.
 *
 * Behavior:
 * - Returns 200 with `{ success: true }` when the deletion succeeds.
 * - Returns 400 if `context.params.id` is missing.
 * - Returns 401 if the request is unauthenticated.
 * - Returns 403 if the authenticated user is not permitted to delete the target customer.
 * - Returns 404 if no customer with the given id exists.
 * - Returns 500 for unexpected server errors.
 *
 * @param context - API route context; expects `context.params.id` to contain the customer's ObjectId string.
 */
export async function DELETE(req: NextRequest, context: any) {
  try {
    const session = await auth()
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const client = await clientPromise
    const col = client.db().collection('customers')

  const id = context?.params?.id
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 })

    const existing = await col.findOne({ _id: new ObjectId(id) })
    if (!existing) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    if (session.user.role !== 'superadmin') {
      const usersCol = client.db().collection('users')
      const currentUser = await usersCol.findOne({ _id: new ObjectId(session.user.id) })
      if (!currentUser || !currentUser.institutionId) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      if (!existing.institutionId || String(existing.institutionId) !== String(currentUser.institutionId)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    }

    await col.deleteOne({ _id: new ObjectId(id) })
    return NextResponse.json({ success: true }, { status: 200 })
  } catch (err: any) {
    console.error('DELETE /api/customers/[id] error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
