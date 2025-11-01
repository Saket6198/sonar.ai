import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'
import { Customer, ICustomer } from '@/models/Customer'
import mongoose from 'mongoose'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Basic validation
    if (!body || !body.callId || !body.callTo || !body.accountNumber) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const client = await clientPromise
    const col = client.db().collection('calls')

    const doc: any = {
      callId: body.callId,
      accountNumber: body.accountNumber,
      callLogs: body.callLogs || [],
      callFrom: body.callFrom || null,
      callTo: body.callTo,
      callDuration: body.callDuration || 0,
      startTime: body.startTime ? new Date(body.startTime) : null,
      endTime: body.endTime ? new Date(body.endTime) : null,
      status: body.status || 'scheduled',
      rescheduledDate: body.rescheduledDate ? new Date(body.rescheduledDate) : null,
      createdAt: new Date(),
      updatedAt: new Date(),
      metadata: body.metadata || {},
    }

    const insertRes = await col.insertOne(doc)

    // If immediate outbound call requested, invoke ElevenLabs
    if (body.callNow) {
      const apiKey = "0959c10cfcf3a0df4f890abf261334b25438ff3a3d424e759ed9acebc1dd456c"
      const agentId = "agent_2001k2t13hnkf20a41hyjkxa9gvc"
      const agentPhoneId = "phnum_7801k8yxjhk8f3evyxsk1f725gm4"
      const toNumber = body.to_number || body.toNumber || body.callTo

      if (!apiKey || !agentId || !agentPhoneId) {
        await col.updateOne(
          { _id: insertRes.insertedId },
          ({
            $push: { callLogs: { timestamp: new Date(), event: 'outbound_error', details: 'Missing ElevenLabs configuration (apiKey/agent/phone)' } },
            $set: { status: 'failed', updatedAt: new Date() }
          } as any)
        )
        return NextResponse.json({ success: true, id: insertRes.insertedId, warning: 'Missing ElevenLabs configuration (apiKey/agent/phone)' }, { status: 400 })
      }

      // Connect to MongoDB and fetch customer information
      let customerInfo = null
      try {
        // Ensure MongoDB connection
        if (mongoose.connection.readyState !== 1) {
          await mongoose.connect(process.env.MONGODB_URI!)
        }

        console.log('Looking up customer for phone number:', toNumber)

        // Try to find customer by exact phone number match first
        let customer = await Customer.findOne({ phoneNumber: toNumber }).lean<ICustomer>()

        // If not found and phone number has country code, try without it
        if (!customer && toNumber.startsWith('+')) {
          const phoneWithoutCountryCode = toNumber.substring(1)
          customer = await Customer.findOne({ phoneNumber: phoneWithoutCountryCode }).lean<ICustomer>()
        }

        // If still not found and phone number doesn't have country code, try with +91 (India)
        if (!customer && !toNumber.startsWith('+')) {
          const phoneWithCountryCode = '+91' + toNumber
          customer = await Customer.findOne({ phoneNumber: phoneWithCountryCode }).lean<ICustomer>()
        }

        if (customer) {
          customerInfo = {
            name: customer.name,
            email: customer.email,
            accountNumber: customer.accountNumber,
            address: customer.address,
            phoneNumber: customer.phoneNumber,
            loanType: customer.loanType,
            accountType: customer.accountType,
            remarks: customer.remarks
          }

          console.log('Customer found:', customerInfo.name, customerInfo.accountNumber)

          // Log customer lookup success
          await col.updateOne(
            { _id: insertRes.insertedId },
            ({
              $push: { callLogs: { timestamp: new Date(), event: 'customer_lookup_success', details: `Found customer: ${customer.name} (${customer.accountNumber})` } },
              $set: { updatedAt: new Date() }
            } as any)
          )
        } else {
          console.log('No customer found for phone number:', toNumber)

          // Log customer not found
          await col.updateOne(
            { _id: insertRes.insertedId },
            ({
              $push: { callLogs: { timestamp: new Date(), event: 'customer_lookup_failed', details: `No customer found for phone number: ${toNumber}` } },
              $set: { updatedAt: new Date() }
            } as any)
          )
        }
      } catch (customerLookupError) {
        console.error('Customer lookup error:', customerLookupError)
        await col.updateOne(
          { _id: insertRes.insertedId },
          ({
            $push: { callLogs: { timestamp: new Date(), event: 'customer_lookup_error', details: String(customerLookupError) } },
            $set: { updatedAt: new Date() }
          } as any)
        )
      }

      const payload: any = {
        agent_id: agentId,
        agent_phone_number_id: agentPhoneId,
        to_number: toNumber,
      }

      // If customer info is available, add it as additional context for the agent
      if (customerInfo) {
        payload.metadata = {
          customer_name: customerInfo.name,
          account_number: customerInfo.accountNumber,
          email: customerInfo.email,
          address: customerInfo.address,
          loan_type: customerInfo.loanType,
          account_type: customerInfo.accountType,
          remarks: customerInfo.remarks,
          phone_number: customerInfo.phoneNumber
        }

        // Add customer context as initial message/prompt for the agent
        payload.conversation_config = {
          agent_prompt_override: `You are speaking with ${customerInfo.name}, account number ${customerInfo.accountNumber}. 
Customer Details:
- Name: ${customerInfo.name}
- Phone: ${customerInfo.phoneNumber}
- Email: ${customerInfo.email}
- Address: ${customerInfo.address}
- Loan Type: ${customerInfo.loanType}
- Account Type: ${customerInfo.accountType}
${customerInfo.remarks ? `- Notes: ${customerInfo.remarks}` : ''}

Please provide personalized assistance based on this customer information.`
        }
      }

      try {
        console.log('Making ElevenLabs API call with payload:', JSON.stringify(payload, null, 2))

        const resp = await fetch('https://api.elevenlabs.io/v1/convai/twilio/outbound-call', {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })

        const result = await resp.json()

        console.log('ElevenLabs response status:', resp.status)
        console.log('ElevenLabs response:', result)

        await col.updateOne(
          { _id: insertRes.insertedId },
          ({
            $push: {
              callLogs: {
                timestamp: new Date(),
                event: 'outbound_initiated',
                details: result,
                customer_info: customerInfo
              }
            },
            $set: {
              status: resp.ok ? 'in_progress' : 'failed',
              updatedAt: new Date(),
              ...(customerInfo && { customerInfo: customerInfo })
            },
          } as any)
        )

        return NextResponse.json({
          success: true,
          id: insertRes.insertedId,
          outbound: result,
          customerInfo: customerInfo
        }, { status: 201 })
      } catch (e: any) {
        console.error('ElevenLabs call error:', e)
        await col.updateOne(
          { _id: insertRes.insertedId },
          ({ $push: { callLogs: { timestamp: new Date(), event: 'outbound_error', details: String(e) } }, $set: { status: 'failed', updatedAt: new Date() } } as any)
        )
        return NextResponse.json({ success: true, id: insertRes.insertedId, error: String(e) }, { status: 201 })
      }
    }

    return NextResponse.json({ success: true, id: insertRes.insertedId }, { status: 201 })
  } catch (err: any) {
    console.error('POST /api/calls error', err)
    return NextResponse.json({ error: 'Internal server error', details: String(err) }, { status: 500 })
  }
}

export async function GET() {
  try {
    const client = await clientPromise
    const col = client.db().collection('calls')

    const docs = await col.find().sort({ createdAt: -1 }).toArray()

    const out = docs.map((d: any) => ({
      id: d._id?.toString() ?? null,
      callId: d.callId ?? null,
      accountNumber: d.accountNumber ?? null,
      callLogs: d.callLogs ?? [],
      callFrom: d.callFrom ?? null,
      callTo: d.callTo ?? null,
      callDuration: d.callDuration ?? 0,
      startTime: d.startTime ? new Date(d.startTime).toISOString() : null,
      endTime: d.endTime ? new Date(d.endTime).toISOString() : null,
      status: d.status ?? 'scheduled',
      rescheduledDate: d.rescheduledDate ? new Date(d.rescheduledDate).toISOString() : null,
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : null,
      updatedAt: d.updatedAt ? new Date(d.updatedAt).toISOString() : null,
      metadata: d.metadata ?? {},
    }))

    return NextResponse.json(out)
  } catch (err: any) {
    console.error('GET /api/calls error', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
