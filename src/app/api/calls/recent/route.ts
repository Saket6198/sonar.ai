import { NextRequest, NextResponse } from 'next/server'
import callRecordModel from '@/models/CallRecord'
import mongoose from 'mongoose'

export async function GET(request: NextRequest) {
  try {
    if (mongoose.connection.readyState !== 1) {
      await mongoose.connect(process.env.MONGODB_URI!)
    }

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit') || '10', 10)
    
    // Fetch recent calls using Mongoose model
    const calls = await callRecordModel
      .find({})
      .sort({ 
        createdAt: -1,
        updatedAt: -1
      })
      .limit(Math.min(limit, 50)) // Cap at 50 for safety
      .lean()

    console.log('Fetched calls count:', calls.length)

    // Get unique phone numbers to look up customer names
    const phoneNumbers = [...new Set(calls.map((call: any) => call.externalNumber).filter(Boolean))]
    console.log('Phone numbers to lookup:', phoneNumbers)
    

    // Transform to minimal shape with customer names
    const recentCalls = calls.map((call: any) => {
      const start = call.startTime || call.createdAt
      const end = call.endTime || call.completedAt
      const duration = call.callDurationSecs || call.duration || call.callDuration || 
        (start && end ? Math.max(0, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 1000)) : 0)

  

      return {
        id: String(call._id || call.id || call.conversationId || ''),
        status: call.status || 'unknown',
        phoneNumber: call.externalNumber || call.agentNumber || '',
        startTime: start ? new Date(start).toISOString() : '',
        endTime: end ? new Date(end).toISOString() : '',
        duration,
        summary: call.transcriptSummary || call.callSummaryTitle || '',
        callType: 'voice_call',
        timestamp: call.createdAt || new Date().toISOString()
      }
    })

    console.log('Transformed calls count:', recentCalls.length)
    return NextResponse.json({ calls: recentCalls })
  } catch (error) {
    console.error('Error fetching recent calls:', error)
    return NextResponse.json(
      { error: 'Failed to fetch recent calls', calls: [] },
      { status: 500 }
    )
  }
}