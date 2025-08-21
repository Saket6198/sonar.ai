import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { auth } from '@/lib/auth'

/**
 * Returns a list of customers visible to the current session user.
 *
 * For unauthenticated requests this returns an empty array (200). If the
 * authenticated user has role `superadmin`, all customers are returned; for
 * other users the caller's institutionId is looked up in the `users` collection
 * and only customers matching that institution are returned. Each customer is
 * normalized to a sanitized shape with `id`, `name`, `email`, `phone`,
 * `accountNumber`, numeric defaults for `loanAmount`, `outstandingAmount`,
 * `daysPastDue`, ISO-serialized `lastContactDate` (or `null`), `status`,
 * `riskLevel`, and `institutionId`.
 *
 * On unexpected failures the endpoint responds with a 500 and an error object.
 *
 * @returns A NextResponse containing an array of normalized customer objects,
 *          or an error object with status 500 on internal errors.
 */
export async function GET() {
  try {
    const session = await auth()
    const client = await clientPromise
    const col = client.db().collection('customers')

    // If no session, return empty list
    if (!session) return NextResponse.json([], { status: 200 })

    // superadmin can see all
    if (session.user.role === 'superadmin') {
      const docs = await col.find().toArray()
      return NextResponse.json(docs.map((c: any) => ({
        id: c._id?.toString() ?? null,
        name: c.name ?? null,
        email: c.email ?? null,
        phone: c.phoneNumber ?? c.phone ?? null,
        accountNumber: c.accountNumber ?? c.accountId ?? null,
        loanAmount: c.loanAmount ?? 0,
        outstandingAmount: c.outstandingAmount ?? 0,
        daysPastDue: c.daysPastDue ?? 0,
        lastContactDate: c.lastContactDate ? new Date(c.lastContactDate).toISOString() : null,
        status: c.status ?? 'current',
        riskLevel: c.riskLevel ?? 'low',
        institutionId: c.institutionId ?? null,
      })))
    }

    // otherwise, fetch user's institutionId and filter
    const usersCol = client.db().collection('users')
    const ObjectId = require('mongodb').ObjectId
    const currentUser = await usersCol.findOne({ _id: new ObjectId(session.user.id) })
    if (!currentUser || !currentUser.institutionId) return NextResponse.json([], { status: 200 })

    const docs = await col.find({ institutionId: currentUser.institutionId }).toArray()
    return NextResponse.json(docs.map((c: any) => ({
      id: c._id?.toString() ?? null,
      name: c.name ?? null,
      email: c.email ?? null,
      phone: c.phoneNumber ?? c.phone ?? null,
      accountNumber: c.accountNumber ?? c.accountId ?? null,
      loanAmount: c.loanAmount ?? 0,
      outstandingAmount: c.outstandingAmount ?? 0,
      daysPastDue: c.daysPastDue ?? 0,
      lastContactDate: c.lastContactDate ? new Date(c.lastContactDate).toISOString() : null,
      status: c.status ?? 'current',
      riskLevel: c.riskLevel ?? 'low',
      institutionId: c.institutionId ?? null,
    })))
  } catch (error) {
    console.error('GET /api/customers error', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

/**
 * Creates a new customer record from the JSON body and inserts it into the `customers` collection.
 *
 * Accepts a JSON payload with customer fields (examples): `firstName`, `lastName`, `phone` (required), `email`, `address`, `city`, `state`, `zipCode`, `accountNumber`, `loanType`, `loanAmount`, `interestRate`, `loanTerm`, `monthlyPayment`, `startDate`, `riskLevel`, `notes`, and (for superadmins) `institutionId`.
 *
 * Behavior:
 * - Requires an authenticated session. Superadmins may set `institutionId` on the created record; non-superadmins will have their `institutionId` derived from their user document and will be forbidden if none exists.
 * - Normalizes numeric fields (`loanAmount`, `interestRate`, `loanTerm`, `monthlyPayment`) to numbers and parses `startDate` to a Date (or null).
 * - Sets `createdAt` and `updatedAt` timestamps.
 *
 * Responses:
 * - 201: { success: true, id } on successful creation
 * - 400: { error: 'Missing required fields' } when required inputs are absent, or { error: 'Invalid request', details } for malformed requests
 * - 401: { error: 'Unauthorized' } when no session is present
 * - 403: { error: 'User not associated with an institution' } when a non-superadmin user lacks an institution
 * - 409: { error: 'Customer already exists' } for duplicate key errors (e.g., unique phone)
 * - 500: { error: 'Database error', details } for other insertion failures
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const session = await auth()
    const client = await clientPromise
    const col = client.db().collection('customers')

    const {
      firstName,
      lastName,
      email,
      phone,
      address,
      city,
      state,
      zipCode,
      accountNumber,
      loanType,
      loanAmount,
      interestRate,
      loanTerm,
      monthlyPayment,
      startDate,
      riskLevel,
      notes,
    } = body

    if (!phone || !firstName) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const customer: any = {
      phoneNumber: phone,
      name: `${firstName} ${lastName || ''}`.trim(),
      address: address || '',
      city: city || '',
      state: state || '',
      zipCode: zipCode || '',
      email: email || '',
      accountNumber: accountNumber || '',
      loanType: loanType || '',
      // normalize numeric fields coming as strings from the form
      loanAmount: typeof loanAmount === 'number' ? loanAmount : Number(loanAmount ?? 0),
      interestRate: typeof interestRate === 'number' ? interestRate : Number(interestRate ?? 0),
      loanTerm: typeof loanTerm === 'number' ? loanTerm : Number(loanTerm ?? 0),
      monthlyPayment: typeof monthlyPayment === 'number' ? monthlyPayment : Number(monthlyPayment ?? 0),
      startDate: startDate ? new Date(startDate) : null,
      riskLevel: riskLevel || '',
      remarks: notes || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Require session
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    // Attach institutionId: superadmin may specify institutionId in body, otherwise derive from current user
    if (session.user.role === 'superadmin') {
      if (body.institutionId) customer.institutionId = body.institutionId
      else customer.institutionId = null
    } else {
      const usersCol = client.db().collection('users')
      const ObjectId = require('mongodb').ObjectId
      const currentUser = await usersCol.findOne({ _id: new ObjectId(session.user.id) })
      if (!currentUser || !currentUser.institutionId) {
        return NextResponse.json({ error: 'User not associated with an institution' }, { status: 403 })
      }
      customer.institutionId = currentUser.institutionId
    }

    try {
      const res = await col.insertOne(customer)
      return NextResponse.json({ success: true, id: res.insertedId }, { status: 201 })
    } catch (err: any) {
      // handle duplicate key (unique phone)
      if (err && err.code === 11000) {
        return NextResponse.json({ error: 'Customer already exists' }, { status: 409 })
      }
      return NextResponse.json({ error: 'Database error', details: String(err) }, { status: 500 })
    }
  } catch (err: any) {
    return NextResponse.json({ error: 'Invalid request', details: String(err) }, { status: 400 })
  }
}
