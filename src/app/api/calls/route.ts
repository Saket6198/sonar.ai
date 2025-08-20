import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/lib/mongodb'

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
      const apiKey = "sk_39b62761e29556ae15db63963cf1b539f0edadfb974a3be8"
      const agentId = "agent_2001k2t13hnkf20a41hyjkxa9gvc"
      const agentPhoneId = "phnum_3701k2t21jmferssv4ayzwwksy9w"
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

      const payload = {
        agent_id: agentId,
        agent_phone_number_id: agentPhoneId,
        to_number: toNumber,
      }

      try {
        const resp = await fetch('https://api.elevenlabs.io/v1/convai/twilio/outbound-call', {
          method: 'POST',
          headers: {
            'xi-api-key': apiKey,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        })

        const result = await resp.json()

        await col.updateOne(
          { _id: insertRes.insertedId },
          ({
            $push: { callLogs: { timestamp: new Date(), event: 'outbound_initiated', details: result } },
            $set: { status: resp.ok ? 'in_progress' : 'failed', updatedAt: new Date() },
          } as any)
        )

        return NextResponse.json({ success: true, id: insertRes.insertedId, outbound: result }, { status: 201 })
      } catch (e: any) {
        console.error('elevenlabs call error', e)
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
