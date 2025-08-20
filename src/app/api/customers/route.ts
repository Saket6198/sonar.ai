import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

export async function GET() {
  try {
    const client = await clientPromise
    const col = client.db().collection('customers')
    const customers = await col.find().toArray()

    // Convert _id to id and ensure dates are serialized
    const out = customers.map((c: any) => ({
      id: c._id?.toString() ?? null,
      name: c.name ?? null,
      email: c.email ?? null,
      phone: c.phoneNumber ?? c.phone ?? null,
      accountNumber: c.accountNumber ?? c.accountId ?? null,
      loanAmount: c.loanAmount ?? c.loanAmount ?? 0,
      outstandingAmount: c.outstandingAmount ?? 0,
      daysPastDue: c.daysPastDue ?? 0,
      lastContactDate: c.lastContactDate ? new Date(c.lastContactDate).toISOString() : null,
      status: c.status ?? 'current',
      riskLevel: c.riskLevel ?? 'low',
    }))

    return NextResponse.json(out)
  } catch (error) {
    console.error('GET /api/customers error', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      firstName,
      lastName,
      email,
      phone,
      address,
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

    const customer = {
      phoneNumber: phone,
      name: `${firstName} ${lastName || ''}`.trim(),
      address: address || '',
      email: email || '',
      accountNumber: accountNumber || '',
      loanType: loanType || '',
      loanAmount: typeof loanAmount === 'number' ? loanAmount : Number(loanAmount || 0),
      interestRate: typeof interestRate === 'number' ? interestRate : Number(interestRate || 0),
      loanTerm: typeof loanTerm === 'number' ? loanTerm : Number(loanTerm || 0),
      monthlyPayment: typeof monthlyPayment === 'number' ? monthlyPayment : Number(monthlyPayment || 0),
      startDate: startDate ? new Date(startDate) : null,
      riskLevel: riskLevel || '',
      remarks: notes || '',
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    const client = await clientPromise
    const col = client.db().collection('customers')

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
